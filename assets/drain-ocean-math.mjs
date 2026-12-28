// Pure 1:1 true-scale projection, non-linear sea-level slider, and depth milestones
// Shared between assets/drain-ocean.js and tests/drain-ocean.test.mjs

export const LON0 = 121.0;
export const LAT0 = 23.5;
export const KM_PER_DEG_LAT = 111.32;
export const KM_PER_DEG_LON = KM_PER_DEG_LAT * Math.cos((LAT0 * Math.PI) / 180);
export const MIN_DEPTH_M = -6838; // ETOPO 2022 dataset minimum in Taiwan extent
export const MAX_ELEV_M = 3624;   // ETOPO 2022 dataset maximum in Taiwan extent

/**
 * 1:1 true-scale projection (1 world unit = 1 km = 1,000 m)
 * Horizontal: lonToX / latToZ return km from (121.0°E, 23.5°N)
 * Vertical: elevToY returns km (meters / 1000), vertical exaggeration = 1x
 */
export function lonToX(lon) {
  return (lon - LON0) * KM_PER_DEG_LON;
}

export function latToZ(lat) {
  return -(lat - LAT0) * KM_PER_DEG_LAT || 0;
}

export function elevToY(meters) {
  return meters / 1000;
}

/**
 * Non-linear slider [0..1000] -> sea level in meters [0..-6838]
 * Fine resolution in 0m -> -200m (first 40% of slider travel) so the
 * Taiwan Strait (-60m ~ -100m) draining is smooth and detailed.
 */
export function sliderToMeters(sliderValue) {
  const s = Math.max(0, Math.min(1000, Number(sliderValue) || 0));
  if (s <= 400) {
    // 0..400 -> 0..-200 m (0.5 m per unit)
    return -0.5 * s || 0;
  }
  if (s <= 650) {
    // 400..650 -> -200..-2000 m
    return -200 - 1800 * ((s - 400) / 250);
  }
  if (s <= 950) {
    // 650..950 -> -2000..-6000 m
    return -2000 - 4000 * ((s - 650) / 300);
  }
  // 950..1000 -> -6000..-6838 m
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
    desc: "只要抽乾不到 100 公尺，平均水深約 60 公尺的台灣海峽大半就已露出海床，與歐亞大陸連成一片；東岸外海此時依然深不見底。"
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
    desc: "花東海盆、沖繩海槽深部與菲律賓海深海平原現形，在 1:1 真實比例下仍能清楚看出西淺東深的巨幅落差。"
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
