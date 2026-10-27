import {
  BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  ShaderMaterial,
  DoubleSide,
  Vector2,
  Vector3,
  Vector4,
} from "three";

/**
 * A field of thin, slowly undulating hairlines.
 *
 * One instanced quad per line, displaced per-vertex by three layered sines —
 * no noise texture lookup, no post-processing, no lighting.
 *
 * Line coverage is computed **per fragment** from `gl_FragCoord` rather than
 * interpolated across the quad. Each quad is deliberately taller than the line
 * it draws, and the fragment shader measures the distance from the pixel centre
 * to the line's centreline in device pixels. Interpolating a thin-quad varying
 * gives unreliable coverage at sub-pixel widths — a 1px line whose AA plateau
 * falls between pixel centres integrates to almost nothing and disappears.
 *
 * The same primitive serves both sections: `orientation: "horizontal"` for the
 * statement band, `"vertical"` for the process spine.
 */

export type HairlineFieldOptions = {
  /** Number of lines. 56 is the statement band; 40 is the process spine. */
  count: number;
  orientation: "horizontal" | "vertical";
  /** Line thickness in CSS pixels. */
  thickness?: number;
  /** Alpha ceiling. Keep low — this is texture, not decoration. */
  maxAlpha?: number;
  /** Mask the field out from under a text block (statement band only). */
  fadeUnderText?: boolean;
};

export type HairlineField = {
  object: Mesh;
  setSize(width: number, height: number, dpr: number): void;
  setScroll(progress: number): void;
  setAccent(rgb: readonly [number, number, number]): void;
  /** Centre + half-extents in clip units (-1..1). */
  setTextRect(cx: number, cy: number, halfWidth: number, halfHeight: number): void;
  setDirection(dir: 1 | -1): void;
  update(time: number): void;
  dispose(): void;
};

const VERTEX = /* glsl */ `
precision highp float;

attribute float aLine;

uniform float uTime;
uniform vec2  uRes;
uniform float uThickness;
uniform float uScroll;
uniform float uDir;
uniform float uOrientation;

varying float vCenterClip;

void main() {
  float id = aLine;

  // Deterministic pseudo-random lane per line.
  float basePos = (fract(id * 7.31) - 0.5) * 0.86;

  // Position along the line, in CSS px, so wave frequency is resolution-independent.
  // The along-axis is horizontal for a horizontal field, vertical for a spine.
  float along = position.x * mix(uRes.x, uRes.y, uOrientation);
  float t = uTime * 0.05;

  float w = 0.016 * sin(along * 0.0016 + t + id * 6.2831)
          + 0.008 * sin(along * 0.0041 - t * 1.7 + id * 10.68)
          + 0.003 * sin(along * 0.0102 + t * 2.9 + id * 2.51);

  // Parallax spread, driven by scroll progress read in the frame callback.
  w += uScroll * 0.06 * (id - 0.5);

  float across = basePos + w * uDir;

  // Quad is 4x thicker than the drawn line so the fragment can resolve coverage.
  float denom = mix(uRes.y, uRes.x, uOrientation);
  float quadHalf = (uThickness * 2.0) / denom;

  float lx = position.x * 2.0;
  float ly = across * 2.0 + position.y * quadHalf * 2.0;

  vec2 clip = mix(vec2(lx, ly), vec2(ly, lx), uOrientation);
  gl_Position = vec4(clip, 0.0, 1.0);

  vCenterClip = across * 2.0;
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;

uniform vec3  uColor;
uniform float uMaxAlpha;
uniform vec2  uResDev;
uniform float uDpr;
uniform float uThickness;
uniform float uOrientation;
uniform vec4  uTextRect;
uniform float uFadeText;

varying float vCenterClip;

void main() {
  // Distance from this pixel centre to the line centreline, in device pixels.
  float centerPx = mix(
    (vCenterClip * 0.5 + 0.5) * uResDev.y,
    (vCenterClip * 0.5 + 0.5) * uResDev.x,
    uOrientation
  );
  float fragPx = mix(gl_FragCoord.y, gl_FragCoord.x, uOrientation);
  float halfPx = uThickness * 0.5 * uDpr;
  float coverage = 1.0 - smoothstep(halfPx - 0.5, halfPx + 0.5, abs(fragPx - centerPx));

  // Fade the field out from under the heading so the type keeps its contrast.
  vec2 p = (gl_FragCoord.xy / uResDev) * 2.0 - 1.0;
  vec2 d = max(abs(p - uTextRect.xy) - uTextRect.zw, 0.0);
  float mask = mix(1.0, smoothstep(0.0, 0.14, length(d)), uFadeText);

  float alpha = uMaxAlpha * coverage * mask;
  if (alpha < 0.002) discard;
  gl_FragColor = vec4(uColor, alpha);
}
`;

export function createHairlineField(options: HairlineFieldOptions): HairlineField {
  const {
    count,
    orientation,
    thickness = 1.5,
    maxAlpha = 0.22,
    fadeUnderText = false,
  } = options;

  const geometry = new InstancedBufferGeometry();

  // Unit quad, positions in -0.5..0.5.
  const positions = new Float32Array([
    -0.5, -0.5, 0,
    0.5, -0.5, 0,
    -0.5, 0.5, 0,
    0.5, 0.5, 0,
  ]);
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setIndex(new BufferAttribute(new Uint16Array([0, 1, 2, 2, 1, 3]), 1));

  const ids = new Float32Array(count);
  for (let i = 0; i < count; i += 1) ids[i] = i / count;
  geometry.setAttribute("aLine", new InstancedBufferAttribute(ids, 1));
  geometry.instanceCount = count;

  const uniforms = {
    uTime: { value: 0 },
    uRes: { value: new Vector2(1, 1) },
    uResDev: { value: new Vector2(1, 1) },
    uDpr: { value: 1 },
    uThickness: { value: thickness },
    uScroll: { value: 0 },
    uDir: { value: 1 },
    uOrientation: { value: orientation === "vertical" ? 1 : 0 },
    uTextRect: { value: new Vector4(0, 0, 0, 0) },
    uFadeText: { value: fadeUnderText ? 1 : 0 },
    uColor: { value: new Vector3(0, 0.6, 1) },
    uMaxAlpha: { value: maxAlpha },
  };

  const material = new ShaderMaterial({
    uniforms,
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    // The vertex shader writes clip space directly, so triangle winding is not
    // guaranteed once the axis swap is applied for the vertical orientation.
    side: DoubleSide,
  });

  const object = new Mesh(geometry, material);
  // The shader writes clip-space directly; there is no bounding volume to test.
  object.frustumCulled = false;

  return {
    object,
    setSize(width, height, dpr) {
      uniforms.uRes.value.set(width, height);
      uniforms.uResDev.value.set(width * dpr, height * dpr);
      uniforms.uDpr.value = dpr;
    },
    setScroll(progress) {
      uniforms.uScroll.value = progress;
    },
    setAccent(rgb) {
      uniforms.uColor.value.set(rgb[0], rgb[1], rgb[2]);
    },
    setTextRect(cx, cy, halfWidth, halfHeight) {
      uniforms.uTextRect.value.set(cx, cy, halfWidth, halfHeight);
    },
    setDirection(dir) {
      uniforms.uDir.value = dir;
    },
    update(time) {
      uniforms.uTime.value = time;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}

/**
 * Reads `--accent` (a bare HSL channel triple, e.g. `203 100% 50%`) and returns
 * sRGB components in 0..1. Deliberately bypasses `THREE.Color`, whose colour
 * management would convert these to linear space — a raw `ShaderMaterial` writes
 * straight to the framebuffer, so the values must already be sRGB.
 */
export function readAccentRgb(): [number, number, number] {
  const fallback: [number, number, number] = [0.0, 0.6, 1.0];
  if (typeof window === "undefined") return fallback;

  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();
  if (!raw) return fallback;

  const parts = raw
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map((value) => Number.parseFloat(value));

  if (parts.length < 3 || parts.some((value) => !Number.isFinite(value))) {
    return fallback;
  }

  return hslToRgb(parts[0] / 360, parts[1] / 100, parts[2] / 100);
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  if (s === 0) return [l, l, l];

  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;

  const channel = (input: number) => {
    let t = input;
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  };

  return [channel(h + 1 / 3), channel(h), channel(h - 1 / 3)];
}
