export interface TestimonialPreset {
  accentHex: string;
  secondaryHex: string;
  waveFreq: number;
  twistBias: number;
}

const DEFAULT_TESTIMONIAL_PRESETS: readonly TestimonialPreset[] = [
  {
    accentHex: "#0284c7",
    secondaryHex: "#10b981",
    waveFreq: 2.4,
    twistBias: 1.0,
  },
  {
    accentHex: "#2563eb",
    secondaryHex: "#06b6d4",
    waveFreq: 2.8,
    twistBias: -1.0,
  },
  {
    accentHex: "#0ea5e9",
    secondaryHex: "#38bdf8",
    waveFreq: 3.1,
    twistBias: 1.0,
  },
  {
    accentHex: "#1d4ed8",
    secondaryHex: "#22d3ee",
    waveFreq: 2.6,
    twistBias: -1.0,
  },
  {
    accentHex: "#0369a1",
    secondaryHex: "#34d399",
    waveFreq: 2.9,
    twistBias: 1.0,
  },
];

const TITLE_TOKENS = /^(dr|mr|mrs|ms|prof|الدكتور|الدكتورة|د|السيد|السيدة)\.?$/i;

function stripArabicDefiniteArticle(word: string): string {
  if (word.startsWith("ال") && word.length > 3) {
    return word.slice(2);
  }
  return word;
}

export function deriveClientInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .map((w) => w.replace(/[.،,]/g, ""))
    .filter((w) => w && !TITLE_TOKENS.test(w));
  if (words.length === 0) return name.trim().slice(0, 2).toUpperCase() || "CL";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  const first = words[0][0];
  const last = stripArabicDefiniteArticle(words[words.length - 1])[0];
  return (first + last).toUpperCase();
}

export function getPresetForTestimonialIndex(index: number): TestimonialPreset {
  const len = DEFAULT_TESTIMONIAL_PRESETS.length;
  const safe = ((index % len) + len) % len;
  return DEFAULT_TESTIMONIAL_PRESETS[safe];
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function clampRange(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function hexToNormalizedRgb(hex: string): [number, number, number] {
  const clean = hex.replace(/^#/, "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    return [0.01, 0.52, 0.78];
  }
  const intVal = Number.parseInt(clean, 16);
  return [
    ((intVal >> 16) & 255) / 255,
    ((intVal >> 8) & 255) / 255,
    (intVal & 255) / 255,
  ];
}

/**
 * Wraps any continuous offset into integer carousel index [0, totalCards - 1].
 */
export function resolveNearestCircularIndex(
  virtualOffset: number,
  totalCards: number,
): number {
  if (totalCards <= 1 || !Number.isFinite(virtualOffset)) return 0;
  const rounded = Math.round(virtualOffset);
  return ((rounded % totalCards) + totalCards) % totalCards;
}

/**
 * Signed shortest circular distance delta in [-totalCards/2, +totalCards/2].
 * Positive delta means the card lies ahead (to the right in LTR); negative behind.
 */
export function normalizeCircularDelta(
  cardIndex: number,
  virtualOffset: number,
  totalCards: number,
): number {
  if (totalCards <= 1 || !Number.isFinite(virtualOffset)) return 0;
  const raw = (cardIndex - virtualOffset) % totalCards;
  let wrapped = ((raw % totalCards) + totalCards) % totalCards;
  if (wrapped > totalCards * 0.5) {
    wrapped -= totalCards;
  }
  return wrapped;
}

/**
 * Computes the minimal target offset congruent to targetIndex (mod totalCards)
 * so navigating 4 -> 0 glides smoothly +1 instead of rewinding -4.
 */
export function computeShortestTargetOffset(
  currentOffset: number,
  targetIndex: number,
  totalCards: number,
): number {
  if (totalCards <= 1 || !Number.isFinite(currentOffset)) return 0;
  const normalizedTarget =
    ((targetIndex % totalCards) + totalCards) % totalCards;
  const delta = normalizeCircularDelta(
    normalizedTarget,
    currentOffset,
    totalCards,
  );
  return currentOffset + delta;
}

export interface TestimonialCardMetrics {
  /** Signed shortest wrap-around delta from center [-N/2..+N/2] */
  delta: number;
  /** Signed horizontal viewport shift in card-width fractions (RTL-aware) */
  xOffsetRatio: number;
  /** Z-axis curved arc recess in CSS pixels (0 at focus, negative on wings) */
  arcZPx: number;
  /** Scale factor (1 at center, smoothly tapering on flanking wings) */
  scale: number;
  /** Y-axis curved carousel yaw in degrees (0 at center) */
  rotateYDeg: number;
  /** 3D parabolic liquid Z bend in CSS pixels (0 when settled at focus) */
  bendPx: number;
  /** Signed torsional liquid twist in radians (0 when settled at focus) */
  twistRad: number;
  /** Traveling liquid ripple amplitude in CSS pixels */
  waveAmpPx: number;
  /** Spatial frequency for vertex liquid wave */
  waveFreq: number;
  /** Card opacity [0..1] */
  opacity: number;
  /** Semantic DOM reading overlay opacity (visible strictly near center focus) */
  domOpacity: number;
  /** Depth dimming [0..0.48] applied to flanking background slabs */
  dimOpacity: number;
  /** Center focus intensity [0..1] */
  focusStrength: number;
  /** Painter depth rank (higher = closer to viewer) */
  zRank: number;
}

/**
 * Computes curved 3D carousel placement and velocity-excited liquid vertex
 * deformation for a testimonial card. Centered resting cards settle completely
 * flat (`bendPx === 0`, `twistRad === 0`, `waveAmpPx === 0`) for sharp text.
 */
export function computeTestimonialCardMetrics(
  cardIndex: number,
  virtualOffset: number,
  totalCards: number,
  options: {
    velocity?: number;
    isRtl?: boolean;
  } = {},
): TestimonialCardMetrics {
  const safeTotal = Math.max(1, totalCards);
  const delta = normalizeCircularDelta(cardIndex, virtualOffset, safeTotal);
  const absDelta = Math.abs(delta);
  const rtlSign = options.isRtl ? -1 : 1;
  const preset = getPresetForTestimonialIndex(cardIndex);

  const rawVel = Number.isFinite(options.velocity) ? (options.velocity ?? 0) : 0;
  const clampedVel = clampRange(rawVel, -4.5, 4.5);
  const velMag = Math.abs(clampedVel);
  const velSign = clampedVel >= 0 ? 1 : -1;

  const focusStrength = clamp01(1 - absDelta * 0.9);
  const wingFactor = clamp01(absDelta / 1.15);
  const smoothWing = wingFactor * wingFactor * (3 - 2 * wingFactor);

  // Curved arc spacing: center at 0, immediate neighbors peek behind at ±0.64 card widths
  const xOffsetRatio = delta * 0.64 * rtlSign;
  const arcZPx = -Math.pow(absDelta, 1.35) * 105;
  const scale = Math.max(0.76, 1 - smoothWing * 0.16 - Math.max(0, absDelta - 1) * 0.06);
  const rotateYDeg = -clampRange(delta, -1.6, 1.6) * 16 * rtlSign;

  // Center card unwinds completely flat when velocity settles
  const dynamicBlend = clamp01(smoothWing * 0.72 + clamp01(velMag * 0.55));
  const bendPx = (delta >= 0 ? 1 : -1) * 32 * smoothWing + clampedVel * 14 * rtlSign;
  const twistRad =
    ((delta * 0.24 + velSign * velMag * 0.14) * preset.twistBias * rtlSign) *
    dynamicBlend;
  const waveAmpPx = 15 * smoothWing + velMag * 11;

  // Fade beyond immediate flanking neighbors (keep 3-card curved silhouette airy & readable)
  const opacity = absDelta <= 1.3 ? 1 - Math.max(0, absDelta - 0.85) * 1.45 : clamp01(1.65 - absDelta);
  // Keep readable DOM copy crisp near center and cross-fade smoothly across transition midpoints (never 0 on both cards at |delta|=0.5)
  const domOpacity = clamp01(1 - Math.max(0, absDelta - 0.36) / 0.22);
  const dimOpacity = clampRange(absDelta * 0.24, 0, 0.48);
  const zRank = Math.round((safeTotal - absDelta) * 100);

  return {
    delta,
    xOffsetRatio,
    arcZPx,
    scale,
    rotateYDeg,
    bendPx: absDelta < 0.002 && velMag < 0.005 ? 0 : bendPx,
    twistRad: absDelta < 0.002 && velMag < 0.005 ? 0 : twistRad,
    waveAmpPx: absDelta < 0.002 && velMag < 0.005 ? 0 : waveAmpPx,
    waveFreq: preset.waveFreq,
    opacity: clamp01(opacity),
    domOpacity,
    dimOpacity,
    focusStrength,
    zRank,
  };
}
