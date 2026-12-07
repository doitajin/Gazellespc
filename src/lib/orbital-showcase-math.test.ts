import test from "node:test";
import assert from "node:assert/strict";
import {
  OMAN_COORDINATES,
  computeOrbitalSlotAngle,
  computeShortestAngleDelta,
  getGlobeTargetYawForLon,
  getTargetRingRotationForIndex,
  getValidShowcaseClients,
  globeLatLonToUv,
  latLonToGlobeVector,
  normalizeShowcaseProjects,
  resolveFrontIndexFromAngle,
} from "./orbital-showcase-math";
import type { WpCaseStudy } from "./wordpress-types";

test("computeOrbitalSlotAngle spaces items evenly around circle and flips cleanly in RTL", () => {
  assert.equal(computeOrbitalSlotAngle(0, 4, false), 0);
  assert.ok(Math.abs(computeOrbitalSlotAngle(1, 4, false) - Math.PI / 2) < 1e-9);
  assert.ok(Math.abs(computeOrbitalSlotAngle(2, 4, false) - Math.PI) < 1e-9);
  assert.ok(Math.abs(computeOrbitalSlotAngle(1, 4, true) + Math.PI / 2) < 1e-9);
});

test("computeShortestAngleDelta always picks shortest wrap-around path in [-PI, PI]", () => {
  const fromNearEnd = (11 * Math.PI) / 6;
  const toNearZero = Math.PI / 6;
  const delta = computeShortestAngleDelta(fromNearEnd, toNearZero);
  assert.ok(Math.abs(delta - Math.PI / 3) < 1e-9);

  const reverseDelta = computeShortestAngleDelta(toNearZero, fromNearEnd);
  assert.ok(Math.abs(reverseDelta + Math.PI / 3) < 1e-9);
});

test("getTargetRingRotationForIndex aligns clicked node to front (0 rad) with minimal rotation", () => {
  const count = 5;
  const currentAngle = 0.1;
  const target = getTargetRingRotationForIndex(1, count, currentAngle, false);
  const slot1 = computeOrbitalSlotAngle(1, count, false);
  const worldFront = Math.abs(computeShortestAngleDelta(slot1 + target, 0));
  assert.ok(worldFront < 1e-9);
  assert.ok(Math.abs(target - currentAngle) <= Math.PI + 1e-9);
});

test("resolveFrontIndexFromAngle returns index closest to viewer front angle", () => {
  const count = 6;
  const targetRing = getTargetRingRotationForIndex(4, count, 12.2, false);
  assert.equal(resolveFrontIndexFromAngle(targetRing, count, false), 4);

  const rtlTarget = getTargetRingRotationForIndex(2, count, -4.4, true);
  assert.equal(resolveFrontIndexFromAngle(rtlTarget, count, true), 2);
});

test("normalizeShowcaseProjects falls back deterministically and preserves safe routes", () => {
  const fallback = normalizeShowcaseProjects([]);
  assert.equal(fallback.length, 5);
  assert.equal(fallback[0].slug, "quantro-erp");
  assert.equal(fallback[0].href, "/portfolio");

  const wpMock = [
    {
      id: 42,
      slug: "muscat-bank-portal",
      title: { rendered: "Muscat &amp; Gulf Portal" },
      excerpt: { rendered: "<p>Enterprise fintech delivery.</p>" },
      date: "2026-01-01",
      content: { rendered: "" },
    } as unknown as WpCaseStudy,
  ];
  const live = normalizeShowcaseProjects(wpMock, "Featured");
  assert.equal(live.length, 1);
  assert.equal(live[0].title, "Muscat & Gulf Portal");
  assert.equal(live[0].excerpt, "Enterprise fintech delivery.");
  assert.equal(live[0].category, "Featured");
  assert.equal(live[0].href, "/portfolio/muscat-bank-portal");
});

test("getValidShowcaseClients excludes unresolved placeholder image IDs", () => {
  const valid = getValidShowcaseClients();
  assert.ok(valid.length >= 10);
  for (const partner of valid) {
    assert.ok(partner.imageUrl.startsWith("/images/clients/"));
  }
  assert.equal(
    valid.some((p) => p.imageId === "client-pinnacle"),
    false,
  );
});

test("latLonToGlobeVector preserves radius and aligns with SphereGeometry poles/equator", () => {
  const r = 1.38;
  const northPole = latLonToGlobeVector(90, 0, r);
  assert.ok(Math.abs(northPole.x) < 1e-9);
  assert.ok(Math.abs(northPole.y - r) < 1e-9);
  assert.ok(Math.abs(northPole.z) < 1e-9);

  const southPole = latLonToGlobeVector(-90, 45, r);
  assert.ok(Math.abs(southPole.y + r) < 1e-9);

  const oman = latLonToGlobeVector(OMAN_COORDINATES.lat, OMAN_COORDINATES.lon, r);
  const magnitude = Math.hypot(oman.x, oman.y, oman.z);
  assert.ok(Math.abs(magnitude - r) < 1e-9);
  assert.ok(oman.y > 0);
});

test("globeLatLonToUv and getGlobeTargetYawForLon bring Oman meridian to +Z front", () => {
  const uv = globeLatLonToUv(OMAN_COORDINATES.lat, OMAN_COORDINATES.lon);
  assert.ok(uv.u > 0.5 && uv.u < 1);
  assert.ok(uv.v > 0.5 && uv.v < 1);

  const r = 1.4;
  const oman = latLonToGlobeVector(OMAN_COORDINATES.lat, OMAN_COORDINATES.lon, r);
  const yaw = getGlobeTargetYawForLon(OMAN_COORDINATES.lon);
  const rotatedX = oman.x * Math.cos(yaw) + oman.z * Math.sin(yaw);
  const rotatedZ = -oman.x * Math.sin(yaw) + oman.z * Math.cos(yaw);

  assert.ok(Math.abs(rotatedX) < 1e-9);
  assert.ok(rotatedZ > 0);
});

