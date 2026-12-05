"use client";

import React, { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, Calendar, FolderCheck, TrendingUp, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import Counter from "@/components/counter";
import companyMetrics from "@/lib/metrics/companyMetrics.json";
import { cn } from "@/lib/utils";
import { Link } from "@/navigation";

export default function CompanyMetricsBand() {
  const tStats = useTranslations("Stats");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const gridRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const hlXTo = useRef<gsap.QuickToFunc | null>(null);
  const hlYTo = useRef<gsap.QuickToFunc | null>(null);
  const hlWTo = useRef<gsap.QuickToFunc | null>(null);
  const hlHTo = useRef<gsap.QuickToFunc | null>(null);
  const hlOpacityTo = useRef<gsap.QuickToFunc | null>(null);

  const overview = companyMetrics.companyOverview;
  const growth = companyMetrics.growthMetrics;

  const secondaryMetrics = [
    {
      key: "experience",
      value: overview.yearsInBusiness,
      suffix: "+",
      label: tStats("experience"),
      detail: tStats("experienceDetail", { count: overview.countriesServed }),
      icon: Calendar,
    },
    {
      key: "satisfaction",
      value: overview.clientSatisfactionRate,
      suffix: "%",
      label: tStats("satisfaction"),
      detail: tStats("satisfactionDetail", { count: growth.clientRetentionRate }),
      icon: Users,
    },
    {
      key: "roi",
      value: overview.averageRoi,
      suffix: "%",
      label: tStats("roi"),
      detail: tStats("roiDetail", { count: growth.yearlyGrowthRate }),
      icon: TrendingUp,
    },
  ] as const;

  const moveHighlight = useCallback((cardEl: HTMLElement | null, immediate = false) => {
    const gridEl = gridRef.current;
    const hlEl = highlightRef.current;
    if (!gridEl || !hlEl) return;

    if (!cardEl) {
      if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(hlEl, { opacity: 0 });
      } else {
        hlOpacityTo.current?.(0);
      }
      return;
    }

    const gridRect = gridEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const x = cardRect.left - gridRect.left;
    const y = cardRect.top - gridRect.top;

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(hlEl, {
        x,
        y,
        width: cardRect.width,
        height: cardRect.height,
        opacity: 1,
      });
      return;
    }

    hlXTo.current?.(x);
    hlYTo.current?.(y);
    hlWTo.current?.(cardRect.width);
    hlHTo.current?.(cardRect.height);
    hlOpacityTo.current?.(1);
  }, []);

  useEffect(() => {
    const gridEl = gridRef.current;
    const hlEl = highlightRef.current;
    if (!gridEl || !hlEl) return;

    const ctx = gsap.context(() => {
      hlXTo.current = gsap.quickTo(hlEl, "x", { duration: 0.24, ease: "power3.out" });
      hlYTo.current = gsap.quickTo(hlEl, "y", { duration: 0.24, ease: "power3.out" });
      hlWTo.current = gsap.quickTo(hlEl, "width", { duration: 0.22, ease: "power3.out" });
      hlHTo.current = gsap.quickTo(hlEl, "height", { duration: 0.22, ease: "power3.out" });
      hlOpacityTo.current = gsap.quickTo(hlEl, "opacity", { duration: 0.16, ease: "power2.out" });
    }, gridEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={gridRef}
      onMouseLeave={() => moveHighlight(null)}
      className="relative grid grid-cols-1 items-stretch gap-3.5 sm:grid-cols-3 lg:grid-cols-12 lg:gap-4"
    >
      {/* Shared GSAP Gliding Hover Highlight Plane (LTR & RTL safe) */}
      <div
        ref={highlightRef}
        aria-hidden="true"
        style={{ left: 0, top: 0 }}
        className="pointer-events-none absolute z-0 rounded-2xl bg-card shadow-md ring-1 ring-accent/25 opacity-0 will-change-transform"
      />

      {/* Flagship Proof Card -> Direct Portfolio Gateway */}
      <Link
        href="/portfolio"
        onMouseEnter={(e) => moveHighlight(e.currentTarget)}
        onFocus={(e) => moveHighlight(e.currentTarget)}
        className="group relative z-10 flex flex-col justify-between rounded-2xl bg-card/85 p-6 shadow-xs transition-colors duration-200 hover:bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:col-span-3 lg:col-span-5 lg:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent-ink transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground">
            <FolderCheck className="h-5 w-5" strokeWidth={1.65} aria-hidden="true" />
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-ink transition-colors group-hover:text-foreground">
            <span>{tStats("portfolioCta")}</span>
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                isRtl && "-scale-x-100 group-hover:-translate-x-0.5"
              )}
            />
          </span>
        </div>

        <div className="mt-6">
          <div className="font-headline text-5xl font-light tracking-tight text-foreground tabular-nums sm:text-[3.25rem]">
            <Counter from={0} to={overview.projectsCompleted} suffix="+" />
          </div>
          <p className="mt-2 text-base font-medium text-foreground">
            {tStats("portfolio")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums sm:text-sm">
            {tStats("portfolioDetail", { count: growth.projectsPerMonth })}
          </p>
        </div>
      </Link>

      {/* Companion Proof Trio */}
      <div className="contents sm:col-span-3 sm:grid sm:grid-cols-3 sm:gap-3.5 lg:col-span-7 lg:gap-4">
        {secondaryMetrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.key}
              onMouseEnter={(e) => moveHighlight(e.currentTarget)}
              className="group relative z-10 flex flex-col justify-between rounded-2xl bg-card/75 p-5 shadow-xs transition-colors duration-200 hover:bg-transparent sm:p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/80 text-accent-ink transition-colors duration-200 group-hover:bg-accent/15">
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </div>

              <div className="mt-6">
                <div className="font-headline text-3xl font-light tracking-tight text-foreground tabular-nums xl:text-4xl">
                  <Counter from={0} to={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-2 text-sm font-medium text-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {metric.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
