import test from "node:test";
import assert from "node:assert/strict";
import {
  clamp01,
  clampRange,
  computeCardMorphMetrics,
  computeOverlapClipMetrics,
  hexToNormalizedRgb,
  resolveActiveServiceIndex,
  smootherStep,
} from "./services-morph-math";

test("clamp01, clampRange, and smootherStep handle boundaries cleanly", () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.8), 1);
  assert.equal(clamp01(Number.NaN), 0);
  assert.equal(clampRange(5, -2, 2), 2);
  assert.equal(clampRange(-5, -2, 2), -2);
  assert.equal(smootherStep(0), 0);
  assert.equal(smootherStep(0.5), 0.5);
  assert.equal(smootherStep(1), 1);
});

test("hexToNormalizedRgb parses valid 6-digit hex colors and falls back safely", () => {
  const [r, g, b] = hexToNormalizedRgb("#ff8000");
  assert.ok(Math.abs(r - 1) < 1e-6);
  assert.ok(Math.abs(g - 128 / 255) < 1e-6);
  assert.equal(b, 0);

  const fallback = hexToNormalizedRgb("invalid");
  assert.equal(fallback.length, 3);
});

test("resolveActiveServiceIndex maps scroll progress across 6 service stops", () => {
  const start = resolveActiveServiceIndex(0, 6);
  assert.equal(start.activeIndex, 0);
  assert.equal(start.morphFloat, 0);

  const mid = resolveActiveServiceIndex(0.5, 6);
  assert.equal(mid.morphFloat, 2.5);
  assert.equal(mid.activeIndex, 3);

  const end = resolveActiveServiceIndex(1, 6);
  assert.equal(end.activeIndex, 5);
  assert.equal(end.morphFloat, 5);
});

test("computeCardMorphMetrics settles flat at rest and applies curved twist + wave while approaching or scrolling", () => {
  const restingActive = computeCardMorphMetrics(2, 2, 6, {
    scrollVelocity: 0,
    slug: "digital-marketing-oman",
  });
  assert.equal(restingActive.scale, 1);
  assert.equal(restingActive.translateY, 0);
  assert.equal(restingActive.rotateXDeg, 0);
  assert.equal(restingActive.dimOpacity, 0);
  assert.equal(restingActive.domOpacity, 1);
  assert.equal(restingActive.focusStrength, 1);
  assert.equal(restingActive.twistRad, 0);
  assert.equal(restingActive.bendPx, 0);
  assert.equal(restingActive.waveAmpPx, 0);

  const scrollingActive = computeCardMorphMetrics(2, 2, 6, {
    scrollVelocity: 1.1,
    slug: "digital-marketing-oman",
  });
  assert.ok(Math.abs(scrollingActive.twistRad) > 0.05);
  assert.ok(scrollingActive.bendPx > 10);
  assert.ok(scrollingActive.waveAmpPx > 10);

  const incoming = computeCardMorphMetrics(4, 2, 6, {
    scrollVelocity: 0,
    isRtl: false,
    slug: "ai-solutions-muscat",
  });
  assert.ok(incoming.scale < 1);
  assert.equal(incoming.domOpacity, 1);
  assert.ok(incoming.twistRad > 0.25);
  assert.ok(incoming.bendPx > 30);
  assert.ok(incoming.waveAmpPx > 15);

  const incomingRtl = computeCardMorphMetrics(4, 2, 6, {
    scrollVelocity: 0,
    isRtl: true,
    slug: "ai-solutions-muscat",
  });
  assert.ok(Math.abs(incomingRtl.twistRad + incoming.twistRad) < 1e-9);

  const stackedBehind = computeCardMorphMetrics(0, 2, 6, {
    scrollVelocity: 0,
    slug: "web-design-company-oman",
  });
  assert.ok(stackedBehind.scale < 1 && stackedBehind.scale >= 0.87);
  assert.ok(stackedBehind.dimOpacity > 0 && stackedBehind.dimOpacity <= 0.42);
  assert.equal(stackedBehind.domOpacity, 0);
  assert.ok(stackedBehind.bendPx < 0);
});

test("computeOverlapClipMetrics clips only overlapping lower portion and fades deeply stacked cards", () => {
  const uncovered = computeOverlapClipMetrics(168, 320, 1, 640);
  assert.equal(uncovered.clipBottomLocalPx, null);
  assert.equal(uncovered.visibleOpacity, 1);
  assert.equal(uncovered.interactive, true);

  // Mobile partial overlap: 164px exposed above next card
  const partialOverlap = computeOverlapClipMetrics(96, 304, 1, 260);
  assert.ok(partialOverlap.clipBottomLocalPx !== null);
  assert.ok(partialOverlap.clipBottomLocalPx > 140);
  assert.equal(partialOverlap.visibleOpacity, 1);
  assert.equal(partialOverlap.interactive, true);

  // Deeply stacked card: only 18px peeking above next card
  const deepStack = computeOverlapClipMetrics(132, 320, 0.94, 150);
  assert.ok(deepStack.clipBottomLocalPx !== null);
  assert.equal(deepStack.visibleOpacity, 0);
  assert.equal(deepStack.interactive, false);
});
