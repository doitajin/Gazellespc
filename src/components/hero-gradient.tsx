"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface HeroGradientProps {
  className?: string;
}

export default function HeroGradient({ className = "" }: HeroGradientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const mouseGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const container = containerRef.current;
    if (!container) return;

    // GSAP context for safe cleanup
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        // Continuous ambient drifting animations
        gsap.to(orb1Ref.current, {
          x: "random(-60, 60)",
          y: "random(-40, 40)",
          scale: 1.15,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          repeatRefresh: true,
        });

        gsap.to(orb2Ref.current, {
          x: "random(-80, 80)",
          y: "random(-50, 50)",
          scale: 1.2,
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          repeatRefresh: true,
          delay: 0.5,
        });

        gsap.to(orb3Ref.current, {
          x: "random(-50, 50)",
          y: "random(-35, 35)",
          scale: 1.1,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          repeatRefresh: true,
          delay: 1,
        });
      }

      // Smooth mouse-following radial highlight
      if (mouseGlowRef.current && !prefersReducedMotion) {
        const xTo = gsap.quickTo(mouseGlowRef.current, "x", { duration: 0.8, ease: "power2.out" });
        const yTo = gsap.quickTo(mouseGlowRef.current, "y", { duration: 0.8, ease: "power2.out" });

        const targetEl = container.parentElement || container;
        const onMouseMove = (e: MouseEvent) => {
          const rect = targetEl.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          xTo(x);
          yTo(y);
          gsap.to(mouseGlowRef.current, { opacity: 0.7, duration: 0.4 });
        };

        const onMouseLeave = () => {
          gsap.to(mouseGlowRef.current, { opacity: 0, duration: 0.8 });
        };

        targetEl.addEventListener("mousemove", onMouseMove);
        targetEl.addEventListener("mouseleave", onMouseLeave);

        return () => {
          targetEl.removeEventListener("mousemove", onMouseMove);
          targetEl.removeEventListener("mouseleave", onMouseLeave);
        };
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Base radial backdrop glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.18),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.22),transparent_70%)]" />

      {/* Floating Gradient Orb 1: Primary Royal Azure */}
      <div
        ref={orb1Ref}
        className="absolute -top-[10%] left-[15%] w-[45vw] max-w-[650px] aspect-square rounded-full bg-gradient-to-tr from-blue-600/30 via-sky-500/25 to-transparent blur-[100px] md:blur-[130px] dark:from-blue-600/35 dark:via-sky-400/25 will-change-transform"
      />

      {/* Floating Gradient Orb 2: Deep Indigo / Violet */}
      <div
        ref={orb2Ref}
        className="absolute top-[15%] -right-[5%] w-[50vw] max-w-[700px] aspect-square rounded-full bg-gradient-to-bl from-indigo-600/25 via-violet-500/20 to-transparent blur-[110px] md:blur-[140px] dark:from-indigo-600/30 dark:via-violet-500/25 will-change-transform"
      />

      {/* Floating Gradient Orb 3: Cyan / Teal Accent */}
      <div
        ref={orb3Ref}
        className="absolute top-[35%] left-[25%] w-[40vw] max-w-[550px] aspect-square rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-500/15 to-transparent blur-[90px] md:blur-[120px] dark:from-cyan-500/25 dark:via-blue-600/20 will-change-transform"
      />

      {/* Interactive Cursor Follower Glow */}
      <div
        ref={mouseGlowRef}
        className="absolute -top-[250px] -left-[250px] w-[500px] h-[500px] rounded-full bg-radial from-accent/25 via-accent/10 to-transparent blur-[80px] opacity-0 pointer-events-none will-change-transform"
      />

      {/* Subtle architectural dot-matrix / grid texture */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(120,119,198,0.12)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black_30%,transparent_80%)] opacity-70" />

      {/* Bottom vignette fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent" />
    </div>
  );
}
