"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  ChartContainer,
} from "@/components/ui/chart";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";

type ChartType = "line" | "area";

interface TrendChartProps {
  data: Array<{
    name: string;
    [key: string]: number | string;
  }>;
  dataKey: string;
  title?: string;
  type?: ChartType;
  height?: number | string;
  color?: string;
  className?: string;
}

export const TrendChart = ({
  data,
  dataKey,
  title,
  type = "line",
  height = 250,
  color = "hsl(var(--chart-1))",
  className = "",
}: TrendChartProps) => {
  return (
    <div className={cn(className)}>
      {title && (
        <h3 className="text-lg font-semibold mb-4">
          {title}
        </h3>
      )}
      <ChartContainer
        className="w-full"
        config={{
          [dataKey]: {
            label: title || dataKey.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()),
            color: color,
          },
        }}
      >
        {typeof height === "number" ? (
          <div style={{ height: `${height}px` }}>
            {type === "line" ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
              </LineChart>
            ) : (
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={0.6} />
              </AreaChart>
            )}
          </div>
        ) : (
          <ResponsiveContainer>
            {type === "line" ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} />
              </LineChart>
            ) : (
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ count: 5 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey={dataKey} stroke={color} fillOpacity={0.6} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        )}
      </ChartContainer>
    </div>
  );
};