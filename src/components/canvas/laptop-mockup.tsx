"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import FluidParticlesCanvas from "./fluid-particles-canvas";
import { Sparkles, Move } from "lucide-react";

interface LaptopMockupProps {
  className?: string;
}

export default function LaptopMockup({ className = "" }: LaptopMockupProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for organic, weighted device movement
  const springConfig = { damping: 24, stiffness: 180, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D rotation angles (subtle & elegant, not nauseating)
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const glareY = useTransform(smoothY, [-0.5, 0.5], [10, 90]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }, [mouseX, mouseY]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full max-w-[640px] xl:max-w-[700px] mx-auto select-none perspective-[1400px] ${className}`}
    >
      {/* Dynamic 3D Laptop Body */}
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative transition-transform duration-100 ease-out will-change-transform"
      >
        {/* Soft Multi-Layered Drop Shadow & Ambient Floor Glow */}
        <div className="absolute -bottom-10 inset-x-8 h-20 bg-black/40 dark:bg-black/70 blur-2xl rounded-[50%] pointer-events-none -z-10" />
        <div className="absolute -bottom-8 inset-x-16 h-12 bg-accent/20 dark:bg-accent/25 blur-3xl rounded-[50%] pointer-events-none -z-10" />

        {/* ===================== LAPTOP SCREEN (LID) ===================== */}
        <div className="relative rounded-t-2xl sm:rounded-t-[28px] p-2.5 sm:p-3 pb-3 bg-gradient-to-b from-[#32363e] via-[#24272e] to-[#1a1c22] border border-white/20 dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.25)] ring-1 ring-black/80">
          
          {/* Top Bezel Camera & Sensors */}
          <div className="relative h-4 sm:h-5 flex items-center justify-center -mt-0.5 mb-1.5 sm:mb-2">
            {/* Camera Housing */}
            <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/60 border border-white/5 shadow-inner">
              {/* Camera Lens */}
              <div className="relative w-2 h-2 rounded-full bg-[#0a0d14] border border-[#2e3440] flex items-center justify-center">
                <div className="w-0.5 h-0.5 rounded-full bg-blue-500/80 shadow-[0_0_2px_#38bdf8]" />
              </div>
              {/* Green indicator dot */}
              <div className="w-1 h-1 rounded-full bg-emerald-500/80 animate-pulse shadow-[0_0_4px_#10b981]" />
            </div>

            {/* Screen Interaction Badge (Top Right) */}
            <div className="absolute right-1 top-0 hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[10px] text-white/70 shadow-sm pointer-events-none">
              <Sparkles className="w-3 h-3 text-accent animate-pulse" />
              <span>3D Fluid Simulation</span>
            </div>
          </div>

          {/* Screen Bezel & Display Area (16:10 Display Aspect Ratio) */}
          <div className="relative w-full aspect-[16/10] rounded-lg sm:rounded-xl overflow-hidden bg-[#05070d] border border-black/90 shadow-[inset_0_0_12px_rgba(0,0,0,0.8)]">
            
            {/* The 3D Fluid Particle Canvas */}
            <FluidParticlesCanvas className="w-full h-full" />

            {/* Realistic Screen Glare / Specular Reflection Gradient */}
            <motion.div
              style={{
                background: `radial-gradient(circle 380px at ${glareX}% ${glareY}%, rgba(255,255,255,0.06), transparent 70%)`,
              }}
              className="absolute inset-0 pointer-events-none z-10"
            />

            {/* Glass Corner Highlights */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.04] pointer-events-none z-10" />

            {/* Bottom-left Interactive Cue overlay inside screen */}
            <div className="absolute bottom-2.5 left-2.5 z-20 pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] text-foreground/80 shadow-md">
              <Move className="w-3 h-3 text-accent shrink-0 animate-bounce" />
              <span className="font-medium tracking-tight">Swirl with cursor</span>
            </div>
          </div>
        </div>

        {/* ===================== LAPTOP HINGE & RECESSED GROOVE ===================== */}
        <div className="relative h-2 sm:h-2.5 bg-gradient-to-b from-[#181a20] to-[#121317] border-x border-[#2d3038] shadow-inner flex justify-center items-center">
          {/* Centered Hinge Recess */}
          <div className="w-24 sm:w-32 h-1 bg-black/80 rounded-full shadow-inner" />
        </div>

        {/* ===================== LAPTOP BASE / LOWER CHASSIS ===================== */}
        <div className="relative">
          {/* Top Surface of Lower Chassis (Keyboard/Trackpad Deck Perspective) */}
          <div className="h-3 sm:h-3.5 bg-gradient-to-b from-[#2b2e36] via-[#23262d] to-[#1c1e24] border-x border-t border-white/20 dark:border-white/10 rounded-b-xs shadow-[0_2px_4px_rgba(0,0,0,0.4)] flex justify-center items-start">
            {/* Subtle thumb notch / opening groove */}
            <div className="w-16 sm:w-20 h-1 sm:h-1.5 rounded-b-md bg-[#13151a] border-x border-b border-white/10 shadow-inner -mt-px" />
          </div>

          {/* Chamfered Aluminum Front Lip & Base Plate */}
          <div className="h-2 sm:h-2.5 rounded-b-xl sm:rounded-b-2xl bg-gradient-to-b from-[#1e2026] to-[#14151a] border border-white/15 dark:border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.6)] flex items-center justify-between px-6 sm:px-10">
            {/* Left Edge Chamfer Highlight */}
            <div className="w-4 h-0.5 rounded-full bg-white/20" />
            {/* Center Thumb Indent Lip */}
            <div className="w-14 sm:w-16 h-0.5 rounded-full bg-white/30" />
            {/* Right Edge Chamfer Highlight */}
            <div className="w-4 h-0.5 rounded-full bg-white/20" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
