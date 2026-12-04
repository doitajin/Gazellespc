"use client";

import { useTranslations } from "next-intl";
import { Layers, Sparkles, Waves } from "lucide-react";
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

const PRESET_OPTIONS: Array<{
  id: HeroVisualPreset;
  icon: typeof Layers;
}> = [
  { id: "sculpt", icon: Layers },
  { id: "refractive", icon: Sparkles },
  { id: "pulse", icon: Waves },
];

export default function HeroGParticles({
  className = "",
  preset = "sculpt",
  onPresetChange,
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

      {/* Compact Bottom Control Dock & Bilingual Micro-Cue (solid translucent RGBA — no backdrop-blur over WebGL, no pulsating dots) */}
      <div className="relative z-20 mt-2 flex flex-col items-center gap-2 max-w-full px-2">
        {onPresetChange && (
          <div
            role="group"
            aria-label={t("shaderPresets.label")}
            className="inline-flex items-center gap-1 rounded-xl bg-card/95 border border-border/80 p-1 shadow-sm max-w-full overflow-x-auto scrollbar-none"
          >
            {PRESET_OPTIONS.map(({ id, icon: Icon }) => {
              const isSelected = preset === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onPresetChange(id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(`shaderPresets.${id}`)}</span>
                </button>
              );
            })}
          </div>
        )}

        <p className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-card/92 border border-border/70 text-xs text-muted-foreground font-medium whitespace-nowrap max-w-full truncate">
          <Sparkles className="w-3.5 h-3.5 text-accent-ink shrink-0" aria-hidden="true" />
          <span>{t("particleCue")}</span>
        </p>
      </div>
    </div>
  );
}
