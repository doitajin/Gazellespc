export type ServiceDiscipline = "platforms" | "growth";

export interface ServiceMorphPreset {
  slug: string;
  discipline: ServiceDiscipline;
  accentHex: string;
  secondaryHex: string;
  waveFreq: number;
  twistBias: number;
}

export interface CardMorphMetrics {
  scale: number;
  translateY: number;
  rotateXDeg: number;
  dimOpacity: number;
  /** DOM content opacity (fades to 0 when tucked beneath an incoming card to prevent text bleed-through) */
  domOpacity: number;
  focusStrength: number;
  borderRadiusPx: number;
  /** Signed torsional twist in radians along the card axis (0 when active/flat) */
  twistRad: number;
  /** Peak Z-axis curved liquid bend in CSS pixels (0 when active/flat) */
  bendPx: number;
  /** Traveling sinusoidal wave amplitude in CSS pixels */
  waveAmpPx: number;
  /** Traveling wave spatial frequency multiplier */
  waveFreq: number;
}

export const SERVICE_MORPH_PRESETS: Record<string, ServiceMorphPreset> = {
  "web-design-company-oman": {
    slug: "web-design-company-oman",
    discipline: "platforms",
    accentHex: "#2563eb",
    secondaryHex: "#38bdf8",
    waveFreq: 2.3,
    twistBias: 1.0,
  },
  "ecommerce-development-muscat": {
    slug: "ecommerce-development-muscat",
    discipline: "platforms",
    accentHex: "#1d4ed8",
    secondaryHex: "#06b6d4",
    waveFreq: 2.7,
    twistBias: -1.0,
  },
  "digital-marketing-oman": {
    slug: "digital-marketing-oman",
    discipline: "growth",
    accentHex: "#0284c7",
    secondaryHex: "#10b981",
    waveFreq: 3.1,
    twistBias: 1.0,
  },
  "seo-company-oman": {
    slug: "seo-company-oman",
    discipline: "growth",
    accentHex: "#0ea5e9",
    secondaryHex: "#34d399",
    waveFreq: 2.8,
    twistBias: -1.0,
  },
  "ai-solutions-muscat": {
    slug: "ai-solutions-muscat",
    discipline: "platforms",
    accentHex: "#3b82f6",
    secondaryHex: "#22d3ee",
    waveFreq: 3.4,
    twistBias: 1.0,
  },
  "social-media-management-muscat": {
    slug: "social-media-management-muscat",
    discipline: "growth",
    accentHex: "#0284c7",
    secondaryHex: "#06b6d4",
    waveFreq: 2.6,
    twistBias: -1.0,
  },
};

const FALLBACK_PRESET: ServiceMorphPreset =
  SERVICE_MORPH_PRESETS["web-design-company-oman"];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function clampRange(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function smootherStep(t: number): number {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function hexToNormalizedRgb(hex: string): [number, number, number] {
  const clean = hex.replace(/^#/, "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [0.15, 0.39, 0.92];
  }
  const intVal = Number.parseInt(clean, 16);
  return [
    ((intVal >> 16) & 255) / 255,
    ((intVal >> 8) & 255) / 255,
    (intVal & 255) / 255,
  ];
}

export function getPresetForSlug(slug: string): ServiceMorphPreset {
  return SERVICE_MORPH_PRESETS[slug] ?? FALLBACK_PRESET;
}

export function resolveActiveServiceIndex(
  progress01: number,
  totalCards: number,
): { progress: number; morphFloat: number; activeIndex: number } {
  const safeTotal = Math.max(1, totalCards);
  const progress = clamp01(progress01);
  const maxIndex = Math.max(0, safeTotal - 1);
  const morphFloat = progress * maxIndex;
  const activeIndex = Math.min(maxIndex, Math.max(0, Math.round(morphFloat)));
  return { progress, morphFloat, activeIndex };
}

export interface CardMorphOptions {
  scrollVelocity?: number;
  isRtl?: boolean;
  slug?: string;
}

/**
 * Computes continuous GSAP-scrubbed card deck transforms + Three.js 3D curved
 * liquid bend, torsional twist, and traveling wave kinematics per card.
 *
 * When a card lands in active focus (`delta === 0`) and scroll velocity settles,
 * curvature, twist, and wave decay to zero so typography stays razor-sharp.
 */
export function computeCardMorphMetrics(
  cardIndex: number,
  morphFloat: number,
  totalCards: number,
  options: CardMorphOptions = {},
): CardMorphMetrics {
  const safeTotal = Math.max(1, totalCards);
  const clampedMorph = Math.min(safeTotal - 1, Math.max(0, morphFloat));
  const delta = cardIndex - clampedMorph;
  const absDelta = Math.abs(delta);
  const preset = options.slug ? getPresetForSlug(options.slug) : FALLBACK_PRESET;
  const rtlSign = options.isRtl ? -1 : 1;

  // Normalized scroll velocity factor [0..1.8] (smoothly excites liquid wave & twist)
  const rawVel = Number.isFinite(options.scrollVelocity)
    ? (options.scrollVelocity ?? 0)
    : 0;
  const velMagnitude = clampRange(Math.abs(rawVel), 0, 1.8);
  const velDirection = rawVel >= 0 ? 1 : -1;

  const focusStrength = clamp01(1 - absDelta * 0.85);

  if (delta < 0) {
    // Stacked behind active card: fade covered DOM content quickly to avoid bleed-through
    // while keeping layered Three.js 3D slabs cleanly peeking behind.
    const depth = Math.abs(delta);
    const easedDepth = smootherStep(clamp01(depth / 3.0));
    const scale = Math.max(0.87, 1 - depth * 0.032);
    const translateY = Math.max(-22, -depth * 5.5);
    const rotateXDeg = Math.min(2.0, depth * 0.5);
    const dimOpacity = Math.min(0.42, depth * 0.13);
    const domOpacity = clamp01(1 + delta * 2.4);
    const borderRadiusPx = lerp(26, 20, clamp01(depth * 0.45));

    const twistRad =
      (-0.09 * easedDepth + velDirection * velMagnitude * 0.05) *
      preset.twistBias *
      rtlSign;
    const bendPx = -16 * easedDepth - velMagnitude * 7;
    const waveAmpPx = 5 * easedDepth + velMagnitude * 10;

    return {
      scale,
      translateY,
      rotateXDeg,
      dimOpacity,
      domOpacity,
      focusStrength,
      borderRadiusPx,
      twistRad,
      bendPx,
      waveAmpPx,
      waveFreq: preset.waveFreq,
    };
  }

  // Active focal card (delta === 0) or incoming card gliding upward (delta > 0)
  const approach = clamp01(delta / 1.35);
  const easedApproach = smootherStep(approach);
  const scale = lerp(1.0, 0.945, easedApproach);
  const translateY = lerp(0, 14, easedApproach);
  const rotateXDeg = lerp(0, -2.4, easedApproach);
  const dimOpacity = lerp(0, 0.08, easedApproach);
  const borderRadiusPx = lerp(26, 22, easedApproach);

  // Incoming card curls in Z, twists torsionally across its span, and carries a liquid wave;
  // near delta === 0, geometric twist & bend unwind cleanly unless actively scrolling fast.
  const twistRad =
    (0.32 * easedApproach + velDirection * velMagnitude * 0.14) *
    preset.twistBias *
    rtlSign;
  const bendPx = 36 * easedApproach + velMagnitude * 16;
  const waveAmpPx = 18 * easedApproach + velMagnitude * 20;

  return {
    scale,
    translateY,
    rotateXDeg,
    dimOpacity,
    domOpacity: 1,
    focusStrength,
    borderRadiusPx,
    twistRad,
    bendPx,
    waveAmpPx,
    waveFreq: preset.waveFreq,
  };
}

export interface CardOverlapClip {
  /** Local-space bottom inset in CSS px for clip-path, or null when uncovered */
  clipBottomLocalPx: number | null;
  /** Smoothly faded opacity when less than ~52px of card remains exposed above next card */
  visibleOpacity: number;
  /** Whether covered card should accept pointer interactions */
  interactive: boolean;
}

/**
 * Prevents covered stacked cards' transparent DOM text/icons from bleeding through
 * overlapping WebGL card slabs by clipping strictly at the next card's leading edge
 * and fading once only a thin peek strip remains exposed.
 */
export function computeOverlapClipMetrics(
  cardTopPx: number,
  cardHeightPx: number,
  cardScale: number,
  nextCardTopPx: number | null,
): CardOverlapClip {
  if (
    nextCardTopPx === null ||
    !Number.isFinite(nextCardTopPx) ||
    !Number.isFinite(cardTopPx) ||
    !Number.isFinite(cardHeightPx) ||
    cardHeightPx <= 0
  ) {
    return {
      clipBottomLocalPx: null,
      visibleOpacity: 1,
      interactive: true,
    };
  }

  const safeScale = Math.max(0.5, Number.isFinite(cardScale) ? cardScale : 1);
  const scaledHeight = cardHeightPx * safeScale;
  const cardBottomPx = cardTopPx + scaledHeight;
  const coveredBottomPx = Math.max(0, cardBottomPx - nextCardTopPx);

  if (coveredBottomPx <= 0) {
    return {
      clipBottomLocalPx: null,
      visibleOpacity: 1,
      interactive: true,
    };
  }

  const exposedPx = Math.max(0, scaledHeight - coveredBottomPx);
  // Keep full 1.0 opacity whenever meaningful content (>= 56px) is exposed above next card;
  // once tucked into the stacked header strip (< 56px), smoothly fade DOM text to 0.
  const visibleOpacity = clamp01((exposedPx - 28) / 28);
  const clipBottomLocalPx = Math.min(
    cardHeightPx,
    (coveredBottomPx + 4) / safeScale,
  );

  return {
    clipBottomLocalPx,
    visibleOpacity,
    interactive: visibleOpacity >= 0.2,
  };
}

