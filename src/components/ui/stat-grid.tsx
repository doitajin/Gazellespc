"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { MetricCard } from "./metric-card";

interface StatGridProps {
  metrics: Array<{
    value: string | number;
    label: string;
    prefix?: string;
    suffix?: string;
    icon?: React.ComponentType<{ className?: string; strokeWidth?: number }> | React.ReactNode;
    accent?: "accent" | "teal" | "amber" | "coral";
    colorScheme?: "blue" | "purple" | "green" | "red" | "orange";
    trend?: "up" | "down" | "neutral";
    trendValue?: string | number;
  }>;
  columns?: number;
  className?: string;
}

const StatGrid = ({
  metrics,
  columns = 4,
  className = "",
}: StatGridProps) => {
  return (
    <div className={cn(
      "grid gap-6",
      "grid-cols-1 sm:grid-cols-2",
      columns === 4 ? "lg:grid-cols-4" : columns === 3 ? "lg:grid-cols-3" : `lg:grid-cols-${columns}`,
      className
    )}>
      {metrics.map((metric, index) => (
        <MetricCard
          key={index}
          value={metric.value}
          label={metric.label}
          prefix={metric.prefix}
          suffix={metric.suffix}
          icon={metric.icon}
          accent={metric.accent}
          colorScheme={metric.colorScheme}
        />
      ))}
    </div>
  );
};

export default StatGrid;
