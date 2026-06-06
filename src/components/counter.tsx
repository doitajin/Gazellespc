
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
}

export default function Counter({ from, to, duration = 1.5, prefix = "", suffix = "" }: CounterProps) {
  const nodeRef = useRef<HTMLParagraphElement>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (!inView || !nodeRef.current) return;

    const node = nodeRef.current;

    const controls = animate(from, to, {
      duration: duration,
      onUpdate(value) {
        node.textContent = prefix + Math.round(value).toString() + suffix;
      },
    });

    return () => controls.stop();
  }, [from, to, duration, inView, prefix, suffix]);

  return <p ref={ref}><span ref={nodeRef} /></p>;
}
