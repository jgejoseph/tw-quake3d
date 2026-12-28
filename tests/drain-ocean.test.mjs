import test from "node:test";
import assert from "node:assert/strict";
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
  getDepthMilestone,
  sampleElevationBilinear,
  sampleProfileLine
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
