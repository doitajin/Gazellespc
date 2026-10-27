"use client";

import { motion } from "framer-motion";
import FluidParticlesCanvas from "./fluid-particles-canvas";
import { Sparkles } from "lucide-react";

interface HeroGParticlesProps {
  className?: string;
}

export default function HeroGParticles({ className = "" }: HeroGParticlesProps) {
  return (
    <div className={`relative w-full max-w-[600px] xl:max-w-[660px] mx-auto select-none ${className}`}>
      {/* Ambient Radial Glow Aura centered behind the G */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] h-[340px] sm:h-[460px] rounded-full bg-radial from-accent/25 via-blue-600/15 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] sm:w-[300px] h-[220px] sm:h-[300px] rounded-full bg-radial from-cyan-400/20 via-sky-500/10 to-transparent blur-2xl pointer-events-none -z-10" />

      {/* Canvas Container with guaranteed dimensions */}
      <div className="relative w-full h-[440px] sm:h-[520px] md:h-[580px] lg:h-[600px] flex items-center justify-center">
        <FluidParticlesCanvas mode="letterG" className="w-full h-full" />

        {/* Floating Interactive Micro-Cue Pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/60 backdrop-blur-md border border-border/50 text-[11px] text-muted-foreground/90 font-medium shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5 text-accent shrink-0 animate-pulse" />
          <span>Move cursor to swirl g particles</span>
        </motion.div>
      </div>
    </div>
  );
}
