import { NoToneMapping, SRGBColorSpace, WebGLRenderer } from "three";

/**
 * Shared WebGL bootstrap for the decorative section fields.
 *
 * Everything here exists to keep a ~300k-pixel line field from costing more
 * than it should. The two options that matter most:
 *
 * - `powerPreference: "default"` — NOT `"high-performance"`. Asking for the
 *   discrete GPU to draw a few dozen hairlines spins up laptop fans for no
 *   visible gain.
 * - `antialias: false` — the fragment shaders do their own 1px edge AA with
 *   `smoothstep`. MSAA on line geometry buys nothing and costs bandwidth.
 */

/** Coarse pointers get a lower cap — phones are fill-rate bound, not ALU bound. */
export function dprCapForPointer(): number {
  if (typeof window === "undefined") return 1.5;
  return window.matchMedia("(pointer: coarse)").matches ? 1.25 : 1.5;
}

/** Half the frame budget on touch devices; the drift is slow enough to hide it. */
export function frameBudgetFps(): number {
  if (typeof window === "undefined") return 60;
  return window.matchMedia("(pointer: coarse)").matches ? 30 : 60;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Returns `null` rather than throwing. `failIfMajorPerformanceCaveat` rejects
 * software rasterisers (SwiftShader on some Android builds), and callers fall
 * back to the plain section background.
 */
export function createRenderer(
  canvas: HTMLCanvasElement,
  dprCap: number,
): WebGLRenderer | null {
  try {
    const renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      preserveDrawingBuffer: false,
      powerPreference: "default",
      failIfMajorPerformanceCaveat: true,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.toneMapping = NoToneMapping;

    return renderer;
  } catch {
    return null;
  }
}
