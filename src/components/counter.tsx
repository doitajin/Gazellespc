"use client";

import { useEffect, useRef } from "react";
import { useInView } from "react-intersection-observer";
import { animate } from "framer-motion";

interface CounterProps {
  from: number;
  to: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  /** Increment to trigger a fresh 0 -> target count-up animation on demand. */
  replayKey?: number;
}

export default function Counter({
  from,
  to,
  duration = 1.5,
  prefix = "",
  suffix = "",
  replayKey = 0,
}: CounterProps) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if ((!inView && replayKey === 0) || !nodeRef.current) return;

    const node = nodeRef.current;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = prefix + to.toString() + suffix;
      return;
    }

    const controls = animate(from, to, {
      duration,
      ease: "easeOut",
      onUpdate(value) {
        node.textContent = prefix + Math.round(value).toString() + suffix;
      },
    });

    return () => controls.stop();
  }, [from, to, duration, inView, prefix, suffix, replayKey]);

  return (
    <p ref={ref}>
      <span ref={nodeRef} />
    </p>
  );
}
