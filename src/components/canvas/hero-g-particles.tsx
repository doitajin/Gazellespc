"use client";

import { useTranslations } from "next-intl";
import { Sparkles } from "lucide-react";
import FluidParticlesCanvas from "./fluid-particles-canvas";
import { HeroVisualPreset } from "./hero-shader-presets";

interface HeroGParticlesProps {
  className?: string;
  preset?: HeroVisualPreset;
  onPresetChange?: (preset: HeroVisualPreset) => void;
  theme?: "light" | "dark";
  isActive?: boolean;
  onShockwave?: (clientX: number, clientY: number) => void;
}

export default function HeroGParticles({
  className = "",
  preset = "sculpt",
  theme = "dark",
  isActive = true,
  onShockwave,
}: HeroGParticlesProps) {
  const t = useTranslations("HomePage.Hero");

  return (
    <div
      className={`relative w-full max-w-[600px] xl:max-w-[660px] mx-auto select-none flex flex-col items-center ${className}`}
    >
      {/* Subtle static ambient aura calibrated for both light and dark modes (zero blur over HUD) */}
      <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(82vw,320px)] sm:w-[420px] h-[min(82vw,320px)] sm:h-[420px] rounded-full bg-radial from-accent/18 via-blue-600/10 to-transparent pointer-events-none -z-10 dark:from-accent/24 dark:via-blue-600/14" />

      {/* Unobstructed 3D Interactive Stage */}
      <div className="relative w-full h-[310px] sm:h-[430px] md:h-[500px] lg:h-[540px] flex items-center justify-center">
        <FluidParticlesCanvas
          mode="letterG"
          preset={preset}
          theme={theme}
          isActive={isActive}
          loadingLabel={t("particleLoading")}
          ariaLabel={t("particleAria")}
          onShockwave={onShockwave}
          className="w-full h-full"
        />
      </div>

      {/* Compact Bilingual Micro-Cue */}
      <div className="relative z-20 mt-2 flex flex-col items-center gap-2 max-w-full px-2">
        <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-card/92 border border-border/70 text-xs text-muted-foreground font-medium whitespace-nowrap max-w-full truncate">
          <Sparkles className="w-3.5 h-3.5 text-accent-ink shrink-0" aria-hidden="true" />
          <span>{t("particleCue")}</span>
        </p>
      </div>
    </div>
  );
}
