"use client";

import HeroShaderBackdrop from "@/components/canvas/hero-shader-backdrop";
import { HeroShockwaveSignal, HeroVisualPreset } from "@/components/canvas/hero-shader-presets";

interface HeroGradientProps {
  className?: string;
  preset?: HeroVisualPreset;
  theme?: "light" | "dark";
  isActive?: boolean;
  shockwave?: HeroShockwaveSignal | null;
}

export default function HeroGradient({
  className = "",
  preset = "sculpt",
  theme = "dark",
  isActive = true,
  shockwave = null,
}: HeroGradientProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Semantic base atmospheric tint visible immediately pre-WebGL and beneath refractive glass */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(59,130,246,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,99,235,0.22),transparent_70%)]" />

      {/* ThreeUI-inspired custom WebGL refractive glass & caustic shader layer */}
      <HeroShaderBackdrop
        preset={preset}
        theme={theme}
        isActive={isActive}
        shockwave={shockwave}
      />

      {/* Subtle architectural dot-matrix grid texture masked around focal area */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(120,119,198,0.11)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black_30%,transparent_80%)] opacity-60" />

      {/* Bottom vignette fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/70 to-transparent" />
    </div>
  );
}
