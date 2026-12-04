"use client";

import { useEffect, useRef } from "react";
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  Float32BufferAttribute,
  MathUtils,
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Uniform,
  Vector2,
  WebGLRenderer,
} from "three";
import {
  detectSoftwareWebGL,
  HERO_PRESET_CONFIGS,
  HeroShockwaveSignal,
  HeroVisualPreset,
  scheduleAfterDraw,
} from "./hero-shader-presets";

interface HeroShaderBackdropProps {
  className?: string;
  preset?: HeroVisualPreset;
  theme?: "light" | "dark";
  isActive?: boolean;
  shockwave?: HeroShockwaveSignal | null;
}

const BACKDROP_VERTEX = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const BACKDROP_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uThemeMix;
uniform float uRefraction;
uniform float uDispersion;
uniform float uCaustic;
uniform float uGlassScale;
uniform vec2 uShockOrigin;
uniform float uShockTime;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);

  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));

  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * valueNoise(p);
    p = rot * p * 1.92 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return value;
}

float glassHeight(vec2 p, float t, vec2 pointerDelta, float pointerDist, float shockWave) {
  vec2 q = vec2(
    fbm(p * 0.85 + vec2(t * 0.16, -t * 0.11)),
    fbm(p * 0.85 + vec2(-t * 0.12 + 4.2, t * 0.15 + 1.8))
  );
  vec2 r = vec2(
    fbm(p * 1.1 + q * 1.45 + vec2(t * 0.09, t * 0.07)),
    fbm(p * 1.1 + q * 1.45 - vec2(t * 0.08, -t * 0.1))
  );

  float flutes = sin(p.x * 2.9 + r.x * 3.8 + t * 0.45) * 0.35
    + cos(p.y * 2.2 - r.y * 3.2 - t * 0.32) * 0.25;
  float lensBump = exp(-pointerDist * pointerDist * 3.2) * (0.28 + dot(pointerDelta, pointerDelta) * 0.12) * uPointerActive;

  return fbm(p + r * 0.72) + flutes * 0.38 + lensBump + shockWave * 0.45;
}

void main() {
  float aspect = max(uResolution.x / max(uResolution.y, 1.0), 0.5);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 pointerAspect = uPointer * 0.5 * vec2(aspect, 1.0);
  vec2 pointerDelta = centered - pointerAspect;
  float pointerDist = length(pointerDelta);

  // Expanding shockwave ring triggered on click/tap
  float shockWave = 0.0;
  float shockRing = 0.0;
  if (uShockTime >= 0.0 && uShockTime < 1.85) {
    vec2 shockAspect = uShockOrigin * 0.5 * vec2(aspect, 1.0);
    float sDist = length(centered - shockAspect);
    float front = uShockTime * 0.88;
    float band = exp(-pow((sDist - front) * 9.5, 2.0));
    float decay = (1.0 - smoothstep(0.0, 1.85, uShockTime));
    shockRing = band * decay;
    shockWave = sin((sDist - front) * 26.0) * band * decay;
  }

  vec2 p = centered * uGlassScale;
  float t = uTime;

  // Compute analytic gradient via small UV finite differences for optical refraction + dispersion
  float eps = 0.025;
  float hC = glassHeight(p, t, pointerDelta, pointerDist, shockWave);
  float hX = glassHeight(p + vec2(eps, 0.0), t, pointerDelta, pointerDist, shockWave);
  float hY = glassHeight(p + vec2(0.0, eps), t, pointerDelta, pointerDist, shockWave);
  vec2 grad = vec2(hX - hC, hY - hC) / eps;

  // Optical refraction normal & Fresnel grazing response
  vec3 normal = normalize(vec3(-grad * (0.35 + uRefraction * 0.55), 1.0));
  vec3 viewDir = normalize(vec3(-centered * 0.25, 1.0));
  float fresnel = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.4);

  // Chromatic dispersion sampling across refracted wave fields
  vec2 dispShift = grad * (0.045 + uDispersion * 0.11);
  float waveR = sin((p.x + dispShift.x * 1.4) * 3.1 + hC * 5.2 + t * 0.35);
  float waveG = sin((p.x + dispShift.x * 0.2) * 3.1 + hC * 5.2 + t * 0.35);
  float waveB = sin((p.x - dispShift.x * 1.3) * 3.1 + hC * 5.2 + t * 0.35);
  vec3 causticSpectrum = clamp(vec3(waveR, waveG, waveB) * 0.5 + 0.5, 0.0, 1.0);
  float causticCrest = pow(clamp(1.0 - abs(grad.x + grad.y) * 0.38, 0.0, 1.0), 3.6);
  float causticRibbon = smoothstep(0.42, 0.96, causticCrest + fresnel * 0.55) * uCaustic;

  // Subtle architectural glass prism facets
  float facet = smoothstep(0.15, 0.85, sin(p.x * 4.5 + p.y * 1.2 + grad.y * 2.0) * 0.5 + 0.5);

  // Light theme palette (calibrated frost + clear cobalt refraction preserving dark copy contrast)
  vec3 lightDeep = vec3(0.76, 0.87, 0.99);
  vec3 lightMid = vec3(0.05, 0.44, 0.90);
  vec3 lightCyan = vec3(0.02, 0.72, 0.95);
  vec3 lightHighlight = vec3(0.96, 0.99, 1.00);

  vec3 lightGlass = mix(lightDeep, lightMid, clamp(hC * 0.55 + facet * 0.18, 0.0, 1.0));
  lightGlass = mix(lightGlass, lightCyan, clamp(causticSpectrum.b * 0.45 + fresnel * 0.55, 0.0, 1.0));
  lightGlass += lightHighlight * (causticRibbon * 0.32 + shockRing * 0.35);

  // Dark theme palette (deep obsidian-navy glass + luminous azure/cyan caustics)
  vec3 darkDeep = vec3(0.015, 0.055, 0.16);
  vec3 darkMid = vec3(0.06, 0.36, 0.92);
  vec3 darkCyan = vec3(0.00, 0.82, 0.98);
  vec3 darkHighlight = vec3(0.72, 0.93, 1.00);

  vec3 darkGlass = mix(darkDeep, darkMid, clamp(hC * 0.68 + facet * 0.22, 0.0, 1.0));
  darkGlass = mix(darkGlass, darkCyan, clamp(causticSpectrum.b * 0.52 + fresnel * 0.65, 0.0, 1.0));
  darkGlass += darkHighlight * (causticRibbon * 0.48 + shockRing * 0.55);

  // Dispersive rainbow edge micro-tint
  vec3 dispTint = (causticSpectrum - 0.5) * (0.14 + uDispersion * 0.18) * (fresnel + shockRing);
  vec3 glassColor = mix(lightGlass, darkGlass, uThemeMix) + dispTint;

  // Radial atmosphere + top/bottom edge mask so hero dissolves cleanly into --background
  float radialGlow = exp(-dot(centered - vec2(0.18, 0.02), centered - vec2(0.18, 0.02)) * 1.45);
  float verticalMask = smoothstep(0.0, 0.16, vUv.y) * (1.0 - smoothstep(0.76, 1.0, vUv.y));
  float horizontalMask = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.90, 1.0, vUv.x));

  float baseDensity = mix(0.24, 0.46, uThemeMix);
  float alpha = (baseDensity + causticRibbon * 0.24 + fresnel * 0.18 + radialGlow * 0.14 + shockRing * 0.26)
    * verticalMask * horizontalMask;
  alpha = clamp(alpha, 0.0, mix(0.42, 0.72, uThemeMix));

  gl_FragColor = vec4(glassColor, alpha);
}
`;

export default function HeroShaderBackdrop({
  className = "",
  preset = "sculpt",
  theme = "dark",
  isActive = true,
  shockwave = null,
}: HeroShaderBackdropProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const presetRef = useRef<HeroVisualPreset>(preset);
  const themeRef = useRef<"light" | "dark">(theme);
  const isActiveRef = useRef<boolean>(isActive);
  const needsStaticRenderRef = useRef<(() => void) | null>(null);
  const shockTriggerRef = useRef<{ id: number; nx: number; ny: number } | null>(null);

  useEffect(() => {
    presetRef.current = preset;
    needsStaticRenderRef.current?.();
  }, [preset]);

  useEffect(() => {
    themeRef.current = theme;
    needsStaticRenderRef.current?.();
  }, [theme]);

  useEffect(() => {
    isActiveRef.current = isActive;
    if (isActive) {
      needsStaticRenderRef.current?.();
    }
  }, [isActive]);

  useEffect(() => {
    if (shockwave) {
      shockTriggerRef.current = shockwave;
      needsStaticRenderRef.current?.();
    }
  }, [shockwave]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    let frameId = 0;
    let timerId = 0;
    let renderer: WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const registerTimer = (id: number) => {
      timerId = id;
    };

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      renderer = new WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.06;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.pointerEvents = "none";
      container.appendChild(renderer.domElement);

      const scene = new Scene();
      const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const geometry = new BufferGeometry();
      geometry.setAttribute(
        "position",
        new Float32BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3),
      );
      geometry.setAttribute(
        "uv",
        new Float32BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2),
      );

      const initialOptics = HERO_PRESET_CONFIGS[presetRef.current];
      const initialThemeMix = themeRef.current === "dark" ? 1 : 0;

      const resolutionVec = new Vector2(1, 1);
      const pointerVec = new Vector2(0, 0);
      const shockOriginVec = new Vector2(0.25, 0);

      const material = new ShaderMaterial({
        vertexShader: BACKDROP_VERTEX,
        fragmentShader: BACKDROP_FRAGMENT,
        uniforms: {
          uTime: new Uniform(0),
          uResolution: new Uniform(resolutionVec),
          uPointer: new Uniform(pointerVec),
          uPointerActive: new Uniform(0),
          uThemeMix: new Uniform(initialThemeMix),
          uRefraction: new Uniform(initialOptics.refraction),
          uDispersion: new Uniform(initialOptics.dispersion),
          uCaustic: new Uniform(initialOptics.causticIntensity),
          uGlassScale: new Uniform(initialOptics.glassScale),
          uShockOrigin: new Uniform(shockOriginVec),
          uShockTime: new Uniform(-1),
        },
        transparent: true,
        depthTest: false,
        depthWrite: false,
      });

      const mesh = new Mesh(geometry, material);
      mesh.frustumCulled = false;
      scene.add(mesh);

      if (!isSoftwareGl) {
        renderer.compile(scene, camera);
      }

      const pointerTarget = new Vector2(0, 0);
      let pointerActiveTarget = 0;
      let simTime = 0;
      let lastTime = performance.now();
      let lastShockId = -1;
      let shockClock = -1;

      const motionQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
      let prefersReducedMotion = Boolean(motionQuery?.matches);
      let isTabHidden = typeof document !== "undefined" ? document.hidden : false;

      const updateSize = () => {
        if (!container || !renderer || isDisposed) return;
        const w = Math.max(container.clientWidth, 16);
        const h = Math.max(container.clientHeight, 16);
        renderer.setSize(w, h, false);
        resolutionVec.set(w, h);
      };

      updateSize();
      resizeObserver = new ResizeObserver(updateSize);
      resizeObserver.observe(container);

      const heroTarget = container.parentElement || container;
      const onPointerMove = (e: PointerEvent) => {
        if (prefersReducedMotion) return;
        const rect = heroTarget.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        pointerTarget.set(nx, ny);
        pointerActiveTarget = 1;
      };

      const onPointerLeave = () => {
        pointerActiveTarget = 0;
      };

      heroTarget.addEventListener("pointermove", onPointerMove, { passive: true });
      heroTarget.addEventListener("pointerleave", onPointerLeave, { passive: true });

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

      const renderFrame = (dt: number, animateTime: boolean) => {
        if (!renderer || isDisposed) return;

        const targetOptics = HERO_PRESET_CONFIGS[presetRef.current];
        const targetThemeMix = themeRef.current === "dark" ? 1 : 0;

        if (shockTriggerRef.current && shockTriggerRef.current.id !== lastShockId) {
          lastShockId = shockTriggerRef.current.id;
          shockOriginVec.set(shockTriggerRef.current.nx, shockTriggerRef.current.ny);
          shockClock = prefersReducedMotion ? -1 : 0;
        }

        if (animateTime) {
          simTime += dt * targetOptics.backdropSpeed;
          if (shockClock >= 0) {
            shockClock += dt;
            if (shockClock > 1.9) {
              shockClock = -1;
            }
          }
        }

        const u = material.uniforms;
        u.uTime.value = simTime;
        u.uThemeMix.value = MathUtils.damp(u.uThemeMix.value, targetThemeMix, 6.0, dt);
        u.uRefraction.value = MathUtils.damp(u.uRefraction.value, targetOptics.refraction, 5.0, dt);
        u.uDispersion.value = MathUtils.damp(u.uDispersion.value, targetOptics.dispersion, 5.0, dt);
        u.uCaustic.value = MathUtils.damp(u.uCaustic.value, targetOptics.causticIntensity, 5.0, dt);
        u.uGlassScale.value = MathUtils.damp(u.uGlassScale.value, targetOptics.glassScale, 4.5, dt);

        pointerVec.x = MathUtils.damp(pointerVec.x, pointerTarget.x, 5.5, dt);
        pointerVec.y = MathUtils.damp(pointerVec.y, pointerTarget.y, 5.5, dt);
        u.uPointerActive.value = MathUtils.damp(u.uPointerActive.value, pointerActiveTarget, 4.5, dt);
        u.uShockTime.value = shockClock;

        renderer.render(scene, camera);
      };

      let staticPending = false;
      const drawSingleSettled = () => {
        if (isDisposed || staticPending) return;
        staticPending = true;
        frameId = requestAnimationFrame(() => {
          staticPending = false;
          if (isDisposed || !renderer) return;
          // Snap theme & preset directly for clean static inspection
          const targetOptics = HERO_PRESET_CONFIGS[presetRef.current];
          const u = material.uniforms;
          u.uThemeMix.value = themeRef.current === "dark" ? 1 : 0;
          u.uRefraction.value = targetOptics.refraction;
          u.uDispersion.value = targetOptics.dispersion;
          u.uCaustic.value = targetOptics.causticIntensity;
          u.uGlassScale.value = targetOptics.glassScale;
          u.uShockTime.value = -1;
          renderer.render(scene, camera);
        });
      };

      const canAnimate = () => !isDisposed && !isTabHidden && isActiveRef.current && !prefersReducedMotion;

      const tick = (now = performance.now()) => {
        if (!canAnimate()) {
          frameId = 0;
          return;
        }
        const rawDt = (now - lastTime) * 0.001;
        lastTime = now;
        const dt = Math.min(Math.max(rawDt, 1e-4), 1 / 20);
        renderFrame(dt, true);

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

      const syncLoopState = () => {
        cancelScheduled();
        if (isDisposed) return;
        if (prefersReducedMotion) {
          drawSingleSettled();
        } else if (!isTabHidden && isActiveRef.current) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };

      needsStaticRenderRef.current = () => {
        if (prefersReducedMotion) {
          drawSingleSettled();
        } else if (!frameId && !timerId && !isTabHidden && isActiveRef.current) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };

      const onVisibilityChange = () => {
        isTabHidden = document.hidden;
        syncLoopState();
      };

      const onMotionChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion = e.matches;
        syncLoopState();
      };

      document.addEventListener("visibilitychange", onVisibilityChange);
      motionQuery?.addEventListener?.("change", onMotionChange);

      syncLoopState();

      return () => {
        isDisposed = true;
        needsStaticRenderRef.current = null;
        cancelScheduled();
        resizeObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        motionQuery?.removeEventListener?.("change", onMotionChange);
        heroTarget.removeEventListener("pointermove", onPointerMove);
        heroTarget.removeEventListener("pointerleave", onPointerLeave);
        scene.remove(mesh);
        geometry.dispose();
        material.dispose();
        if (renderer) {
          renderer.dispose();
          renderer.domElement.parentElement?.removeChild(renderer.domElement);
        }
      };
    } catch (err) {
      console.warn("Hero refractive shader backdrop fallback active:", err);
      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(timerId);
        resizeObserver?.disconnect();
      };
    }
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
    />
  );
}
