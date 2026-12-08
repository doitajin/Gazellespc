"use client";

import { useEffect, useRef, useState, type MutableRefObject } from "react";
import {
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
  Texture,
  TextureLoader,
  Uniform,
  Vector2,
  WebGLRenderer,
} from "three";
import { useTheme } from "@/components/theme-provider";
import { detectSoftwareWebGL, scheduleAfterDraw } from "./hero-shader-presets";
import {
  getPresetForSlug,
  hexToNormalizedRgb,
  type CardMorphMetrics,
} from "@/lib/services-morph-math";

export interface CardStackCanvasItem {
  slug: string;
  src: string;
}

export interface CardStackLiveFrame {
  morphFloat: number;
  scrollVelocity: number;
  metrics: CardMorphMetrics[];
}

interface ServicesCardStackCanvasProps {
  cards: CardStackCanvasItem[];
  slotRefs: MutableRefObject<Array<HTMLDivElement | null>>;
  liveFrameRef: MutableRefObject<CardStackLiveFrame>;
  isRtl: boolean;
  onWebglStatusChange?: (active: boolean, loadedMask: boolean[]) => void;
}

function resolveCanvasSafeImageUrl(rawUrl: string): string {
  if (!rawUrl) return rawUrl;
  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return `/_next/image?url=${encodeURIComponent(rawUrl)}&w=828&q=75`;
  }
  return rawUrl;
}

function createPlaceholderTexture(): Texture {
  const tex = new Texture();
  tex.colorSpace = SRGBColorSpace;
  tex.minFilter = LinearFilter;
  tex.magFilter = LinearFilter;
  return tex;
}

const CARD_SLAB_VERTEX = /* glsl */ `
uniform vec2 uCardSize;
uniform float uPerspScale;
uniform float uBendPx;
uniform float uTwistRad;
uniform float uWaveAmpPx;
uniform float uWaveFreq;
uniform float uTime;

varying vec2 vUv;
varying vec3 vNormalWorld;
varying float vWaveCrest;

vec3 deformCard(vec2 unitPos) {
  float px = unitPos.x * uCardSize.x;
  float py = unitPos.y * uCardSize.y;
  float normX = unitPos.x * 2.0;
  float normY = unitPos.y * 2.0;

  // 1. Parabolic 3D curved liquid arch across X & Y
  float archZ = uBendPx * (1.0 - 0.55 * normX * normX - 0.35 * normY * normY);

  // 2. Traveling sinusoidal liquid wave across diagonal axes
  float phase = (normX * uWaveFreq + normY * (uWaveFreq * 0.65)) - uTime * 3.4;
  float wave = sin(phase) * uWaveAmpPx * (0.5 + 0.5 * (1.0 - abs(normX) * 0.3));

  float rawZ = archZ + wave;

  // 3. Progressive helical twist along the card span (unwinds to 0 at focus)
  float twistTheta = uTwistRad * normY + uTwistRad * 0.25 * normX;
  float sT = sin(twistTheta);
  float cT = cos(twistTheta);

  float twistedX = px * cT - rawZ * sT;
  float twistedZ = px * sT + rawZ * cT;

  // Subtle cross-axis pitch flex proportional to twist
  float flexTheta = uTwistRad * 0.28 * normX;
  float sF = sin(flexTheta);
  float cF = cos(flexTheta);
  float finalY = py * cF - twistedZ * sF;
  float finalZ = py * sF + twistedZ * cF;

  return vec3(
    twistedX / max(uCardSize.x, 1.0),
    finalY / max(uCardSize.y, 1.0),
    finalZ * uPerspScale
  );
}

void main() {
  vUv = uv;
  vec2 unit = position.xy;
  vec3 deformed = deformCard(unit);

  // Finite-difference normal in world scale for crisp curved specular highlights
  float eps = 0.02;
  vec3 dX = deformCard(unit + vec2(eps, 0.0)) - deformed;
  vec3 dY = deformCard(unit + vec2(0.0, eps)) - deformed;
  vec3 worldDeltaX = vec3(dX.x * uCardSize.x * uPerspScale, dX.y * uCardSize.y * uPerspScale, dX.z);
  vec3 worldDeltaY = vec3(dY.x * uCardSize.x * uPerspScale, dY.y * uCardSize.y * uPerspScale, dY.z);
  vNormalWorld = normalize(cross(worldDeltaX, worldDeltaY));

  float normX = unit.x * 2.0;
  float normY = unit.y * 2.0;
  float phase = (normX * uWaveFreq + normY * (uWaveFreq * 0.65)) - uTime * 3.4;
  vWaveCrest = sin(phase);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(deformed, 1.0);
}
`;

const CARD_SLAB_FRAGMENT = /* glsl */ `
precision highp float;

uniform vec2 uCardSize;
uniform float uRadius;
uniform float uThemeMix;
uniform float uDim;
uniform float uFocus;
uniform float uIsRowLayout;
uniform float uMediaRatio;
uniform float uIsRtl;
uniform float uHasTexture;
uniform float uTexAspect;
uniform float uWaveAmpPx;
uniform vec3 uAccentColor;
uniform vec3 uSecondaryColor;
uniform sampler2D uMediaMap;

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
  // Exact CSS-pixel rounded rectangle SDF
  vec2 halfSize = uCardSize * 0.5;
  vec2 p = (vUv - 0.5) * uCardSize;
  vec2 q = abs(p) - halfSize + uRadius;
  float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uRadius;

  if (dist > 1.0) discard;
  float aaAlpha = 1.0 - smoothstep(-0.9, 0.9, dist);

  // Determine whether pixel falls in service media panel or card editorial surface
  bool inMedia = false;
  vec2 mediaLocalUv = vec2(0.0);
  float mediaWidth = uCardSize.x;
  float mediaHeight = uCardSize.y;

  if (uIsRowLayout > 0.5) {
    mediaWidth = uCardSize.x * uMediaRatio;
    if (uIsRtl < 0.5) {
      if (vUv.x < uMediaRatio) {
        inMedia = true;
        mediaLocalUv = vec2(vUv.x / max(uMediaRatio, 0.01), vUv.y);
      }
    } else {
      if (vUv.x > 1.0 - uMediaRatio) {
        inMedia = true;
        mediaLocalUv = vec2((vUv.x - (1.0 - uMediaRatio)) / max(uMediaRatio, 0.01), vUv.y);
      }
    }
  } else {
    mediaHeight = uCardSize.y * uMediaRatio;
    if (vUv.y > 1.0 - uMediaRatio) {
      inMedia = true;
      mediaLocalUv = vec2(vUv.x, (vUv.y - (1.0 - uMediaRatio)) / max(uMediaRatio, 0.01));
    }
  }

  vec3 lightCard = vec3(1.0, 1.0, 1.0);
  vec3 darkCard = vec3(0.043, 0.067, 0.137);
  vec3 cardBg = mix(lightCard, darkCard, uThemeMix);

  vec3 surfaceColor = cardBg;

  if (inMedia) {
    if (uHasTexture > 0.5) {
      float boxAspect = max(mediaWidth, 1.0) / max(mediaHeight, 1.0);
      vec2 sampleUv = computeCoverUv(mediaLocalUv, boxAspect, uTexAspect);
      vec3 texCol = texture2D(uMediaMap, sampleUv).rgb;
      // Subtle top/edge contrast vignette for icon & tag badge readability
      float topShade = smoothstep(0.62, 1.0, mediaLocalUv.y) * 0.42;
      float bottomShade = smoothstep(0.35, 0.0, mediaLocalUv.y) * 0.35;
      surfaceColor = texCol * (1.0 - max(topShade, bottomShade));
    } else {
      surfaceColor = mix(vec3(0.86, 0.90, 0.96), vec3(0.08, 0.12, 0.21), uThemeMix);
    }
  }

  // Subtle curved liquid glass sheen across waves while scrolling/bending
  vec3 N = normalize(vNormalWorld);
  float bendSheen = clamp(1.0 - N.z, 0.0, 1.0);
  float dynamicFactor = clamp(uWaveAmpPx / 18.0, 0.0, 1.0);
  vec3 liquidSheen = mix(uAccentColor, uSecondaryColor, 0.5 + 0.5 * vWaveCrest);
  surfaceColor = mix(surfaceColor, liquidSheen, (bendSheen * 0.32 + max(vWaveCrest, 0.0) * 0.06) * dynamicFactor);

  // Crisp border ring + focus accent highlight
  float borderMask = 1.0 - smoothstep(0.0, 1.4, abs(dist + 0.5));
  vec3 lightBorder = vec3(0.69, 0.77, 0.86);
  vec3 darkBorder = vec3(0.18, 0.21, 0.30);
  vec3 baseBorder = mix(lightBorder, darkBorder, uThemeMix);
  vec3 borderCol = mix(baseBorder, uAccentColor, uFocus * 0.6);
  surfaceColor = mix(surfaceColor, borderCol, borderMask * 0.78);

  // Smooth depth dimming as cards tuck behind the active focal card
  surfaceColor = mix(surfaceColor, vec3(0.0), clamp(uDim, 0.0, 0.55));

  gl_FragColor = vec4(surfaceColor, aaAlpha);
}
`;

export default function ServicesCardStackCanvas({
  cards,
  slotRefs,
  liveFrameRef,
  isRtl,
  onWebglStatusChange,
}: ServicesCardStackCanvasProps) {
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
      { rootMargin: "260px 0px", threshold: [0, 0.05] },
    );
    observer.observe(host);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const active = inViewport && !webglUnsupported && !contextLost && !prefersReducedMotion;
    if (!active) {
      statusCallbackRef.current?.(false, cards.map(() => false));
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

      const fovDeg = 40;
      const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);
      const scene = new Scene();
      const camera = new PerspectiveCamera(fovDeg, 1, 20, 4500);

      const geom = new PlaneGeometry(
        1,
        1,
        isSoftwareGl ? 22 : 36,
        isSoftwareGl ? 14 : 22,
      );
      const textureLoader = new TextureLoader();
      const loadedMask = cards.map(() => false);
      const textures: Texture[] = [];

      const meshes: Array<{
        mesh: Mesh;
        material: ShaderMaterial;
        placeholderTex: Texture;
      }> = cards.map((card, index) => {
        const preset = getPresetForSlug(card.slug);
        const accentRgb = hexToNormalizedRgb(preset.accentHex);
        const secondaryRgb = hexToNormalizedRgb(preset.secondaryHex);
        const placeholderTex = createPlaceholderTexture();
        textures.push(placeholderTex);

        const material = new ShaderMaterial({
          uniforms: {
            uCardSize: new Uniform(new Vector2(500, 320)),
            uPerspScale: new Uniform(1),
            uBendPx: new Uniform(0),
            uTwistRad: new Uniform(0),
            uWaveAmpPx: new Uniform(0),
            uWaveFreq: new Uniform(preset.waveFreq),
            uTime: new Uniform(0),
            uRadius: new Uniform(26),
            uThemeMix: new Uniform(themeRef.current === "dark" ? 1 : 0),
            uDim: new Uniform(0),
            uFocus: new Uniform(index === 0 ? 1 : 0),
            uIsRowLayout: new Uniform(1),
            uMediaRatio: new Uniform(0.4),
            uIsRtl: new Uniform(isRtlRef.current ? 1 : 0),
            uHasTexture: new Uniform(0),
            uTexAspect: new Uniform(1.4),
            uAccentColor: new Uniform(new Color(...accentRgb)),
            uSecondaryColor: new Uniform(new Color(...secondaryRgb)),
            uMediaMap: new Uniform(placeholderTex),
          },
          vertexShader: CARD_SLAB_VERTEX,
          fragmentShader: CARD_SLAB_FRAGMENT,
          transparent: true,
          depthTest: true,
          depthWrite: true,
          blending: NormalBlending,
        });

        const mesh = new Mesh(geom, material);
        mesh.renderOrder = index + 1;
        mesh.frustumCulled = false;
        scene.add(mesh);

        const safeUrl = resolveCanvasSafeImageUrl(card.src);
        textureLoader.load(
          safeUrl,
          (loadedTex) => {
            if (isDisposed) {
              loadedTex.dispose();
              return;
            }
            loadedTex.colorSpace = SRGBColorSpace;
            loadedTex.minFilter = LinearFilter;
            loadedTex.magFilter = LinearFilter;
            const img = loadedTex.image as { width?: number; height?: number } | undefined;
            const texW = img?.width || 800;
            const texH = img?.height || 600;
            material.uniforms.uMediaMap.value = loadedTex;
            material.uniforms.uTexAspect.value = texW / Math.max(1, texH);
            material.uniforms.uHasTexture.value = 1;
            textures[index] = loadedTex;
            placeholderTex.dispose();
            loadedMask[index] = true;
            statusCallbackRef.current?.(true, [...loadedMask]);
          },
          undefined,
          () => {
            // Keep placeholder fallback if image fails
          },
        );

        return { mesh, material, placeholderTex };
      });

      statusCallbackRef.current?.(true, [...loadedMask]);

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
      const zLayerSpacing = 70;

      const renderFrame = (dt: number) => {
        if (!renderer || isDisposed) return;
        simTime += dt;
        const canvasRect = canvas.getBoundingClientRect();
        if (canvasRect.width <= 0 || canvasRect.height <= 0) return;

        const frame = liveFrameRef.current;
        const targetThemeMix = themeRef.current === "dark" ? 1 : 0;
        const rtlFlag = isRtlRef.current ? 1 : 0;
        const isRowLayout = window.innerWidth >= 640 ? 1 : 0;

        for (let i = 0; i < meshes.length; i += 1) {
          const { mesh, material } = meshes[i];
          const slotEl = slotRefs.current[i];
          if (!slotEl) {
            mesh.visible = false;
            continue;
          }

          const rect = slotEl.getBoundingClientRect();
          const metrics = frame.metrics[i];
          const scale = metrics ? metrics.scale : 1;
          const translateY = metrics ? metrics.translateY : 0;

          const cardW = rect.width * scale;
          const cardH = rect.height * scale;
          if (cardW <= 4 || cardH <= 4) {
            mesh.visible = false;
            continue;
          }

          // Top center anchored (origin-top) + translateY offset
          const centerX = rect.left + rect.width * 0.5 - canvasRect.left - canvasRect.width * 0.5;
          const cardTopInCanvas = rect.top + translateY - canvasRect.top;
          const centerY = -(cardTopInCanvas + cardH * 0.5) + canvasRect.height * 0.5;

          const offscreenMargin = 220;
          if (
            cardTopInCanvas > canvasRect.height + offscreenMargin ||
            cardTopInCanvas + cardH < -offscreenMargin
          ) {
            mesh.visible = false;
            continue;
          }

          mesh.visible = true;
          const zBase = (i - (meshes.length - 1) * 0.5) * zLayerSpacing;
          const perspScale = Math.max(0.2, (cameraZ - zBase) / cameraZ);

          mesh.position.set(centerX * perspScale, centerY * perspScale, zBase);
          mesh.scale.set(cardW * perspScale, cardH * perspScale, 1);

          const u = material.uniforms;
          (u.uCardSize.value as Vector2).set(cardW, cardH);
          u.uPerspScale.value = perspScale;
          u.uTime.value = simTime;
          u.uThemeMix.value = MathUtils.damp(u.uThemeMix.value as number, targetThemeMix, 7.0, dt);
          u.uIsRowLayout.value = isRowLayout;
          u.uMediaRatio.value = isRowLayout > 0.5 ? 0.4 : 144 / Math.max(cardH, 144);
          u.uIsRtl.value = rtlFlag;

          if (metrics) {
            u.uBendPx.value = MathUtils.damp(u.uBendPx.value as number, metrics.bendPx, 9.0, dt);
            u.uTwistRad.value = MathUtils.damp(u.uTwistRad.value as number, metrics.twistRad, 9.0, dt);
            u.uWaveAmpPx.value = MathUtils.damp(u.uWaveAmpPx.value as number, metrics.waveAmpPx, 8.5, dt);
            u.uWaveFreq.value = metrics.waveFreq;
            u.uRadius.value = metrics.borderRadiusPx;
            u.uDim.value = metrics.dimOpacity;
            u.uFocus.value = metrics.focusStrength;
          }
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

      // Force a crisp synced draw right after scroll pauses so WebGL never trails DOM position
      let scrollSettleTimer = 0;
      const onScrollCatchup = () => {
        if (!canAnimate()) return;
        if (scrollSettleTimer) clearTimeout(scrollSettleTimer);
        scrollSettleTimer = window.setTimeout(() => {
          scrollSettleTimer = 0;
          if (!canAnimate()) return;
          const now = performance.now();
          const dt = Math.min(Math.max((now - lastTime) * 0.001, 1e-4), 0.16);
          lastTime = now;
          renderFrame(dt);
        }, isSoftwareGl ? 36 : 16);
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
      window.addEventListener("scroll", onScrollCatchup, { passive: true });

      lastTime = performance.now();
      frameId = requestAnimationFrame(tick);

      return () => {
        isDisposed = true;
        cancelScheduled();
        if (scrollSettleTimer) clearTimeout(scrollSettleTimer);
        resizeObserver?.disconnect();
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("scroll", onScrollCatchup);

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
        statusCallbackRef.current?.(false, cards.map(() => false));
      };
    } catch {
      setWebglUnsupported(true);
      return undefined;
    }
  }, [inViewport, webglUnsupported, contextLost, prefersReducedMotion, cards, liveFrameRef, slotRefs]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-10 inset-y-0 z-0 overflow-clip"
    >
      <div
        ref={hostRef}
        className="sticky top-0 h-[100svh] w-full"
        style={{
          opacity: inViewport && !webglUnsupported && !contextLost && !prefersReducedMotion ? 1 : 0,
        }}
      />
    </div>
  );
}
