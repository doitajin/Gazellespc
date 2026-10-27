"use client";

import { useEffect, useRef, type RefObject } from "react";
import { Camera, Scene, type WebGLRenderer } from "three";
import {
  createRenderer,
  dprCapForPointer,
  frameBudgetFps,
  prefersReducedMotion,
} from "./renderer";

export type GLStageContext = {
  renderer: WebGLRenderer;
  scene: Scene;
  camera: Camera;
};

export type GLFrame = GLStageContext & {
  width: number;
  height: number;
  dpr: number;
  /** Animation time in seconds — accumulated, never wall-clock. */
  time: number;
  /** Clamped delta in seconds. */
  dt: number;
};

export type GLStageApi = {
  frame?: (frame: GLFrame) => void;
  resize?: (width: number, height: number, dpr: number) => void;
  dispose?: () => void;
};

export type UseGLStageOptions = {
  setup: (context: GLStageContext) => GLStageApi | void;
  /** Tag written to `canvas[data-gl]`, used for debugging and profiling. */
  label: string;
  targetFps?: number;
  dprCap?: number;
  /** Reduced motion: draw exactly one frame and never start a loop. */
  still?: boolean;
};

/**
 * Owns the whole lifecycle of one decorative WebGL layer.
 *
 * The canvas element is created here rather than in JSX, on purpose: cleanup
 * calls `forceContextLoss()`, which permanently kills that canvas's context.
 * A React-rendered canvas would be reused on the next mount (StrictMode, HMR,
 * locale switch) and every subsequent `getContext` would fail. A fresh element
 * per mount sidesteps that entirely.
 *
 * The rules it enforces, all easy to get wrong by hand:
 * - Never draws unless the host is intersecting AND the page is visible.
 * - `time` accumulates from clamped deltas, so a long pause does not teleport
 *   the animation phase forward on resume.
 * - Resizing is coalesced into the loop rather than run per observer callback.
 * - A lost context rebuilds the scene instead of leaving a dead canvas.
 * - Reduced motion draws a single static frame, so the section is never blank.
 */
export function useGLStage(
  hostRef: RefObject<HTMLElement | null>,
  options: UseGLStageOptions,
): void {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const dprCap = optionsRef.current.dprCap ?? dprCapForPointer();
    const fps = optionsRef.current.targetFps ?? frameBudgetFps();
    const still = optionsRef.current.still ?? prefersReducedMotion();

    const canvas = document.createElement("canvas");
    canvas.dataset.gl = optionsRef.current.label;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";

    const renderer = createRenderer(canvas, dprCap);
    // Software rasteriser or no WebGL — the section keeps its own background.
    if (!renderer) return;

    host.appendChild(canvas);

    let scene = new Scene();
    let camera = new Camera();
    let api: GLStageApi = {};

    let raf = 0;
    let disposed = false;
    let lost = false;
    let visible = false;
    let pageVisible = !document.hidden;
    let width = 0;
    let height = 0;
    let resizeDirty = true;
    let last = 0;
    let lastDraw = 0;
    let time = 0;

    const build = () => {
      scene = new Scene();
      camera = new Camera();
      api = optionsRef.current.setup({ renderer, scene, camera }) ?? {};
    };

    const applySize = () => {
      width = Math.max(1, host.clientWidth);
      height = Math.max(1, host.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
      renderer.setSize(width, height, false);
      api.resize?.(width, height, renderer.getPixelRatio());
    };

    const draw = (dt: number) => {
      api.frame?.({
        renderer,
        scene,
        camera,
        width,
        height,
        dpr: renderer.getPixelRatio(),
        time,
        dt,
      });
    };

    const loop = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(loop);

      if (resizeDirty) {
        resizeDirty = false;
        applySize();
      }

      if (now - lastDraw < 1000 / fps) return;

      const raw = last === 0 ? 0 : (now - last) / 1000;
      last = now;
      lastDraw = now;

      // Clamp so a 200 ms hitch cannot shear the wave field.
      const dt = Math.min(Math.max(raw, 0), 1 / 30);
      time += dt;
      draw(dt);
    };

    const start = () => {
      if (raf || disposed || lost || !visible || !pageVisible) return;
      // Reset the wall clock without resetting the animation phase.
      last = performance.now();
      lastDraw = last;
      raf = requestAnimationFrame(loop);
      canvas.dataset.glState = "running";
    };

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      canvas.dataset.glState = "stopped";
    };

    const sync = () => {
      if (visible && pageVisible && !lost) start();
      else stop();
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      stop();
    };

    const onRestored = () => {
      lost = false;
      // Never assume the old scene survived a context loss.
      build();
      applySize();
      draw(0);
      sync();
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      sync();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          applySize();
          draw(0);
        }
        sync();
      },
      { rootMargin: "10% 0px" },
    );

    const ro = new ResizeObserver(() => {
      resizeDirty = true;
      if (!raf) {
        resizeDirty = false;
        applySize();
        draw(0);
      }
    });

    build();
    applySize();
    draw(0);

    if (!still) {
      io.observe(host);
      ro.observe(host);
      document.addEventListener("visibilitychange", onVisibility);
      canvas.addEventListener("webglcontextlost", onLost, false);
      canvas.addEventListener("webglcontextrestored", onRestored, false);
    }

    return () => {
      disposed = true;
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);

      api.dispose?.();

      scene.traverse((object) => {
        const node = object as unknown as {
          geometry?: { dispose(): void };
          material?: { dispose(): void } | Array<{ dispose(): void }>;
        };
        node.geometry?.dispose();
        if (Array.isArray(node.material)) {
          for (const material of node.material) material.dispose();
        } else {
          node.material?.dispose();
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [hostRef]);
}
