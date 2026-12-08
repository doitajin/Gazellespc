"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import {
  CanvasTexture,
  Color,
  LinearFilter,
  MathUtils,
  Mesh,
  NormalBlending,
  NoToneMapping,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Uniform,
  Vector2,
  WebGLRenderer,
} from "three";
import { useTheme } from "@/components/theme-provider";
import { detectSoftwareWebGL, scheduleAfterDraw } from "./hero-shader-presets";
import {
  deriveClientInitials,
  getPresetForTestimonialIndex,
  type TestimonialCardMetrics,
  type TestimonialPreset,
} from "@/lib/testimonials-carousel-math";

export interface TestimonialCanvasItem {
  id: string | number;
  name: string;
  role?: string;
  company?: string;
  highlight?: string;
  index: number;
}

export interface TestimonialsLiveFrame {
  virtualOffset: number;
  velocity: number;
  metrics: TestimonialCardMetrics[];
}

interface TestimonialsCarouselCanvasProps {
  items: TestimonialCanvasItem[];
  slotRef: MutableRefObject<HTMLDivElement | null>;
  liveFrameRef: MutableRefObject<TestimonialsLiveFrame>;
  isRtl: boolean;
  onWebglStatusChange?: (active: boolean) => void;
}

function createMonogramEmblemTexture(
  item: TestimonialCanvasItem,
  preset: TestimonialPreset,
  maxAnisotropy: number,
): CanvasTexture {
  const width = 512;
  const height = 640;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Deep studio obsidian-indigo base tailored to pair crisp in both light & dark themes
    const bgGrad = ctx.createRadialGradient(
      width * 0.48,
      height * 0.44,
      28,
      width * 0.5,
      height * 0.5,
      height * 0.72,
    );
    bgGrad.addColorStop(0, `${preset.accentHex}38`);
    bgGrad.addColorStop(0.55, "#0b1730");
    bgGrad.addColorStop(1, "#060b19");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.47;

    // Fine orbital rings and horological tick marks
    ctx.save();
    ctx.translate(cx, cy);

    const outerRadius = 172;
    ctx.strokeStyle = "rgba(148, 189, 232, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, outerRadius, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 48; i += 1) {
      const angle = (i / 48) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const r1 = outerRadius - (isMajor ? 14 : 7);
      const r2 = outerRadius - 1;
      ctx.strokeStyle = isMajor
        ? `${preset.secondaryHex}aa`
        : "rgba(148, 189, 232, 0.24)";
      ctx.lineWidth = isMajor ? 2.2 : 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * r1, Math.sin(angle) * r1);
      ctx.lineTo(Math.cos(angle) * r2, Math.sin(angle) * r2);
      ctx.stroke();
    }

    // Inner medallion halo
    const crestGrad = ctx.createRadialGradient(-24, -28, 12, 0, 0, 120);
    crestGrad.addColorStop(0, `${preset.secondaryHex}52`);
    crestGrad.addColorStop(0.65, `${preset.accentHex}2a`);
    crestGrad.addColorStop(1, "rgba(10, 20, 42, 0.9)");
    ctx.fillStyle = crestGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `${preset.accentHex}99`;
    ctx.lineWidth = 2;
    ctx.stroke();

    // High-contrast client initials
    const initials = deriveClientInitials(item.name);
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font =
      '600 96px "Plus Jakarta Sans", "IBM Plex Sans Arabic", system-ui, -apple-system, sans-serif';
    ctx.fillText(initials, 0, 4);

    // Subtle verified index numeral below emblem
    ctx.fillStyle = "rgba(186, 214, 245, 0.72)";
    ctx.font = '500 22px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(String(item.index + 1).padStart(2, "0"), 0, 150);

    ctx.restore();
  }

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));
  tex.needsUpdate = true;
  return tex;
}

const TESTIMONIAL_CARD_VERTEX = /* glsl */ `
uniform vec2 uCardSize;
uniform float uPerspScale;
uniform float uBendPx;
uniform float uTwistRad;
uniform float uWaveAmpPx;
uniform float uWaveFreq;
uniform float uRotateYRad;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying float vWaveCrest;

vec3 deformCard(vec2 unitPos) {
  float px = unitPos.x * uCardSize.x;
  float py = unitPos.y * uCardSize.y;
  float normX = unitPos.x * 2.0;
  float normY = unitPos.y * 2.0;

  // 1. Parabolic 3D liquid bow along card X and Y axes
  float archZ = uBendPx * (1.0 - 0.52 * normX * normX - 0.34 * normY * normY);

  // 2. Traveling fluid wave triggered by drag / transition velocity
  float phase = (normX * uWaveFreq + normY * (uWaveFreq * 0.65)) - uTime * 3.6;
  float wave = sin(phase) * uWaveAmpPx * (0.55 + 0.45 * (1.0 - abs(normY) * 0.35));
  float rawZ = archZ + wave;

  // 3. Progressive helical liquid twist around center span (settles to 0 at rest)
  float twistTheta = uTwistRad * normX + uTwistRad * 0.25 * normY;
  float sT = sin(twistTheta);
  float cT = cos(twistTheta);

  float twistedY = py * cT - rawZ * sT;
  float twistedZ = py * sT + rawZ * cT;

  // 4. Carousel arc yaw around Y axis
  float sY = sin(uRotateYRad);
  float cY = cos(uRotateYRad);
  float finalX = px * cY + twistedZ * sY;
  float finalZ = -px * sY + twistedZ * cY;

  return vec3(
    finalX / max(uCardSize.x, 1.0),
    twistedY / max(uCardSize.y, 1.0),
    finalZ * uPerspScale
  );
}

void main() {
  vUv = uv;
  vec2 unit = position.xy;
  vec3 deformed = deformCard(unit);

  float eps = 0.02;
  vec3 dX = deformCard(unit + vec2(eps, 0.0)) - deformed;
  vec3 dY = deformCard(unit + vec2(0.0, eps)) - deformed;
  vec3 worldDX = vec3(dX.x * uCardSize.x * uPerspScale, dX.y * uCardSize.y * uPerspScale, dX.z);
  vec3 worldDY = vec3(dY.x * uCardSize.x * uPerspScale, dY.y * uCardSize.y * uPerspScale, dY.z);
  vNormalWorld = normalize(cross(worldDX, worldDY));

  float normX = unit.x * 2.0;
  float normY = unit.y * 2.0;
  vWaveCrest = sin((normX * uWaveFreq + normY * (uWaveFreq * 0.65)) - uTime * 3.6);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(deformed, 1.0);
}
`;

const TESTIMONIAL_CARD_FRAGMENT = /* glsl */ `
precision highp float;

uniform vec2 uCardSize;
uniform float uRadius;
uniform float uThemeMix;
uniform float uDim;
uniform float uOpacity;
uniform float uFocus;
uniform float uIsRowLayout;
uniform float uMediaRatio;
uniform float uIsRtl;
uniform float uWaveAmpPx;
uniform float uTime;
uniform vec3 uAccentColor;
uniform vec3 uSecondaryColor;
uniform sampler2D uEmblemMap;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying float vWaveCrest;

vec2 computeCoverUv(vec2 localUv, float boxAspect, float texAspect) {
  vec2 uv = localUv;
  if (boxAspect > texAspect) {
    float scaleY = texAspect / max(boxAspect, 0.01);
    uv.y = (uv.y - 0.5) * scaleY + 0.5;
  } else {
    float scaleX = boxAspect / max(texAspect, 0.01);
    uv.x = (uv.x - 0.5) * scaleX + 0.5;
  }
  return clamp(uv, 0.002, 0.998);
}

void main() {
  if (uOpacity <= 0.01) discard;

  vec2 halfSize = uCardSize * 0.5;
  vec2 p = (vUv - 0.5) * uCardSize;
  vec2 q = abs(p) - halfSize + uRadius;
  float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uRadius;

  if (dist > 1.0) discard;
  float aaAlpha = (1.0 - smoothstep(-0.9, 0.9, dist)) * uOpacity;

  bool inEmblem = false;
  vec2 emblemUv = vec2(0.0);
  float emblemW = uCardSize.x;
  float emblemH = uCardSize.y;

  if (uIsRowLayout > 0.5) {
    emblemW = uCardSize.x * uMediaRatio;
    if (uIsRtl < 0.5) {
      if (vUv.x < uMediaRatio) {
        inEmblem = true;
        emblemUv = vec2(vUv.x / max(uMediaRatio, 0.01), vUv.y);
      }
    } else {
      if (vUv.x > 1.0 - uMediaRatio) {
        inEmblem = true;
        emblemUv = vec2((vUv.x - (1.0 - uMediaRatio)) / max(uMediaRatio, 0.01), vUv.y);
      }
    }
  } else {
    emblemH = uCardSize.y * uMediaRatio;
    if (vUv.y > 1.0 - uMediaRatio) {
      inEmblem = true;
      emblemUv = vec2(vUv.x, (vUv.y - (1.0 - uMediaRatio)) / max(uMediaRatio, 0.01));
    }
  }

  // Card base surfaces in linear RGB (renderer.outputColorSpace = SRGBColorSpace converts linear -> sRGB)
  vec3 lightCard = vec3(1.0, 1.0, 1.0);
  vec3 darkCard = vec3(0.0033, 0.0056, 0.0170);
  vec3 surfaceColor = mix(lightCard, darkCard, uThemeMix);

  if (inEmblem) {
    float boxAspect = max(emblemW, 1.0) / max(emblemH, 1.0);
    vec2 sampleUv;
    float texMask = 1.0;

    if (uIsRowLayout > 0.5) {
      sampleUv = computeCoverUv(emblemUv, boxAspect, 0.8);
    } else {
      // Mobile stacked top banner: preserve 1:1 circular emblem aspect and frame the full crest + numeral uncropped
      float scaleY = 0.68;
      float scaleX = scaleY * (boxAspect / 0.8);
      sampleUv = vec2(
        (emblemUv.x - 0.5) * scaleX + 0.5,
        (emblemUv.y - 0.5) * scaleY + 0.53
      );
      float xEdge = smoothstep(0.0, 0.14, sampleUv.x) * (1.0 - smoothstep(0.86, 1.0, sampleUv.x));
      float yEdge = smoothstep(0.0, 0.08, sampleUv.y) * (1.0 - smoothstep(0.92, 1.0, sampleUv.y));
      texMask = xEdge * yEdge;
      sampleUv = clamp(sampleUv, 0.002, 0.998);
    }

    vec3 edgeStudio = vec3(0.0018, 0.0033, 0.0098);
    vec3 sampledEmblem = texture2D(uEmblemMap, sampleUv).rgb;
    vec3 emblemTex = mix(edgeStudio, sampledEmblem, texMask);

    // Gentle living fluid shimmer ring strictly inside the monogram panel (aspect-corrected circle)
    vec2 centered = vec2((sampleUv.x - 0.5) * 0.8, sampleUv.y - 0.53);
    float rad = length(centered);
    float theta = atan(centered.y, centered.x);
    float organicRing = sin(theta * 3.0 + uTime * 1.4) * 0.018 + sin(theta * 5.0 - uTime * 1.9) * 0.010;
    float fluidHalo = exp(-pow((rad - (0.275 + organicRing)) * 16.0, 2.0));
    vec3 haloTint = mix(uAccentColor, uSecondaryColor, 0.5 + 0.5 * sin(theta + uTime * 0.9));

    surfaceColor = emblemTex + haloTint * fluidHalo * texMask * (0.28 + 0.16 * uFocus);
  }

  // Subtle liquid sheen across warped card surface during drag & arc transitions
  vec3 N = normalize(vNormalWorld);
  float bendSheen = clamp(1.0 - N.z, 0.0, 1.0);
  float dynamicFactor = clamp(uWaveAmpPx / 15.0, 0.0, 1.0);
  vec3 liquidTint = mix(uAccentColor, uSecondaryColor, 0.5 + 0.5 * vWaveCrest);
  surfaceColor = mix(surfaceColor, liquidTint, (bendSheen * 0.34 + max(vWaveCrest, 0.0) * 0.07) * dynamicFactor);

  // Crisp single hairline border tuned to theme & center focus (linear RGB)
  float borderMask = 1.0 - smoothstep(0.0, 1.4, abs(dist + 0.5));
  vec3 lightBorder = vec3(0.49, 0.60, 0.74);
  vec3 darkBorder = vec3(0.027, 0.040, 0.084);
  vec3 baseBorder = mix(lightBorder, darkBorder, uThemeMix);
  vec3 borderCol = mix(baseBorder, uAccentColor, uFocus * 0.65);
  surfaceColor = mix(surfaceColor, borderCol, borderMask * 0.85);

  // Depth shading on flanking arc wings
  surfaceColor = mix(surfaceColor, vec3(0.0), clamp(uDim, 0.0, 0.5));

  gl_FragColor = vec4(surfaceColor, aaAlpha);
}
`;

export default function TestimonialsCarouselCanvas({
  items,
  slotRef,
  liveFrameRef,
  isRtl,
  onWebglStatusChange,
}: TestimonialsCarouselCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;
  const isRtlRef = useRef(isRtl);
  isRtlRef.current = isRtl;
  const statusCallbackRef = useRef(onWebglStatusChange);
  statusCallbackRef.current = onWebglStatusChange;

  const [inViewport, setInViewport] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    setPrefersReducedMotion(Boolean(mq?.matches));
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq?.addEventListener?.("change", onChange);
    return () => mq?.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || typeof IntersectionObserver === "undefined") {
      setInViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInViewport(entry.isIntersecting);
      },
      { rootMargin: "220px 0px", threshold: [0, 0.05] },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const active =
      inViewport &&
      !webglUnsupported &&
      !contextLost &&
      !prefersReducedMotion &&
      items.length > 0;

    if (!active) {
      statusCallbackRef.current?.(false);
      return;
    }

    const host = hostRef.current;
    if (!host) return;

    let renderer: WebGLRenderer | null = null;
    let isDisposed = false;
    let frameId = 0;
    let timerId = 0;
    let resizeObserver: ResizeObserver | null = null;
    let lastTime = performance.now();

    const registerTimer = (id: number) => {
      timerId = id;
    };

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      const canvas = document.createElement("canvas");
      canvas.setAttribute("aria-hidden", "true");
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      canvas.style.display = "block";
      host.replaceChildren(canvas);

      renderer = new WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? "low-power" : "high-performance",
        preserveDrawingBuffer: false,
      });

      const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = NoToneMapping;
      renderer.setClearColor(0x000000, 0);

      const fovDeg = 42;
      const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);
      const scene = new Scene();
      const camera = new PerspectiveCamera(fovDeg, 1, 20, 4000);

      const geom = new PlaneGeometry(
        1,
        1,
        isSoftwareGl ? 22 : 36,
        isSoftwareGl ? 14 : 22,
      );
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const textures: CanvasTexture[] = [];

      const meshes = items.map((item, idx) => {
        const preset = getPresetForTestimonialIndex(idx);
        const tex = createMonogramEmblemTexture(item, preset, maxAniso);
        textures.push(tex);

        const material = new ShaderMaterial({
          uniforms: {
            uCardSize: new Uniform(new Vector2(680, 340)),
            uPerspScale: new Uniform(1),
            uBendPx: new Uniform(0),
            uTwistRad: new Uniform(0),
            uWaveAmpPx: new Uniform(0),
            uWaveFreq: new Uniform(preset.waveFreq),
            uRotateYRad: new Uniform(0),
            uTime: new Uniform(0),
            uRadius: new Uniform(24),
            uThemeMix: new Uniform(themeRef.current === "dark" ? 1 : 0),
            uDim: new Uniform(0),
            uOpacity: new Uniform(1),
            uFocus: new Uniform(idx === 0 ? 1 : 0),
            uIsRowLayout: new Uniform(1),
            uMediaRatio: new Uniform(0.35),
            uIsRtl: new Uniform(isRtlRef.current ? 1 : 0),
            uAccentColor: new Uniform(new Color(preset.accentHex)),
            uSecondaryColor: new Uniform(new Color(preset.secondaryHex)),
            uEmblemMap: new Uniform(tex),
          },
          vertexShader: TESTIMONIAL_CARD_VERTEX,
          fragmentShader: TESTIMONIAL_CARD_FRAGMENT,
          transparent: true,
          depthTest: true,
          depthWrite: false,
          blending: NormalBlending,
        });

        const mesh = new Mesh(geom, material);
        mesh.frustumCulled = false;
        scene.add(mesh);

        return { mesh, material };
      });

      statusCallbackRef.current?.(true);

      let canvasW = Math.max(host.clientWidth, 16);
      let canvasH = Math.max(host.clientHeight, 16);
      let cameraZ = (canvasH * 0.5) / tanHalfFov;

      const updateSize = () => {
        if (!host || !renderer || isDisposed) return;
        canvasW = Math.max(host.clientWidth, 16);
        canvasH = Math.max(host.clientHeight, 16);
        cameraZ = (canvasH * 0.5) / tanHalfFov;
        renderer.setSize(canvasW, canvasH, false);
        camera.aspect = canvasW / canvasH;
        camera.position.set(0, 0, cameraZ);
        camera.updateProjectionMatrix();
      };

      updateSize();
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(host);

      let simTime = 0;

      const renderFrame = (dt: number) => {
        if (!renderer || isDisposed) return;
        simTime += dt;

        const canvasRect = canvas.getBoundingClientRect();
        const slotEl = slotRef.current;
        if (!slotEl || canvasRect.width <= 0 || canvasRect.height <= 0) return;

        const slotRect = slotEl.getBoundingClientRect();
        const baseW = Math.max(slotRect.width, 200);
        const baseH = Math.max(slotRect.height, 200);

        const slotCenterX =
          slotRect.left + slotRect.width * 0.5 - canvasRect.left - canvasRect.width * 0.5;
        const slotCenterY =
          -(slotRect.top + slotRect.height * 0.5 - canvasRect.top) + canvasRect.height * 0.5;

        const frame = liveFrameRef.current;
        const targetThemeMix = themeRef.current === "dark" ? 1 : 0;
        const rtlFlag = isRtlRef.current ? 1 : 0;
        const isRowLayout = window.innerWidth >= 640 ? 1 : 0;

        for (let i = 0; i < meshes.length; i += 1) {
          const { mesh, material } = meshes[i];
          const m = frame.metrics[i];
          if (!m || m.opacity <= 0.01) {
            mesh.visible = false;
            continue;
          }

          mesh.visible = true;
          const cardW = baseW * m.scale;
          const cardH = baseH * m.scale;
          const arcZ = m.arcZPx;
          const perspScale = Math.max(0.25, (cameraZ - arcZ) / cameraZ);

          const xShift = m.xOffsetRatio * baseW;
          mesh.position.set(
            (slotCenterX + xShift) * perspScale,
            slotCenterY * perspScale,
            arcZ,
          );
          mesh.scale.set(cardW * perspScale, cardH * perspScale, 1);
          mesh.renderOrder = m.zRank;

          const u = material.uniforms;
          const mobBendScale = isRowLayout > 0.5 ? 1 : 0.62;
          const mobTwistScale = isRowLayout > 0.5 ? 1 : 0.42;
          (u.uCardSize.value as Vector2).set(cardW, cardH);
          u.uPerspScale.value = perspScale;
          u.uTime.value = simTime;
          u.uThemeMix.value = isSoftwareGl
            ? targetThemeMix
            : MathUtils.damp(u.uThemeMix.value as number, targetThemeMix, 18.0, dt);
          u.uIsRowLayout.value = isRowLayout;
          u.uMediaRatio.value = isRowLayout > 0.5 ? 0.35 : 136 / Math.max(cardH, 136);
          u.uIsRtl.value = rtlFlag;

          // Read spring-damped metrics directly so DOM reading layer & WebGL card remain phase-locked
          u.uBendPx.value = m.bendPx * mobBendScale;
          u.uTwistRad.value = m.twistRad * mobTwistScale;
          u.uWaveAmpPx.value = m.waveAmpPx * mobBendScale;
          u.uWaveFreq.value = m.waveFreq;
          u.uRotateYRad.value = (m.rotateYDeg * Math.PI) / 180;
          u.uDim.value = m.dimOpacity;
          u.uOpacity.value = m.opacity;
          u.uFocus.value = m.focusStrength;
        }

        renderer.render(scene, camera);
      };

      const cancelScheduled = () => {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        if (timerId) {
          clearTimeout(timerId);
          timerId = 0;
        }
      };

      let isTabHidden = typeof document !== "undefined" ? document.hidden : false;
      const canAnimate = () => !isDisposed && !isTabHidden && !contextLost;

      const tick = (now = performance.now()) => {
        if (!canAnimate()) {
          frameId = 0;
          return;
        }
        const rawDt = (now - lastTime) * 0.001;
        lastTime = now;
        const dt = Math.min(Math.max(rawDt, 1e-4), 0.14);
        renderFrame(dt);

        if (isSoftwareGl && renderer) {
          scheduleAfterDraw(
            renderer,
            () => {
              if (canAnimate()) tick(performance.now());
            },
            registerTimer,
            () => isDisposed,
          );
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const onVisibility = () => {
        isTabHidden = document.hidden;
        cancelScheduled();
        if (canAnimate()) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };
      const onContextLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
        cancelScheduled();
      };
      const onContextRestored = () => {
        setContextLost(false);
      };

      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);
      document.addEventListener("visibilitychange", onVisibility);

      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);

      return () => {
        isDisposed = true;
        cancelScheduled();
        resizeObserver?.disconnect();
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
        document.removeEventListener("visibilitychange", onVisibility);

        for (const item of meshes) {
          scene.remove(item.mesh);
          item.material.dispose();
        }
        for (const tex of textures) {
          tex.dispose();
        }
        geom.dispose();

        if (renderer) {
          const gl = renderer.getContext();
          renderer.dispose();
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
        }
        host.replaceChildren();
        statusCallbackRef.current?.(false);
      };
    } catch {
      setWebglUnsupported(true);
      return undefined;
    }
  }, [inViewport, webglUnsupported, contextLost, prefersReducedMotion, items, liveFrameRef, slotRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 sm:-inset-x-12 -inset-y-8 z-0 overflow-clip"
    >
      <div
        ref={hostRef}
        className="h-full w-full"
        style={{
          opacity:
            inViewport && !webglUnsupported && !contextLost && !prefersReducedMotion
              ? 1
              : 0,
        }}
      />
    </div>
  );
}
