"use client";

import { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * Site-wide smooth scrolling (Lenis — ~3 kB, RAF-driven, accessible).
 *
 * Lenis performs a *real* scroll (it drives window.scrollTo each frame), so
 * native scroll events, IntersectionObservers and anchor navigation keep
 * working. Users with `prefers-reduced-motion: reduce` are opted out.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let frame = 0;

    // Defer one frame so Lenis never competes with first paint.
    const start = requestAnimationFrame(() => {
      lenis = new Lenis({
        lerp: 0.12,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      });
      // Expose for programmatic navigation (SectionNav anchors).
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(start);
      cancelAnimationFrame(frame);
      lenis?.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return null;
}
