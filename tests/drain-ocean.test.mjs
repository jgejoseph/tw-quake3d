import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  KM_PER_DEG_LAT,
  KM_PER_DEG_LON,
  MIN_DEPTH_M,
  lonToX,
  latToZ,
  xToLon,
  zToLat,
  elevToY,
  sliderToMeters,
  metersToSlider,
  formatMeters,
  formatSignedMeters,
  MIN_PROFILE_KM,
  isProfileTooShort,
  buildProfileDistanceTicks,
  getDepthMilestone,
  sampleElevationBilinear,
  sampleProfileLine,
  buildOceanThresholds,
  encodeOceanThresholds,
  isOceanConnected
} from "../assets/drain-ocean-math.mjs";

test("1:1 true-scale projection maps 1000m vertical and 1km horizontal to 1 world unit", () => {
  assert.equal(elevToY(0), 0);
  assert.equal(elevToY(-1000), -1);
  assert.equal(elevToY(3624), 3.624);
  assert.equal(elevToY(-6838), -6.838);
  assert.equal(lonToX(121.0), 0);
  assert.equal(latToZ(23.5), 0);
  assert.ok(Math.abs(latToZ(24.5) + KM_PER_DEG_LAT) < 1e-9);
  assert.ok(Math.abs(lonToX(122.0) - KM_PER_DEG_LON) < 1e-9);
  assert.ok(Math.abs(xToLon(lonToX(120.42)) - 120.42) < 1e-9);
  assert.ok(Math.abs(zToLat(latToZ(24.18)) - 24.18) < 1e-9);
});

test("non-linear slider allocates 40% travel to 0m..-200m and inverts accurately", () => {
  assert.equal(sliderToMeters(0), 0);
  assert.equal(sliderToMeters(200), -100);
  assert.equal(sliderToMeters(400), -200);
  assert.equal(sliderToMeters(650), -2000);
  assert.equal(sliderToMeters(950), -6000);
  assert.equal(sliderToMeters(1000), MIN_DEPTH_M);

  for (const m of [0, -60, -100, -200, -1000, -2000, -4000, -6000, -6838]) {
    const s = metersToSlider(m);
    const back = sliderToMeters(s);
    assert.ok(Math.abs(back - m) < 1e-6, `round-trip failed for ${m}: got ${back}`);
  }
});

test("depth milestones and formatting match key oceanographic regimes", () => {
  assert.equal(formatMeters(0), "0 m");
  assert.equal(formatMeters(-100), "-100 m");
  assert.equal(formatMeters(-5500), "-5,500 m");

  assert.equal(getDepthMilestone(0).id, "present");
  assert.equal(getDepthMilestone(-80).id, "strait");
  assert.equal(getDepthMilestone(-200).id, "shelf");
  assert.equal(getDepthMilestone(-1800).id, "slope");
  assert.equal(getDepthMilestone(-4500).id, "basin");
  assert.equal(getDepthMilestone(-6000).id, "trench");
});

test("bilinear elevation sampling and cross-section profile line work accurately", () => {
  const meta = {
    rows: 2,
    cols: 2,
    lat_first: 23.0,
    lat_last: 24.0,
    lon_first: 120.0,
    lon_last: 121.0
  };
  // row 0 (south, lat 23): [-100, 1000]
  // row 1 (north, lat 24): [-200, -4000]
  const grid = new Int16Array([-100, 1000, -200, -4000]);

  assert.equal(sampleElevationBilinear(grid, meta, 120.0, 23.0), -100);
  assert.equal(sampleElevationBilinear(grid, meta, 121.0, 23.0), 1000);
  assert.equal(sampleElevationBilinear(grid, meta, 120.0, 24.0), -200);
  assert.equal(sampleElevationBilinear(grid, meta, 121.0, 24.0), -4000);
  // Center average: (-100 + 1000 - 200 - 4000) / 4 = -825
  assert.equal(sampleElevationBilinear(grid, meta, 120.5, 23.5), -825);

  const prof = sampleProfileLine(grid, meta, { lon: 120.0, lat: 23.0 }, { lon: 121.0, lat: 23.0 }, 10);
  assert.equal(prof.points.length, 11);
  assert.ok(Math.abs(prof.totalKm - KM_PER_DEG_LON) < 1e-6);
  assert.equal(prof.minElev, -100);
  assert.equal(prof.maxElev, 1000);
  assert.equal(prof.points[0].distKm, 0);
  assert.ok(Math.abs(prof.points[5].elevM - 450) < 1e-6);
});

test("formatSignedMeters formats positive, negative, and zero elevations without +-", () => {
  assert.equal(formatSignedMeters(0), "0 m");
  assert.equal(formatSignedMeters(-0), "0 m");
  assert.equal(formatSignedMeters(320), "+320 m");
  assert.equal(formatSignedMeters(2764.4), "+2,764 m");
  assert.equal(formatSignedMeters(-2302), "-2,302 m");
  assert.equal(formatSignedMeters(-6838), "-6,838 m");
  assert.ok(!formatSignedMeters(-2302).includes("+-"));
});

test("isProfileTooShort detects identical or overly close A/B endpoints", () => {
  assert.equal(MIN_PROFILE_KM, 2);
  assert.equal(isProfileTooShort(0), true);
  assert.equal(isProfileTooShort(1.99), true);
  assert.equal(isProfileTooShort(2), false);
  assert.equal(isProfileTooShort(369), false);
});

test("buildProfileDistanceTicks produces unique labels for ~2 km, ~2.5 km, and normal transects", () => {
  for (const km of [2.0, 2.04, 2.5, 3.0, 9.9, 10.0, 369]) {
    const ticks = buildProfileDistanceTicks(km, 4);
    const labels = ticks.map((t) => t.label);
    const unique = new Set(labels);
    assert.equal(unique.size, labels.length, `Duplicate tick labels for ${km} km: ${labels.join(", ")}`);
    assert.equal(ticks[0].label, "A · 0 km");
    assert.ok(ticks[ticks.length - 1].label.startsWith("B · "));
  }
  const t2 = buildProfileDistanceTicks(2.0, 4).map((t) => t.label);
  assert.deepEqual(t2, ["A · 0 km", "0.5 km", "1.0 km", "1.5 km", "B · 2.0 km"]);
  const t25 = buildProfileDistanceTicks(2.5, 4).map((t) => t.label);
  assert.deepEqual(t25, ["A · 0 km", "0.6 km", "1.3 km", "1.9 km", "B · 2.5 km"]);
});

test("priority flood excludes inland basins and disconnects channels below their lowest sill", () => {
  const meta = { rows: 5, cols: 5 };
  const grid = Int16Array.from([
    -30, -30, -30, -30, -30,
    -30,  10,  -5,  10, -30,
    -30,  10, -20,  10, -30,
    -30,  10,  10,  -8, -30,
    -30, -30, -30, -30, -30,
  ]);
  const spill = buildOceanThresholds(grid, meta);
  assert.equal(spill[12], -5); // deep interior connected through a -5m sill
  assert.equal(isOceanConnected(spill[12], 0), true);
  assert.equal(isOceanConnected(spill[12], -5), false);
  assert.equal(isOceanConnected(spill[12], -10), false);
  grid[7] = 6;
  const enclosed = buildOceanThresholds(grid, meta);
  assert.equal(enclosed[12], 6); // the nearest diagonal wet cell is not a path
  assert.equal(isOceanConnected(enclosed[12], 0), false);
  assert.equal(isOceanConnected(enclosed[0], 0), true);
});

test("every actual-grid water level matches a direct exterior flood at grid vertices", () => {
  const meta = JSON.parse(readFileSync(new URL("../data/terrain_meta.json", import.meta.url)));
  const data = readFileSync(new URL("../data/terrain_int16.bin", import.meta.url));
  const elev = new Int16Array(meta.rows * meta.cols);
  for (let i = 0; i < elev.length; i++) elev[i] = data.readInt16LE(i * 2);
  const spill = buildOceanThresholds(elev, meta);
  for (const level of [0, -1, -100, -2000, -6000, MIN_DEPTH_M]) {
    const wet = new Uint8Array(elev.length);
    const queue = [];
    const visit = (index) => {
      if (wet[index] || elev[index] >= level) return;
      wet[index] = 1; queue.push(index);
    };
    const { rows, cols } = meta;
    for (let r = 0; r < rows; r++) { visit(r * cols); visit(r * cols + cols - 1); }
    for (let c = 0; c < cols; c++) { visit(c); visit((rows - 1) * cols + c); }
    for (let head = 0; head < queue.length; head++) {
      const i = queue[head], c = i % cols, r = Math.floor(i / cols);
      if (c > 0) visit(i - 1);
      if (c + 1 < cols) visit(i + 1);
      if (r > 0) visit(i - cols);
      if (r + 1 < rows) visit(i + cols);
    }
    assert.equal(wet.every((value, i) => !!value === isOceanConnected(spill[i], level)), true, `flood differs at level ${level}`);
  }
  // Actual negative-elevation lowlands of the west coast, not connected to
  // the exterior at 0m (grid coordinates are not a navigation data source).
  for (const i of [61503, 65471, 72330, 72691, 73052, 75217]) {
    assert.ok(elev[i] < 0);
    assert.equal(isOceanConnected(spill[i], 0), false);
  }
});

test("texture bytes preserve signed spill thresholds across RG channel boundaries", () => {
  const input = Int16Array.from([-32768, -6838, -257, -256, -1, 0, 1, 255, 256, 3624, 32767]);
  const packed = encodeOceanThresholds(input);
  for (let i = 0; i < input.length; i++) {
    const restored = packed[i * 4] * 256 + packed[i * 4 + 1] - 32768;
    assert.equal(restored, input[i]);
    assert.equal(packed[i * 4 + 3], 255);
  }
});

test("north-south scan covers exact endpoints, ~5km steps and fixed 408km axis", async () => {
  const {scanSlice, SCAN_STEPS, SCAN_DURATION_MS} = await import("../assets/drain-ocean-math.mjs");
  const meta = JSON.parse(readFileSync(new URL("../data/terrain_meta.json", import.meta.url)));
  assert.equal(SCAN_DURATION_MS, 20000);
  const first = scanSlice(meta,0), last=scanSlice(meta,SCAN_STEPS);
  assert.equal(first.lat,25.3); assert.equal(last.lat,21.9);
  assert.ok(first.totalKm > 400 && first.totalKm < 420);
  for(let i=1;i<=SCAN_STEPS;i++){
    const a=scanSlice(meta,i-1),b=scanSlice(meta,i);
    assert.ok(Math.abs((a.lat-b.lat)*KM_PER_DEG_LAT-5)<0.1);
    assert.equal(a.totalKm,b.totalKm); assert.equal(b.a.lat,b.b.lat);
    assert.ok(b.a.lon>=meta.lon_first && b.b.lon<=meta.lon_last);
  }
  assert.equal(scanSlice(meta,Infinity).step, SCAN_STEPS);
  assert.equal(scanSlice(meta,-1).step,0);
});

import { PROFILE_PRESETS, profilePair, profileDistanceKm, translateProfile, DRAG_MIN_PROFILE_KM } from "../assets/drain-ocean-math.mjs";
const dragMeta=JSON.parse(readFileSync(new URL("../data/terrain_meta.json",import.meta.url),"utf8"));
test("profile presets lie in source terrain and exceed 5 km",()=>{
  for(const pair of Object.values(PROFILE_PRESETS)){
    assert.deepEqual(profilePair(dragMeta,pair.a,pair.b),pair);
    assert.ok(profileDistanceKm(pair.a,pair.b)>=DRAG_MIN_PROFILE_KM);
  }
});
test("drag clamps endpoint, rejects under 5 km and preserves translation vector",()=>{
  const p=profilePair(dragMeta,{lon:0,lat:0},{lon:200,lat:80});
  assert.deepEqual(p.a,{lon:dragMeta.lon_first,lat:dragMeta.lat_first});
  assert.deepEqual(p.b,{lon:dragMeta.lon_last,lat:dragMeta.lat_last});
  const {a,b}=PROFILE_PRESETS.central;
  assert.equal(profilePair(dragMeta,a,{lon:a.lon+.01,lat:a.lat}),null);
  const translated=translateProfile(dragMeta,a,b,{lon:100,lat:-100});
  assert.ok(Math.abs(profileDistanceKm(a,b)-profileDistanceKm(translated.a,translated.b))<1e-8);
  assert.equal(translated.b.lon,dragMeta.lon_last);
});
