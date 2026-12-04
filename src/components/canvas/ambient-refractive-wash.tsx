"use client";

import { useEffect, useId, useRef, useState } from "react";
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
import { useTheme } from "@/components/theme-provider";
import { detectSoftwareWebGL, scheduleAfterDraw } from "./hero-shader-presets";
import { ambientWebGLGovernor, type AmbientWashVariant } from "./ambient-webgl-slot";

interface AmbientRefractiveWashProps {
  variant?: AmbientWashVariant;
  interactivePointer?: boolean;
  seamTopFade?: boolean;
  className?: string;
}

interface VariantShaderProfile {
  scale: number;
  speed: number;
  refraction: number;
  caustic: number;
  lightAlpha: number;
  darkAlpha: number;
  topFadeEnd: number;
  bottomFadeStart: number;
}

const VARIANT_PROFILES: Record<AmbientWashVariant, VariantShaderProfile> = {
  hero: {
    scale: 2.1,
    speed: 0.18,
    refraction: 0.42,
    caustic: 0.36,
    lightAlpha: 0.24,
    darkAlpha: 0.38,
    topFadeEnd: 0.22,
    bottomFadeStart: 0.68,
  },
  cta: {
    scale: 2.4,
    speed: 0.2,
    refraction: 0.46,
    caustic: 0.4,
    lightAlpha: 0.22,
    darkAlpha: 0.36,
    topFadeEnd: 0.16,
    bottomFadeStart: 0.72,
  },
  banner: {
    scale: 2.55,
    speed: 0.22,
    refraction: 0.48,
    caustic: 0.42,
    lightAlpha: 0.2,
    darkAlpha: 0.34,
    topFadeEnd: 0.1,
    bottomFadeStart: 0.82,
  },
  section: {
    scale: 1.9,
    speed: 0.15,
    refraction: 0.32,
    caustic: 0.28,
    lightAlpha: 0.17,
    darkAlpha: 0.28,
    topFadeEnd: 0.16,
    bottomFadeStart: 0.78,
  },
};

const AMBIENT_VERTEX = /* glsl */ `
varying vec2 vUv;

void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const AMBIENT_FRAGMENT = /* glsl */ `
precision highp float;

varying vec2 vUv;

uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uThemeMix;
uniform float uScale;
uniform float uRefraction;
uniform float uCaustic;
uniform float uLightAlpha;
uniform float uDarkAlpha;
uniform float uTopFadeEnd;
uniform float uBottomFadeStart;

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.5);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float glassField(vec2 p, float t, float pointerDist) {
  float n1 = valueNoise(p * 0.95 + vec2(t * 0.14, -t * 0.09));
  float n2 = valueNoise(p * 1.85 - vec2(t * 0.11, t * 0.13) + n1 * 0.9);
  float flutes = sin(p.x * 2.4 + n2 * 3.1 + t * 0.32) * 0.35
    + cos(p.y * 1.9 - n1 * 2.6 - t * 0.24) * 0.25;
  float lensBend = exp(-pointerDist * pointerDist * 3.4) * 0.34 * uPointerActive;
  return (n1 * 0.55 + n2 * 0.45) + flutes * 0.3 + lensBend;
}

void main() {
  float aspect = max(uResolution.x / max(uResolution.y, 1.0), 0.5);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 pointerAspect = uPointer * 0.5 * vec2(aspect, 1.0);
  float pointerDist = length(centered - pointerAspect);

  vec2 p = centered * uScale;
  float eps = 0.03;
  float hC = glassField(p, uTime, pointerDist);
  float hX = glassField(p + vec2(eps, 0.0), uTime, pointerDist);
  float hY = glassField(p + vec2(0.0, eps), uTime, pointerDist);
  vec2 grad = vec2(hX - hC, hY - hC) / eps;

  vec3 normal = normalize(vec3(-grad * (0.28 + uRefraction * 0.4), 1.0));
  vec3 viewDir = normalize(vec3(-centered * 0.18, 1.0));
  float fresnel = pow(1.0 - clamp(dot(normal, viewDir), 0.0, 1.0), 2.5);
  float caustic = smoothstep(0.45, 0.95, fresnel * 0.8 + abs(sin(hC * 4.5)) * 0.25) * uCaustic;

  // Light theme: soft frosted porcelain-sky tint keeping dark editorial typography at high contrast
  vec3 lightBase = vec3(0.84, 0.91, 1.00);
  vec3 lightAccent = vec3(0.06, 0.48, 0.92);
  vec3 lightCyan = vec3(0.02, 0.72, 0.96);
  vec3 lightCol = mix(lightBase, lightAccent, clamp(hC * 0.5 + 0.12, 0.0, 1.0));
  lightCol = mix(lightCol, lightCyan, clamp(fresnel * 0.55 + caustic * 0.35, 0.0, 1.0));

  // Dark theme: restrained deep sapphire & soft cyan caustics
  vec3 darkBase = vec3(0.02, 0.06, 0.18);
  vec3 darkAccent = vec3(0.06, 0.36, 0.88);
  vec3 darkCyan = vec3(0.00, 0.76, 0.96);
  vec3 darkCol = mix(darkBase, darkAccent, clamp(hC * 0.65 + 0.1, 0.0, 1.0));
  darkCol = mix(darkCol, darkCyan, clamp(fresnel * 0.6 + caustic * 0.42, 0.0, 1.0));

  vec3 col = mix(lightCol, darkCol, uThemeMix);

  // Seamless top & bottom edge alpha fades (zero seam against header or adjacent bands)
  float topMask = smoothstep(0.0, max(uTopFadeEnd, 0.02), 1.0 - vUv.y);
  float bottomMask = smoothstep(0.0, max(1.0 - uBottomFadeStart, 0.02), vUv.y);
  float edgeX = smoothstep(0.0, 0.12, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));

  float radialEnvelope = exp(-dot(centered * vec2(0.75, 1.0), centered * vec2(0.75, 1.0)) * 1.15);
  float maxAlpha = mix(uLightAlpha, uDarkAlpha, uThemeMix);
  float alpha = maxAlpha * (0.45 + 0.55 * radialEnvelope + caustic * 0.45) * topMask * bottomMask * edgeX;

  gl_FragColor = vec4(col, clamp(alpha, 0.0, maxAlpha));
}
`;

export default function AmbientRefractiveWash({
  variant = "section",
  interactivePointer = false,
  seamTopFade = true,
  className = "",
}: AmbientRefractiveWashProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [hasSlot, setHasSlot] = useState(false);

  const themeRef = useRef<"light" | "dark">(resolvedTheme === "light" ? "light" : "dark");
  const wakeRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = resolvedTheme === "light" ? "light" : "dark";
    wakeRenderRef.current?.();
  }, [resolvedTheme]);

  // Register with the global ambient slot governor & report viewport intersection
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const unregister = ambientWebGLGovernor.register(id, variant, setHasSlot);

    if (typeof IntersectionObserver === "undefined") {
      ambientWebGLGovernor.updateVisibility(id, true, 1);
      return unregister;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          ambientWebGLGovernor.updateVisibility(id, entry.isIntersecting, entry.intersectionRatio);
        }
      },
      {
        rootMargin: "140px 0px",
        threshold: [0, 0.15, 0.45, 0.8],
      },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      unregister();
    };
  }, [id, variant]);

  // Lazily mount & cleanly release lightweight Three.js shader context ONLY when granted the active slot
  useEffect(() => {
    if (!hasSlot) return;
    const host = canvasHostRef.current;
    if (!host) return;

    const profile = VARIANT_PROFILES[variant];
    let isDisposed = false;
    let frameId = 0;
    let timerId = 0;
    let renderer: WebGLRenderer | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const registerTimer = (tId: number) => {
      timerId = tId;
    };

    try {
      const isSoftwareGl = detectSoftwareWebGL();
      renderer = new WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: "low-power",
      });
      renderer.outputColorSpace = SRGBColorSpace;
      renderer.toneMapping = ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.02;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      renderer.domElement.style.pointerEvents = "none";
      host.appendChild(renderer.domElement);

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

      const resolutionVec = new Vector2(1, 1);
      const pointerVec = new Vector2(0, 0);

      const material = new ShaderMaterial({
        vertexShader: AMBIENT_VERTEX,
        fragmentShader: AMBIENT_FRAGMENT,
        uniforms: {
          uTime: new Uniform(0),
          uResolution: new Uniform(resolutionVec),
          uPointer: new Uniform(pointerVec),
          uPointerActive: new Uniform(0),
          uThemeMix: new Uniform(themeRef.current === "dark" ? 1 : 0),
          uScale: new Uniform(profile.scale),
          uRefraction: new Uniform(profile.refraction),
          uCaustic: new Uniform(profile.caustic),
          uLightAlpha: new Uniform(profile.lightAlpha),
          uDarkAlpha: new Uniform(profile.darkAlpha),
          uTopFadeEnd: new Uniform(seamTopFade ? profile.topFadeEnd : 0.04),
          uBottomFadeStart: new Uniform(profile.bottomFadeStart),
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

      const motionQuery =
        typeof window.matchMedia === "function"
          ? window.matchMedia("(prefers-reduced-motion: reduce)")
          : null;
      let prefersReducedMotion = Boolean(motionQuery?.matches);
      let isTabHidden = typeof document !== "undefined" ? document.hidden : false;

      const handleResize = () => {
        if (!host || !renderer || isDisposed) return;
        const w = Math.max(host.clientWidth, 16);
        const h = Math.max(host.clientHeight, 16);
        renderer.setSize(w, h, false);
        resolutionVec.set(w, h);
      };

      handleResize();
      resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(host);

      const pointerParent = interactivePointer ? wrapperRef.current?.parentElement : null;
      const onPointerMove = (e: PointerEvent) => {
        if (prefersReducedMotion || !pointerParent) return;
        const rect = pointerParent.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        pointerTarget.set(nx, ny);
        pointerActiveTarget = 1;
      };
      const onPointerLeave = () => {
        pointerActiveTarget = 0;
      };

      if (pointerParent) {
        pointerParent.addEventListener("pointermove", onPointerMove, { passive: true });
        pointerParent.addEventListener("pointerleave", onPointerLeave, { passive: true });
      }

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

      const renderOnce = (dt: number, animate: boolean) => {
        if (!renderer || isDisposed) return;
        const targetThemeMix = themeRef.current === "dark" ? 1 : 0;

        if (animate) {
          simTime += dt * profile.speed;
          material.uniforms.uThemeMix.value = MathUtils.damp(
            material.uniforms.uThemeMix.value,
            targetThemeMix,
            6.0,
            dt,
          );
          pointerVec.x = MathUtils.damp(pointerVec.x, pointerTarget.x, 4.5, dt);
          pointerVec.y = MathUtils.damp(pointerVec.y, pointerTarget.y, 4.5, dt);
          material.uniforms.uPointerActive.value = MathUtils.damp(
            material.uniforms.uPointerActive.value,
            interactivePointer ? pointerActiveTarget : 0,
            4.0,
            dt,
          );
        } else {
          material.uniforms.uThemeMix.value = targetThemeMix;
          material.uniforms.uPointerActive.value = 0;
        }

        material.uniforms.uTime.value = simTime;
        renderer.render(scene, camera);
      };

      let staticPending = false;
      const drawSettled = () => {
        if (isDisposed || staticPending) return;
        staticPending = true;
        frameId = requestAnimationFrame(() => {
          staticPending = false;
          renderOnce(0.016, false);
        });
      };

      const canAnimate = () => !isDisposed && !isTabHidden && !prefersReducedMotion;

      const tick = (now = performance.now()) => {
        if (!canAnimate()) {
          frameId = 0;
          return;
        }
        const rawDt = (now - lastTime) * 0.001;
        lastTime = now;
        const dt = Math.min(Math.max(rawDt, 1e-4), 1 / 20);
        renderOnce(dt, true);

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

      const syncState = () => {
        cancelScheduled();
        if (isDisposed) return;
        if (prefersReducedMotion) {
          drawSettled();
        } else if (!isTabHidden) {
          lastTime = performance.now();
          frameId = requestAnimationFrame(tick);
        }
      };

      wakeRenderRef.current = () => {
        if (prefersReducedMotion) drawSettled();
      };

      const onVisibility = () => {
        isTabHidden = document.hidden;
        syncState();
      };

      const onMotionChange = (e: MediaQueryListEvent) => {
        prefersReducedMotion = e.matches;
        syncState();
      };

      document.addEventListener("visibilitychange", onVisibility);
      motionQuery?.addEventListener?.("change", onMotionChange);
      syncState();

      return () => {
        isDisposed = true;
        wakeRenderRef.current = null;
        cancelScheduled();
        resizeObserver?.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        motionQuery?.removeEventListener?.("change", onMotionChange);
        if (pointerParent) {
          pointerParent.removeEventListener("pointermove", onPointerMove);
          pointerParent.removeEventListener("pointerleave", onPointerLeave);
        }
        scene.remove(mesh);
        geometry.dispose();
        material.dispose();
        if (renderer) {
          const gl = renderer.getContext();
          renderer.dispose();
          gl?.getExtension("WEBGL_lose_context")?.loseContext();
          renderer.domElement.parentElement?.removeChild(renderer.domElement);
        }
      };
    } catch {
      return () => {
        isDisposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(timerId);
        resizeObserver?.disconnect();
      };
    }
  }, [hasSlot, interactivePointer, seamTopFade, variant]);

  // Calibrated zero-cost CSS optical wash base for seamless visual continuity when offscreen or static
  const fallbackBg =
    variant === "hero"
      ? "bg-[radial-gradient(65%_100%_at_50%_0%,hsl(var(--accent)/0)_0%,hsl(var(--accent)/0.09)_24%,transparent_74%)]"
      : variant === "cta" || variant === "banner"
        ? "bg-[radial-gradient(75%_85%_at_50%_50%,hsl(var(--accent)/0.08)_0%,hsl(var(--accent)/0.03)_45%,transparent_78%)]"
        : "bg-[radial-gradient(70%_70%_at_25%_30%,hsl(var(--accent)/0.06)_0%,transparent_65%),radial-gradient(65%_65%_at_75%_70%,hsl(var(--primary)/0.05)_0%,transparent_65%)]";

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <div className={`absolute inset-0 transition-opacity duration-500 ${fallbackBg}`} />
      <div
        ref={canvasHostRef}
        className={`absolute inset-0 transition-opacity duration-500 ${hasSlot ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
