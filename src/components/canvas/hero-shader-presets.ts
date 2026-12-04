"use client";

import type { WebGLRenderer } from "three";

export type HeroVisualPreset = "sculpt" | "refractive" | "pulse";

export interface HeroShockwaveSignal {
  id: number;
  /** Normalized device coordinate X (-1 to 1) in backdrop space, or 0..1 relative */
  nx: number;
  /** Normalized device coordinate Y (-1 to 1) */
  ny: number;
}

export interface PresetOpticsConfig {
  // Backdrop refractive shader uniforms
  refraction: number;
  dispersion: number;
  causticIntensity: number;
  glassScale: number;
  backdropSpeed: number;
  // Particle physics & Fresnel surface uniforms
  spring: number;
  zeta: number;
  flowStrength: number;
  depthLift: number;
  pointSize: number;
  rimIntensity: number;
  rimPower: number;
  ambientTurbulence: number;
  depthSpread: number;
}

export const HERO_PRESET_CONFIGS: Record<HeroVisualPreset, PresetOpticsConfig> = {
  sculpt: {
    refraction: 0.42,
    dispersion: 0.34,
    causticIntensity: 0.48,
    glassScale: 2.35,
    backdropSpeed: 0.24,
    spring: 2.65,
    zeta: 1.24,
    flowStrength: 1.18,
    depthLift: 1.45,
    pointSize: 8.6,
    rimIntensity: 0.78,
    rimPower: 2.5,
    ambientTurbulence: 0.52,
    depthSpread: 1.0,
  },
  refractive: {
    refraction: 0.88,
    dispersion: 0.82,
    causticIntensity: 0.86,
    glassScale: 1.85,
    backdropSpeed: 0.32,
    spring: 2.05,
    zeta: 1.14,
    flowStrength: 1.42,
    depthLift: 1.92,
    pointSize: 9.2,
    rimIntensity: 1.08,
    rimPower: 2.1,
    ambientTurbulence: 0.85,
    depthSpread: 1.18,
  },
  pulse: {
    refraction: 0.64,
    dispersion: 0.56,
    causticIntensity: 0.72,
    glassScale: 2.75,
    backdropSpeed: 0.44,
    spring: 1.85,
    zeta: 1.06,
    flowStrength: 1.64,
    depthLift: 2.15,
    pointSize: 8.9,
    rimIntensity: 0.94,
    rimPower: 2.3,
    ambientTurbulence: 1.42,
    depthSpread: 1.12,
  },
};

/**
 * Probes the GPU renderer string (never UA) to identify software WebGL
 * implementations (SwiftShader, llvmpipe, WARP) for pixel-ratio and pacing control.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const probeCanvas = document.createElement("canvas");
    const gl =
      (probeCanvas.getContext("webgl2") as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return true;

    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

/**
 * Waits for GPU commands to finish on software WebGL via fenceSync + 80ms cooldown
 * so headless/CPU-rendered environments never starve main-thread UI & scrolling.
 */
export function scheduleAfterDraw(
  renderer: WebGLRenderer,
  cb: () => void,
  registerTimer: (timerId: number) => void,
  isCancelled: () => boolean,
): void {
  if (isCancelled()) return;
  const rawGl = renderer.getContext();
  const gl2 =
    typeof WebGL2RenderingContext !== "undefined" &&
    rawGl instanceof WebGL2RenderingContext
      ? rawGl
      : null;

  if (!gl2 || typeof gl2.fenceSync !== "function") {
    const fallbackId = window.setTimeout(() => {
      if (!isCancelled()) cb();
    }, 80);
    registerTimer(fallbackId);
    return;
  }

  const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl2.flush();
  if (!sync) {
    const fallbackId = window.setTimeout(() => {
      if (!isCancelled()) cb();
    }, 80);
    registerTimer(fallbackId);
    return;
  }

  const poll = () => {
    if (isCancelled()) {
      try {
        gl2.deleteSync(sync);
      } catch {
        // context already lost
      }
      return;
    }
    const status = gl2.getSyncParameter(sync, gl2.SYNC_STATUS);
    if (status === gl2.UNSIGNALED) {
      const waitId = window.setTimeout(poll, 5);
      registerTimer(waitId);
    } else {
      try {
        gl2.deleteSync(sync);
      } catch {
        // context already lost
      }
      const pauseId = window.setTimeout(() => {
        if (!isCancelled()) cb();
      }, 80);
      registerTimer(pauseId);
    }
  };

  const startId = window.setTimeout(poll, 5);
  registerTimer(startId);
}
