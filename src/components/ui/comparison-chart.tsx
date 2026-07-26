"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  ChartContainer,
} from "@/components/ui/chart";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

type ChartType = "bar" | "radar";

interface ComparisonChartProps {
  data: Array<{
    name: string;
    [key: string]: number | string;
  }>;
  dataKeys: string[]; // The keys to compare (e.g., ['actual', 'target'])
  title?: string;
  type?: ChartType;
  height?: number | string;
  colors?: string[]; // Array of colors for each data series
  className?: string;
}

export const ComparisonChart = ({
  data,
  dataKeys,
  title,
  type = "bar",
  height = 250,
  colors = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))"],
  className = "",
}: ComparisonChartProps) => {
  // Generate color config for the chart container
  const colorConfig: Record<string, { color: string }> = {};
  dataKeys.forEach((key, index) => {
    colorConfig[key] = {
      color: colors[index % colors.length],
    };
  });

  return (
    <div className={cn(className)}>
      {title && (
        <h3 className="text-lg font-semibold mb-4">
          {title}
        </h3>
      )}
      <ChartContainer
        className="w-full"
        config={colorConfig}
      >
        {typeof height === "number" ? (
          <div style={{ height: `${height}px` }}>
            {type === "bar" ? (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                {dataKeys.map((key, index) => (
                  <Bar
                    key={key}
                    dataKey={key}
                    stroke={colors[index % colors.length]}
                    fillOpacity={0.8}
                  />
                ))}
              </BarChart>
            ) : (
              <RadarChart data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis />
                <Tooltip />
                <Legend />
                {dataKeys.map((key, index) => (
                  <Radar
                    key={key}
                    dataKey={key}
                    stroke={colors[index % colors.length]}
                    fillOpacity={0.6}
                  />
                ))}
              </RadarChart>
            )}
          </div>
        ) : (
          <ResponsiveContainer>
            {type === "bar" ? (
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                {dataKeys.map((key, index) => (
                  <Bar
                    key={key}
                    dataKey={key}
                    stroke={colors[index % colors.length]}
                    fillOpacity={0.8}
                  />
                ))}
              </BarChart>
            ) : (
              <RadarChart data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="name" />
                <PolarRadiusAxis />
                <Tooltip />
                <Legend />
                {dataKeys.map((key, index) => (
                  <Radar
                    key={key}
                    dataKey={key}
                    stroke={colors[index % colors.length]}
                    fillOpacity={0.6}
                  />
                ))}
              </RadarChart>
            )}
          </ResponsiveContainer>
        )}
      </ChartContainer>
    </div>
  );
};