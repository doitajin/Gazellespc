"use client";

import React from "react";
import type { IndustryCategoryId } from "@/lib/industry-categories";
import { cn } from "@/lib/utils";

type MotifCategory = Exclude<IndustryCategoryId, "all">;

interface SectorCategoryMotifProps {
  category: MotifCategory;
  className?: string;
}

/**
 * Subtle geometric architectural backdrop motifs keyed to each industry category.
 * Uses theme-aware currentColor opacity so dark and light modes stay balanced.
 */
export function SectorCategoryMotif({ category, className }: SectorCategoryMotifProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 128"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={cn(
        "pointer-events-none h-full w-full select-none text-foreground/[0.08] dark:text-foreground/[0.1]",
        className
      )}
    >
      {category === "energy-industry" && (
        <g>
          {/* Isometric structural truss & precision axis grid */}
          <path
            d="M0 96 L96 40 L192 96 L288 40 L360 82"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M0 116 L96 60 L192 116 L288 60 L360 102"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <path
            d="M96 0 V128 M192 0 V128 M288 0 V128"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.55"
          />
          <circle cx="96" cy="40" r="3" className="fill-accent/40" />
          <circle cx="192" cy="96" r="3" className="fill-accent/40" />
          <circle cx="288" cy="40" r="3" className="fill-accent/40" />
        </g>
      )}

      {category === "commerce-lifestyle" && (
        <g>
          {/* Layered architectural pavilion arches & spatial horizon */}
          <path
            d="M44 128 V68 C44 38 72 16 104 16 C136 16 164 38 164 68 V128"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M128 128 V76 C128 48 154 28 184 28 C214 28 240 48 240 76 V128"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <path
            d="M208 128 V62 C208 32 238 12 272 12 C306 12 336 32 336 62 V128"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="272" cy="44" r="3" className="fill-accent/40" />
          <circle cx="104" cy="48" r="2.5" className="fill-accent/30" />
        </g>
      )}

      {category === "tech-finance" && (
        <g>
          {/* Orthogonal precision node lattice */}
          <rect x="44" y="20" width="76" height="76" rx="10" stroke="currentColor" strokeWidth="1" />
          <rect x="142" y="34" width="76" height="76" rx="10" stroke="currentColor" strokeWidth="1" opacity="0.7" />
          <rect x="240" y="16" width="76" height="76" rx="10" stroke="currentColor" strokeWidth="1" />
          <path
            d="M120 58 H142 M218 72 H240 M82 20 V0 M278 92 V128"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="120" cy="58" r="3" className="fill-accent/45" />
          <circle cx="240" cy="72" r="3" className="fill-accent/45" />
        </g>
      )}

      {category === "health-education" && (
        <g>
          {/* Concentric precision harmonic arcs */}
          <circle cx="268" cy="64" r="24" stroke="currentColor" strokeWidth="1" />
          <circle cx="268" cy="64" r="46" stroke="currentColor" strokeWidth="1" opacity="0.75" />
          <circle cx="268" cy="64" r="68" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" opacity="0.55" />
          <path d="M16 64 H196 M268 4 V124" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />
          <circle cx="268" cy="64" r="3.5" className="fill-accent/45" />
          <circle cx="172" cy="64" r="2.5" className="fill-accent/35" />
        </g>
      )}
    </svg>
  );
}
