import test from "node:test";
import assert from "node:assert/strict";
import {
  computeShortestTargetOffset,
  computeTestimonialCardMetrics,
  deriveClientInitials,
  normalizeCircularDelta,
  resolveNearestCircularIndex,
} from "./testimonials-carousel-math";

test("deriveClientInitials strips honorific titles cleanly in English and Arabic", () => {
  assert.equal(deriveClientInitials("Dr. Fatma Al-Harthi"), "FA");
  assert.equal(deriveClientInitials("Mohammed Al-Busaidi"), "MA");
  assert.equal(deriveClientInitials("د. فاطمة الحارثية"), "فح");
});

test("circular wrap helpers compute shortest path across testimonial boundary", () => {
  assert.equal(resolveNearestCircularIndex(4.8, 5), 0);
  assert.equal(resolveNearestCircularIndex(-0.8, 5), 4);
  assert.ok(Math.abs(normalizeCircularDelta(0, 4.2, 5) - 0.8) < 1e-9);
  assert.ok(Math.abs(normalizeCircularDelta(4, 0.1, 5) - -1.1) < 1e-9);

  // Going from card 4 (offset 4) directly to card 0 steps +1 to offset 5 instead of -4
  assert.equal(computeShortestTargetOffset(4, 0, 5), 5);
  // Going from card 0 (offset 5) back to card 4 steps -1 to offset 4
  assert.equal(computeShortestTargetOffset(5, 4, 5), 4);
});

test("computeTestimonialCardMetrics unwinds flat at rest and bends dynamically with drag or flanking offset", () => {
  const atRest = computeTestimonialCardMetrics(2, 2, 5, {
    velocity: 0,
    isRtl: false,
  });
  assert.equal(atRest.delta, 0);
  assert.equal(atRest.scale, 1);
  assert.equal(atRest.bendPx, 0);
  assert.equal(atRest.twistRad, 0);
  assert.equal(atRest.waveAmpPx, 0);
  assert.equal(atRest.opacity, 1);
  assert.equal(atRest.domOpacity, 1);
  assert.equal(atRest.dimOpacity, 0);

  const dragging = computeTestimonialCardMetrics(2, 2, 5, {
    velocity: 1.8,
    isRtl: false,
  });
  assert.ok(Math.abs(dragging.bendPx) > 10);
  assert.ok(Math.abs(dragging.twistRad) > 0.05);
  assert.ok(dragging.waveAmpPx > 10);

  const rightNeighbor = computeTestimonialCardMetrics(3, 2, 5, {
    velocity: 0,
    isRtl: false,
  });
  assert.ok(rightNeighbor.xOffsetRatio > 0.5);
  assert.ok(rightNeighbor.arcZPx < -50);
  assert.ok(rightNeighbor.scale < 1);
  assert.equal(rightNeighbor.domOpacity, 0);

  const rightNeighborRtl = computeTestimonialCardMetrics(3, 2, 5, {
    velocity: 0,
    isRtl: true,
  });
  assert.ok(Math.abs(rightNeighborRtl.xOffsetRatio + rightNeighbor.xOffsetRatio) < 1e-9);

  // Midpoint between card 2 and card 3 (virtualOffset = 2.5): both cards cross-fade cleanly without hitting 0 text opacity
  const midOutgoing = computeTestimonialCardMetrics(2, 2.5, 5, { velocity: 1.2 });
  const midIncoming = computeTestimonialCardMetrics(3, 2.5, 5, { velocity: 1.2 });
  assert.ok(midOutgoing.domOpacity > 0.25);
  assert.ok(midIncoming.domOpacity > 0.25);
});
