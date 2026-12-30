// Pure 1:1 true-scale projection, non-linear sea-level slider, depth milestones,
// and bilinear terrain cross-section sampling.
// Shared between assets/drain-ocean.js and tests/drain-ocean.test.mjs.

export const LON0 = 121.0;
export const LAT0 = 23.5;
export const KM_PER_DEG_LAT = 111.32;
export const KM_PER_DEG_LON = KM_PER_DEG_LAT * Math.cos((LAT0 * Math.PI) / 180);
export const MIN_DEPTH_M = -6838; // ETOPO 2022 dataset minimum in Taiwan extent
export const MAX_ELEV_M = 3624;   // ETOPO 2022 dataset maximum in Taiwan extent

export const EXAMPLE_PROFILE = {
  label: "台中—花蓮橫切",
  a: { lon: 119.35, lat: 24.15 },
  b: { lon: 122.95, lat: 23.85 }
};

/**
 * 1:1 true-scale projection (1 world unit = 1 km = 1,000 m)
 */
export function lonToX(lon) {
  return (lon - LON0) * KM_PER_DEG_LON;
}

export function latToZ(lat) {
  return -(lat - LAT0) * KM_PER_DEG_LAT || 0;
}

export function xToLon(x) {
  return LON0 + x / KM_PER_DEG_LON;
}

export function zToLat(z) {
  return LAT0 - z / KM_PER_DEG_LAT;
}

export function elevToY(meters) {
  return meters / 1000;
}

/**
 * Non-linear slider [0..1000] -> sea level in meters [0..-6838]
 * First 40% covers 0m -> -200m so Taiwan Strait draining is finely controllable.
 */
export function sliderToMeters(sliderValue) {
  const s = Math.max(0, Math.min(1000, Number(sliderValue) || 0));
  if (s <= 400) {
    return -0.5 * s || 0;
  }
  if (s <= 650) {
    return -200 - 1800 * ((s - 400) / 250);
  }
  if (s <= 950) {
    return -2000 - 4000 * ((s - 650) / 300);
  }
  return -6000 - (Math.abs(MIN_DEPTH_M) - 6000) * ((s - 950) / 50);
}

/**
 * Inverse mapping: meters [0..-6838] -> slider [0..1000]
 */
export function metersToSlider(meters) {
  const m = Math.max(MIN_DEPTH_M, Math.min(0, Number(meters) || 0));
  if (m >= -200) {
    return -m / 0.5;
  }
  if (m >= -2000) {
    return 400 + ((-m - 200) / 1800) * 250;
  }
  if (m >= -6000) {
    return 650 + ((-m - 2000) / 4000) * 300;
  }
  return 950 + ((-m - 6000) / (Math.abs(MIN_DEPTH_M) - 6000)) * 50;
}

export function formatMeters(meters) {
  const rounded = Math.round(meters);
  if (rounded === 0) return "0 m";
  return `${rounded.toLocaleString("en-US")} m`;
}

export function formatSignedMeters(meters) {
  const rounded = Math.round(Number(meters) || 0);
  if (rounded === 0) return "0 m";
  if (rounded > 0) return `+${rounded.toLocaleString("en-US")} m`;
  return `${rounded.toLocaleString("en-US")} m`;
}

export const MIN_PROFILE_KM = 2;

export function isProfileTooShort(totalKm) {
  return (Number(totalKm) || 0) < MIN_PROFILE_KM;
}

export const DEPTH_MILESTONES = [
  {
    id: "present",
    min: -15,
    max: 1,
    rangeLabel: "0 m",
    title: "現今海平面",
    desc: "海平面維持現狀。台灣西側的台灣海峽水深大多不到百公尺，東岸外海卻在短短數十公里內急降數千公尺。"
  },
  {
    id: "strait",
    min: -115,
    max: -15,
    rangeLabel: "-60 m ～ -100 m",
    title: "台灣海峽幾乎見底",
    desc: "只要抽乾不到 100 公尺，平均水深約 60 公尺的台灣海峽大半就已露出乾暖沙質海床，與歐亞大陸連成一片；東岸外海此時依然是一片深藍。"
  },
  {
    id: "shelf",
    min: -400,
    max: -115,
    rangeLabel: "約 -200 m",
    title: "大陸棚邊緣現形",
    desc: "下降到約 -200 公尺，西側與北側平緩的淺海大陸棚幾乎全面裸露；東岸則貼近海岸線便直接切入陡峭的大陸坡。"
  },
  {
    id: "slope",
    min: -3200,
    max: -400,
    rangeLabel: "-1,000 m ～ -3,000 m",
    title: "東岸大陸坡陡降",
    desc: "花蓮、台東外海展現極為陡峭的海底坡度，短距離內從海平面急墜數千公尺，與西側平緩淺海形成鮮明對比。"
  },
  {
    id: "basin",
    min: -5500,
    max: -3200,
    rangeLabel: "-4,000 m ～ -5,000 m",
    title: "深海盆地逐步露出",
    desc: "花東海盆、沖繩海槽深部與菲律賓海深海平原現形，藍色海水已大幅退縮至東側最深處。"
  },
  {
    id: "trench",
    min: -10000,
    max: -5500,
    rangeLabel: "-5,500 m ～ -6,838 m",
    title: "深海海溝全貌",
    desc: "東側琉球海溝與西南側馬尼拉海溝最深處完全顯露（本資料集最深約 -6,838 公尺），呈現板塊隱沒造成的深邃海溝。"
  }
];

export function getDepthMilestone(meters) {
  const m = Number(meters) || 0;
  for (const item of DEPTH_MILESTONES) {
    if (m <= item.max && m > item.min) return item;
  }
  return DEPTH_MILESTONES[DEPTH_MILESTONES.length - 1];
}

/**
 * Bilinear interpolation of terrain elevation (in meters) at (lon, lat).
 * Grid is row-major, row 0 = southernmost lat (lat_first), col 0 = westernmost lon (lon_first).
 */
export function sampleElevationBilinear(elevGrid, meta, lon, lat) {
  const { rows, cols, lat_first, lat_last, lon_first, lon_last } = meta;
  const fx = Math.max(0, Math.min(cols - 1, ((lon - lon_first) / (lon_last - lon_first)) * (cols - 1)));
  const fy = Math.max(0, Math.min(rows - 1, ((lat - lat_first) / (lat_last - lat_first)) * (rows - 1)));

  const c0 = Math.floor(fx);
  const r0 = Math.floor(fy);
  const c1 = Math.min(cols - 1, c0 + 1);
  const r1 = Math.min(rows - 1, r0 + 1);
  const tx = fx - c0;
  const ty = fy - r0;

  const z00 = elevGrid[r0 * cols + c0];
  const z10 = elevGrid[r0 * cols + c1];
  const z01 = elevGrid[r1 * cols + c0];
  const z11 = elevGrid[r1 * cols + c1];

  const z0 = z00 + (z10 - z00) * tx;
  const z1 = z01 + (z11 - z01) * tx;
  return z0 + (z1 - z0) * ty;
}

/**
 * Sample a terrain cross-section profile along line A -> B in 1:1 projected km space.
 */
export function sampleProfileLine(elevGrid, meta, pointA, pointB, steps = 200) {
  const count = Math.max(2, Math.floor(steps));
  const xA = lonToX(pointA.lon);
  const zA = latToZ(pointA.lat);
  const xB = lonToX(pointB.lon);
  const zB = latToZ(pointB.lat);
  const totalKm = Math.hypot(xB - xA, zB - zA);

  const points = [];
  let minElev = Infinity;
  let maxElev = -Infinity;

  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const lon = pointA.lon + (pointB.lon - pointA.lon) * t;
    const lat = pointA.lat + (pointB.lat - pointA.lat) * t;
    const elevM = sampleElevationBilinear(elevGrid, meta, lon, lat);
    if (elevM < minElev) minElev = elevM;
    if (elevM > maxElev) maxElev = elevM;
    points.push({
      t,
      distKm: totalKm * t,
      lon,
      lat,
      elevM
    });
  }

  return {
    a: { lon: pointA.lon, lat: pointA.lat },
    b: { lon: pointB.lon, lat: pointB.lat },
    totalKm,
    minElev,
    maxElev,
    points
  };
}

/**
 * Build non-overlapping, duplicate-free X-axis distance tick labels for a 2D profile.
 * Uses 1 decimal place for short profiles (< 10 km) so ~2-3 km transects never repeat rounded km labels.
 */
export function buildProfileDistanceTicks(totalKm, tickCount = 4) {
  const total = Math.max(0, Number(totalKm) || 0);
  const steps = Math.max(1, Math.floor(tickCount));
  const useDecimal = total < 10;
  const fmt = (km) => (useDecimal ? `${km.toFixed(1)} km` : `${Math.round(km)} km`);

  const ticks = [];
  const seen = new Set();

  for (let i = 0; i <= steps; i++) {
    const km = (total * i) / steps;
    const valStr = i === 0 ? "0 km" : fmt(km);
    if (i > 0 && i < steps && seen.has(valStr)) continue;
    seen.add(valStr);
    const align = i === 0 ? "left" : i === steps ? "right" : "center";
    const label = i === 0 ? "A · 0 km" : i === steps ? `B · ${valStr}` : valStr;
    ticks.push({ distKm: km, label, align });
  }
  return ticks;
}

/**
 * Compute each INT16 terrain cell's lowest escape elevation to the outer grid
 * boundary (priority flood, four-neighbour connectivity). A cell is connected to
 * the sea precisely when its threshold is strictly below the current water
 * level. This preserves enclosed inland basins and allows the connected ocean
 * to retreat past sills as the water drains, without per-frame flood fills.
 */
export function buildOceanThresholds(elevGrid, { rows, cols }) {
  const count = rows * cols;
  if (!(elevGrid instanceof Int16Array) || elevGrid.length !== count || rows < 1 || cols < 1) {
    throw new TypeError("expected an INT16 grid with matching dimensions");
  }
  const thresholds = new Int16Array(count);
  const visited = new Uint8Array(count);
  // All elevations are signed integer meters; a bucket queue is O(cells + 65536).
  const offset = 32768;
  const heads = new Int32Array(65536).fill(-1);
  const next = new Int32Array(count).fill(-1);
  function enqueue(index, level) {
    if (visited[index]) return;
    visited[index] = 1;
    thresholds[index] = level;
    const bucket = level + offset;
    next[index] = heads[bucket];
    heads[bucket] = index;
  }
  for (let r = 0; r < rows; r++) {
    enqueue(r * cols, elevGrid[r * cols]);
    const right = r * cols + cols - 1;
    enqueue(right, elevGrid[right]);
  }
  for (let c = 0; c < cols; c++) {
    enqueue(c, elevGrid[c]);
    const top = (rows - 1) * cols + c;
    enqueue(top, elevGrid[top]);
  }
  for (let bucket = 0; bucket < heads.length; bucket++) {
    const level = bucket - offset;
    while (heads[bucket] !== -1) {
      const index = heads[bucket];
      heads[bucket] = next[index];
      const c = index % cols;
      const r = Math.floor(index / cols);
      if (c > 0) enqueue(index - 1, Math.max(level, elevGrid[index - 1]));
      if (c + 1 < cols) enqueue(index + 1, Math.max(level, elevGrid[index + 1]));
      if (r > 0) enqueue(index - cols, Math.max(level, elevGrid[index - cols]));
      if (r + 1 < rows) enqueue(index + cols, Math.max(level, elevGrid[index + cols]));
    }
  }
  return thresholds;
}

/** Pack signed meter thresholds losslessly into RGBA8 texture bytes. */
export function encodeOceanThresholds(thresholds) {
  const rgba = new Uint8ClampedArray(thresholds.length * 4);
  for (let i = 0; i < thresholds.length; i++) {
    const value = thresholds[i] + 32768;
    rgba[4 * i] = value >> 8;
    rgba[4 * i + 1] = value & 255;
    rgba[4 * i + 3] = 255;
  }
  return rgba;
}

export function isOceanConnected(threshold, level) {
  return threshold < level;
}

// Fixed projection (same as the terrain) keeps the distance scale constant.
export const SCAN_NORTH = 25.3;
export const SCAN_SOUTH = 21.9;
export const SCAN_DURATION_MS = 20000;
export const SCAN_STEPS = Math.round((SCAN_NORTH - SCAN_SOUTH) * KM_PER_DEG_LAT / 5);
export const SCAN_CITIES = [
  [25.04, "台北"], [24.80, "新竹"], [24.15, "台中"],
  [23.48, "嘉義"], [22.99, "台南"],
  [22.63, "高雄"], [22.00, "恆春"]
];
export function scanSlice(meta, index) {
  const step = Math.max(0, Math.min(SCAN_STEPS, Math.round(Number(index) || 0)));
  const lat = Math.max(meta.lat_first, Math.min(meta.lat_last, SCAN_NORTH - (SCAN_NORTH - SCAN_SOUTH) * step / SCAN_STEPS));
  const west = Math.max(meta.lon_first, 119), east = Math.min(meta.lon_last, 123);
  const city = SCAN_CITIES.reduce((best, cur) => Math.abs(cur[0] - lat) < Math.abs(best[0] - lat) ? cur : best)[1];
  return { step, lat, city, a: {lon: west, lat}, b: {lon: east, lat}, totalKm: (east-west)*KM_PER_DEG_LON };
}

// Direct manipulation uses a 5 km minimum; keep the existing plotting helper
// threshold for compatibility with the original profile utility.
export const DRAG_MIN_PROFILE_KM = 5;
export const PROFILE_PRESETS = Object.freeze({
  north: {a:{lon:121.40,lat:25.02}, b:{lon:122.30,lat:24.74}},
  central: {a:{lon:120.62,lat:24.18}, b:{lon:122.02,lat:23.98}},
  south: {a:{lon:120.25,lat:22.99}, b:{lon:121.50,lat:22.80}}
});
export function clampProfilePoint(meta, point) {
  return {
    lon:Math.max(meta.lon_first, Math.min(meta.lon_last, point.lon)),
    lat:Math.max(meta.lat_first, Math.min(meta.lat_last, point.lat))
  };
}
export function profileDistanceKm(a,b) {
  return Math.hypot((a.lon-b.lon)*KM_PER_DEG_LON,(a.lat-b.lat)*KM_PER_DEG_LAT);
}
export function profilePair(meta,a,b) {
  if (![a?.lon,a?.lat,b?.lon,b?.lat].every(Number.isFinite)) return null;
  a=clampProfilePoint(meta,a); b=clampProfilePoint(meta,b);
  return profileDistanceKm(a,b)>=DRAG_MIN_PROFILE_KM ? {a,b} : null;
}
export function translateProfile(meta,a,b,delta) {
  const lon=Math.max(meta.lon_first-Math.min(a.lon,b.lon),Math.min(meta.lon_last-Math.max(a.lon,b.lon),delta.lon));
  const lat=Math.max(meta.lat_first-Math.min(a.lat,b.lat),Math.min(meta.lat_last-Math.max(a.lat,b.lat),delta.lat));
  return profilePair(meta,{lon:a.lon+lon,lat:a.lat+lat},{lon:b.lon+lon,lat:b.lat+lat});
}
