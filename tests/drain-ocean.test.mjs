import test from "node:test";
import assert from "node:assert/strict";
import {
  KM_PER_DEG_LAT,
  KM_PER_DEG_LON,
  MIN_DEPTH_M,
  lonToX,
  latToZ,
  elevToY,
  sliderToMeters,
  metersToSlider,
  formatMeters,
  getDepthMilestone
} from "../assets/drain-ocean-math.mjs";

test("1:1 true-scale projection maps 1000m vertical and 1km horizontal to 1 world unit", () => {
  assert.equal(elevToY(0), 0);
  assert.equal(elevToY(-1000), -1);
  assert.equal(elevToY(3624), 3.624);
  assert.equal(elevToY(-6838), -6.838);
  assert.equal(lonToX(121.0), 0);
  assert.equal(latToZ(23.5), 0);
  // 1 degree lat north -> -111.32 world units (km)
  assert.ok(Math.abs(latToZ(24.5) + KM_PER_DEG_LAT) < 1e-9);
  // 1 degree lon east -> +102.0869 world units (km)
  assert.ok(Math.abs(lonToX(122.0) - KM_PER_DEG_LON) < 1e-9);
  assert.ok(KM_PER_DEG_LON > 102 && KM_PER_DEG_LON < 102.2);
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
