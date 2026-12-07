"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type React from "react";

interface UseAutoCycleOptions {
  /** Milliseconds between automatic ticks. */
  intervalMs?: number;
  /** External guard (e.g. disable while user has search text or < 2 items). */
  enabled?: boolean;
  /** Threshold for IntersectionObserver visibility check. */
  threshold?: number;
  /** Called on each automatic step while visible, enabled, and unpaused. */
  onTick: () => void;
}

/**
 * Coordinates visibility-aware automatic cycling with immediate pause on hover,
 * keyboard focus, or touch/click interaction, and clean resume on mouse leave.
 */
export function useAutoCycle<T extends HTMLElement = HTMLDivElement>({
  intervalMs = 4500,
  enabled = true,
  threshold = 0.15,
  onTick,
}: UseAutoCycleOptions) {
  const containerRef = useRef<T | null>(null);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [isClickPaused, setIsClickPaused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Sync reduced motion and tab visibility safely post-hydration
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setPrefersReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);

    const updateVisibility = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    return () => {
      mq.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  // Track viewport presence so off-screen sections never run timers or shift height
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  // Clear touch/click pause when user interacts outside the container (mobile/touch fallback)
  useEffect(() => {
    if (!isClickPaused) return;
    const handleOutsidePointer = (event: PointerEvent) => {
      const el = containerRef.current;
      if (el && !el.contains(event.target as Node)) {
        setIsClickPaused(false);
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointer, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointer);
    };
  }, [isClickPaused]);

  const isPaused = isHovered || isKeyboardFocused || isClickPaused;
  const isRunning =
    enabled && isInView && isPageVisible && !prefersReducedMotion && !isPaused;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      onTickRef.current();
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [intervalMs, isRunning]);

  const markManualInteraction = useCallback(() => {
    setIsClickPaused(true);
  }, []);

  const containerProps: React.HTMLAttributes<T> = {
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => {
      setIsHovered(false);
      setIsClickPaused(false);
    },
    onFocusCapture: (e) => {
      try {
        if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) {
          setIsKeyboardFocused(true);
        }
      } catch {
        // Ignore :focus-visible selector errors in legacy environments
      }
    },
    onBlurCapture: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        setIsKeyboardFocused(false);
      }
    },
  };

  return {
    containerRef,
    containerProps,
    isInView,
    isPaused,
    isRunning,
    prefersReducedMotion,
    markManualInteraction,
  };
}
