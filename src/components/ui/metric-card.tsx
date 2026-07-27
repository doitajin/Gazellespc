"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import Counter from "@/components/counter";

type AccentVariant = "accent" | "teal" | "amber" | "coral";
type LegacyColorScheme = "blue" | "purple" | "green" | "red" | "orange";

interface MetricCardProps {
  value: string | number;
  label: string;
  prefix?: string;
  suffix?: string;
  icon?: React.ComponentType<{ className?: string; strokeWidth?: number }> | React.ReactNode;
  accent?: AccentVariant;
  colorScheme?: LegacyColorScheme;
  className?: string;
}

const accentStyles: Record<AccentVariant, { iconBg: string; iconText: string; divider: string }> = {
  accent: {
    iconBg: "bg-accent/10",
    iconText: "text-accent",
    divider: "via-accent/30",
  },
  teal: {
    iconBg: "bg-chart-2/10",
    iconText: "text-chart-2",
    divider: "via-chart-2/30",
  },
  amber: {
    iconBg: "bg-chart-4/10",
    iconText: "text-chart-4",
    divider: "via-chart-4/30",
  },
  coral: {
    iconBg: "bg-chart-1/10",
    iconText: "text-chart-1",
    divider: "via-chart-1/30",
  },
};

const legacyColorMap: Record<LegacyColorScheme, { iconBg: string; iconText: string; divider: string }> = {
  blue: { iconBg: "bg-accent/10", iconText: "text-accent", divider: "via-accent/30" },
  purple: { iconBg: "bg-chart-5/10", iconText: "text-chart-5", divider: "via-chart-5/30" },
  green: { iconBg: "bg-chart-2/10", iconText: "text-chart-2", divider: "via-chart-2/30" },
  red: { iconBg: "bg-chart-1/10", iconText: "text-chart-1", divider: "via-chart-1/30" },
  orange: { iconBg: "bg-chart-4/10", iconText: "text-chart-4", divider: "via-chart-4/30" },
};

export const MetricCard = ({
  value,
  label,
  prefix = "",
  suffix = "",
  icon,
  accent,
  colorScheme,
  className = "",
}: MetricCardProps) => {
  const style = accent
    ? accentStyles[accent]
    : colorScheme
      ? legacyColorMap[colorScheme]
      : accentStyles.accent;

  const isReactElement = React.isValidElement(icon);

  return (
    <div
      className={cn(
        "group relative rounded-2xl p-[1px]",
        "border border-border/10 hover:border-accent/40",
        "bg-card/40 dark:bg-card/20",
        "shadow-[0_1rem_2rem_-1rem_rgba(0,0,0,0.1)] dark:shadow-[0_1rem_2rem_-1rem_black]",
        "hover:shadow-[0_0_20px_2px_hsl(var(--accent)_/_0.12)] dark:hover:shadow-[0_0_20px_2px_hsl(var(--accent)_/_0.08)]",
        "transition-all duration-500 ease-out",
        className
      )}
    >
      <div
        className={cn(
          "rounded-[calc(1rem-1px)] bg-card/30 backdrop-blur-xl p-6 md:p-8",
          "h-full flex flex-col relative z-10"
        )}
      >
        {icon && (
          <div className={cn("w-12 h-12 rounded-full flex items-center justify-center mb-5", style.iconBg)}>
            {isReactElement ? (
              <div className={cn(style.iconText)}>{icon}</div>
            ) : (
              React.createElement(icon as React.ComponentType<{ className?: string; strokeWidth?: number }>, { className: cn("w-5 h-5", style.iconText), strokeWidth: 1.5 })
            )}
          </div>
        )}

        <div className="flex-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground/70 mb-2">
            {label}
          </p>
          <div className="flex items-baseline gap-0.5">
            <span className="text-4xl md:text-5xl font-bold font-headline tracking-tight leading-none text-foreground">
              {typeof value === "number" ? (
                <Counter from={0} to={value} prefix={prefix} suffix={suffix} />
              ) : (
                `${prefix}${value}${suffix}`
              )}
            </span>
          </div>
        </div>

        <div className={cn("mt-6 h-[1px] w-full rounded-full bg-gradient-to-r from-transparent to-transparent", style.divider)} />
      </div>
    </div>
  );
};
