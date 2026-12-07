"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, RotateCcw, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { SectorCategoryMotif } from "@/components/industries/sector-category-motif";
import { Button } from "@/components/ui/button";
import { useAutoCycle } from "@/hooks/use-auto-cycle";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import { event } from "@/lib/analytics-events";
import { industries } from "@/lib/industries";
import {
  INDUSTRY_CATEGORY_IDS,
  INDUSTRY_METADATA,
  isIndustryCategoryId,
  type IndustryCategoryId,
} from "@/lib/industry-categories";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/navigation";

const INDUSTRY_CYCLE_MS = 4000;

export interface IndustryCapabilityItem {
  title: string;
  description: string;
}

export interface ExplorerLabels {
  filterGroupLabel: string;
  categories: Record<IndustryCategoryId, string>;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  resultCount: (count: number, total: number) => string;
  resetFilters: string;
  noResultsTitle: string;
  noResultsHint: string;
  spotlightLabel: string;
  requestQuote: string;
  exploreLabel: string;
}

interface IndustriesBentoExplorerProps {
  labels: ExplorerLabels;
  urlSync?: boolean;
  analyticsContext?: "homepage" | "industries-page";
}

interface ResolvedIndustryEntry {
  slug: string;
  href: string;
  title: string;
  shortDescription: string;
  tag: string;
  category: Exclude<IndustryCategoryId, "all">;
  categoryLabel: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  capabilities: IndustryCapabilityItem[];
}

function isWideBentoTile(index: number, total: number): boolean {
  if (total === 1) return true;
  if (total === 2 || total === 4) return false;
  if (total % 2 === 1) return index === 0;
  return index === 0 || index === 5;
}

export default function IndustriesBentoExplorer({
  labels,
  urlSync = false,
  analyticsContext = "homepage",
}: IndustriesBentoExplorerProps) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const pathname = usePathname();
  const tIndustries = useTranslations("Industries");
  const { onOpen: openQuoteModal } = useQuoteModal();

  const [selectedCategory, setSelectedCategory] = useState<IndustryCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>(industries[0]?.slug ?? "");

  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const gridHighlightRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLElement>(null);
  const tileRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const tabProgressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sectorStepRef = useRef(0);

  const hasEnteredRef = useRef(false);
  const hasAnimatedFilterRef = useRef(false);
  const prevSpotlightSlugRef = useRef<string | null>(null);

  const hlXTo = useRef<gsap.QuickToFunc | null>(null);
  const hlYTo = useRef<gsap.QuickToFunc | null>(null);
  const hlWTo = useRef<gsap.QuickToFunc | null>(null);
  const hlHTo = useRef<gsap.QuickToFunc | null>(null);
  const hlOpacityTo = useRef<gsap.QuickToFunc | null>(null);

  // Build fully localized entries from message bundles + static definitions
  const entries = useMemo<ResolvedIndustryEntry[]>(() => {
    return industries.map((industry) => {
      const category = INDUSTRY_METADATA[industry.slug]?.category ?? "energy-industry";
      let capabilities: IndustryCapabilityItem[] = [];
      try {
        const raw = tIndustries.raw(`${industry.slug}.whyGazelle.items`);
        if (Array.isArray(raw)) {
          capabilities = raw.slice(0, 4).map((item: { title?: string; description?: string }) => ({
            title: String(item?.title ?? ""),
            description: String(item?.description ?? ""),
          }));
        }
      } catch {
        capabilities = [];
      }

      return {
        slug: industry.slug,
        href: `/industries/${isRtl ? industry.arabicSlug : industry.slug}`,
        title: tIndustries(`${industry.slug}.title`),
        shortDescription: tIndustries(`${industry.slug}.shortDescription`),
        tag: tIndustries(`tags.${industry.slug}`),
        category,
        categoryLabel: labels.categories[category],
        icon: industry.icon,
        capabilities,
      };
    });
  }, [isRtl, labels.categories, tIndustries]);

  // Apply URL query parameters cleanly post-hydration on /industries
  useEffect(() => {
    if (!urlSync) return;
    const params = new URLSearchParams(window.location.search);
    const sector = params.get("sector");
    const q = params.get("q");
    if (isIndustryCategoryId(sector)) setSelectedCategory(sector);
    if (q) setSearchQuery(q);
  }, [urlSync]);

  const syncUrl = useCallback(
    (nextCategory: IndustryCategoryId, nextQuery: string) => {
      if (!urlSync) return;
      const params = new URLSearchParams();
      if (nextCategory !== "all") params.set("sector", nextCategory);
      if (nextQuery.trim()) params.set("q", nextQuery.trim());
      const qs = params.toString();
      window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname, urlSync]
  );

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (selectedCategory !== "all" && entry.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.shortDescription.toLowerCase().includes(q) ||
        entry.tag.toLowerCase().includes(q) ||
        entry.capabilities.some(
          (cap) =>
            cap.title.toLowerCase().includes(q) || cap.description.toLowerCase().includes(q)
        )
      );
    });
  }, [entries, selectedCategory, searchQuery]);

  // Keep spotlight active entry synced cleanly if current selection gets filtered out
  const activeEntry = useMemo(() => {
    if (filteredEntries.length === 0) return null;
    return filteredEntries.find((entry) => entry.slug === activeSlug) ?? filteredEntries[0];
  }, [activeSlug, filteredEntries]);

  const isFiltered = selectedCategory !== "all" || searchQuery.trim().length > 0;

  const autoCycle = useAutoCycle<HTMLDivElement>({
    intervalMs: INDUSTRY_CYCLE_MS,
    enabled: searchQuery.trim().length === 0 && filteredEntries.length > 0,
    onTick: () => {
      if (filteredEntries.length === 0) return;
      const maxStepsInCategory = Math.min(2, filteredEntries.length - 1);

      if (sectorStepRef.current < maxStepsInCategory) {
        const currentIdx = filteredEntries.findIndex((entry) => entry.slug === activeEntry?.slug);
        const nextIdx = currentIdx >= 0 ? (currentIdx + 1) % filteredEntries.length : 0;
        const nextEntry = filteredEntries[nextIdx];
        if (nextEntry) {
          sectorStepRef.current += 1;
          setActiveSlug(nextEntry.slug);
          return;
        }
      }

      sectorStepRef.current = 0;
      const catIdx = INDUSTRY_CATEGORY_IDS.indexOf(selectedCategory);
      const nextCat = INDUSTRY_CATEGORY_IDS[(catIdx + 1) % INDUSTRY_CATEGORY_IDS.length];
      setSelectedCategory(nextCat);
    },
  });

  const handleCategoryChange = (category: IndustryCategoryId) => {
    autoCycle.markManualInteraction();
    sectorStepRef.current = 0;
    setSelectedCategory(category);
    syncUrl(category, searchQuery);
  };

  const handleQueryChange = (value: string) => {
    autoCycle.markManualInteraction();
    sectorStepRef.current = 0;
    setSearchQuery(value);
    syncUrl(selectedCategory, value);
  };

  const handleReset = () => {
    sectorStepRef.current = 0;
    setSelectedCategory("all");
    setSearchQuery("");
    syncUrl("all", "");
  };

  // Move floating GSAP highlight plane seamlessly under hovered/focused bento tile (LTR & RTL safe)
  const moveGridHighlight = useCallback((tileEl: HTMLElement | null, immediate = false) => {
    const gridEl = gridRef.current;
    const hlEl = gridHighlightRef.current;
    if (!gridEl || !hlEl) return;

    if (!tileEl) {
      if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(hlEl, { opacity: 0 });
      } else {
        hlOpacityTo.current?.(0);
      }
      return;
    }

    const gridRect = gridEl.getBoundingClientRect();
    const tileRect = tileEl.getBoundingClientRect();
    const x = tileRect.left - gridRect.left;
    const y = tileRect.top - gridRect.top;

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(hlEl, {
        x,
        y,
        width: tileRect.width,
        height: tileRect.height,
        opacity: 1,
      });
      return;
    }

    hlXTo.current?.(x);
    hlYTo.current?.(y);
    hlWTo.current?.(tileRect.width);
    hlHTo.current?.(tileRect.height);
    hlOpacityTo.current?.(1);
  }, []);

  // Initialize GSAP quickTo hover highlight tracker
  useEffect(() => {
    const gridEl = gridRef.current;
    const hlEl = gridHighlightRef.current;
    if (!gridEl || !hlEl) return;

    const ctx = gsap.context(() => {
      hlXTo.current = gsap.quickTo(hlEl, "x", { duration: 0.24, ease: "power3.out" });
      hlYTo.current = gsap.quickTo(hlEl, "y", { duration: 0.24, ease: "power3.out" });
      hlWTo.current = gsap.quickTo(hlEl, "width", { duration: 0.22, ease: "power3.out" });
      hlHTo.current = gsap.quickTo(hlEl, "height", { duration: 0.22, ease: "power3.out" });
      hlOpacityTo.current = gsap.quickTo(hlEl, "opacity", { duration: 0.16, ease: "power2.out" });
    }, gridEl);

    return () => ctx.revert();
  }, [filteredEntries.length]);

  // Clear floating hover shadow cleanly when filters change
  useEffect(() => {
    moveGridHighlight(null, true);
  }, [selectedCategory, searchQuery, moveGridHighlight]);

  // Glide highlight onto spotlighted sector when auto-cycling advances
  useEffect(() => {
    if (!autoCycle.isRunning || !activeEntry) return;
    const rafId = window.requestAnimationFrame(() => {
      const targetTile = tileRefs.current[activeEntry.slug] ?? null;
      moveGridHighlight(targetTile);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [activeEntry, selectedCategory, autoCycle.isRunning, moveGridHighlight]);

  // Animate thin bottom-edge progress sweep on active category tab during automatic cycling
  useEffect(() => {
    const activeCatIdx = INDUSTRY_CATEGORY_IDS.indexOf(selectedCategory);
    tabProgressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      if (!autoCycle.isRunning || idx !== activeCatIdx) {
        gsap.killTweensOf(bar);
        gsap.set(bar, { scaleX: 0 });
      }
    });

    const activeBar = tabProgressRefs.current[activeCatIdx];
    if (!autoCycle.isRunning || !activeBar) return;

    const tween = gsap.fromTo(
      activeBar,
      { scaleX: 0 },
      { scaleX: 1, duration: INDUSTRY_CYCLE_MS / 1000, ease: "none" }
    );
    return () => {
      tween.kill();
    };
  }, [selectedCategory, activeEntry?.slug, autoCycle.isRunning]);

  // One-shot GSAP scroll-triggered entrance cascade
  useEffect(() => {
    const root = rootRef.current;
    if (!root || hasEnteredRef.current) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasEnteredRef.current = true;
      return;
    }

    let enterCtx: gsap.Context | null = null;

    const observer = new IntersectionObserver(
      (entriesList) => {
        if (!entriesList.some((entry) => entry.isIntersecting) || hasEnteredRef.current) return;
        hasEnteredRef.current = true;
        observer.disconnect();

        enterCtx = gsap.context(() => {
          gsap.fromTo(
            "[data-bento-tile]",
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.38,
              stagger: { amount: 0.22, from: "start" },
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          if (spotlightRef.current) {
            gsap.fromTo(
              spotlightRef.current,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.36,
                delay: 0.08,
                ease: "power2.out",
                clearProps: "opacity",
              }
            );
          }
        }, root);
      },
      { threshold: 0.08 }
    );

    observer.observe(root);
    return () => {
      observer.disconnect();
      enterCtx?.revert();
    };
  }, []);

  // Fast <= 220ms GSAP cascade on category filter switch
  useEffect(() => {
    if (!hasAnimatedFilterRef.current) {
      hasAnimatedFilterRef.current = true;
      return;
    }
    const grid = gridRef.current;
    if (!grid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-bento-tile]",
        { opacity: 0.3, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: { amount: 0.1, from: "start" },
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, grid);

    return () => ctx.revert();
  }, [selectedCategory]);

  // Smooth GSAP cross-transition inside Live Sector Spotlight when active sector changes
  useEffect(() => {
    const nextSlug = activeEntry?.slug ?? null;
    if (!prevSpotlightSlugRef.current) {
      prevSpotlightSlugRef.current = nextSlug;
      return;
    }
    if (!nextSlug || prevSpotlightSlugRef.current === nextSlug) return;
    prevSpotlightSlugRef.current = nextSlug;

    const panel = spotlightRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-spotlight-motif]",
        { opacity: 0.55, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.22, ease: "power2.out", clearProps: "transform" }
      );
      gsap.fromTo(
        "[data-spotlight-copy]",
        { opacity: 0.45, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.025,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, panel);

    return () => ctx.revert();
  }, [activeEntry?.slug]);

  const handleTileEngage = (tileEl: HTMLElement, slug: string) => {
    setActiveSlug(slug);
    moveGridHighlight(tileEl);
  };

  const handleSpotlightQuote = () => {
    autoCycle.markManualInteraction();
    openQuoteModal();
    event({
      action: "click_quote",
      category: analyticsContext,
      label: `Industry Spotlight: ${activeEntry?.title ?? "Sector"}`,
    });
  };

  const setCombinedRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      autoCycle.containerRef.current = node;
    },
    [autoCycle.containerRef]
  );

  return (
    <div
      ref={setCombinedRootRef}
      {...autoCycle.containerProps}
      className="space-y-5"
    >
      {/* Control Bar: Segmented Category Tabs + Instant Search */}
      <div className="flex flex-col items-stretch justify-between gap-3 rounded-xl bg-secondary/45 p-2 sm:p-2.5 lg:flex-row lg:items-center">
        <div
          role="group"
          aria-label={labels.filterGroupLabel}
          className="flex flex-wrap items-center gap-1.5"
        >
          {INDUSTRY_CATEGORY_IDS.map((catId, catIdx) => {
            const isActive = selectedCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleCategoryChange(catId)}
                className={cn(
                  "relative cursor-pointer overflow-hidden whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-card/85 hover:text-foreground"
                )}
              >
                <span>{labels.categories[catId]}</span>
                <span
                  ref={(el) => {
                    tabProgressRefs.current[catIdx] = el;
                  }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-start scale-x-0 bg-accent"
                />
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 xl:w-80">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-3.5 flex items-center text-muted-foreground"
          >
            <Search className="h-4 w-4" />
          </div>
          <input
            type="text"
            aria-label={labels.searchLabel}
            autoComplete="off"
            value={searchQuery}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-lg bg-card py-2 pe-9 ps-10 text-xs text-foreground shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label={labels.clearSearch}
              className="absolute inset-y-0 end-2 flex items-center px-1.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Match Count & Filter Reset Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p aria-live="polite" className="text-xs font-medium tabular-nums text-muted-foreground sm:text-sm">
          {labels.resultCount(filteredEntries.length, entries.length)}
        </p>
        {isFiltered && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-accent-ink transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels.resetFilters}</span>
          </button>
        )}
      </div>

      {/* Main Split Workspace: Asymmetric Bento Matrix + Live Sector Spotlight */}
      {filteredEntries.length > 0 && activeEntry ? (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 xl:gap-6">
          {/* Live Sector Spotlight Showcase */}
          <aside
            ref={spotlightRef}
            aria-label={activeEntry.title}
            className="order-1 rounded-2xl bg-card p-5 shadow-sm sm:p-6 lg:sticky lg:top-28 lg:self-start lg:order-2 lg:col-span-5"
          >
            {/* Subtle Architectural Category Motif Stage */}
            <div
              data-spotlight-motif
              className="relative mb-5 flex h-28 w-full items-center justify-between overflow-hidden rounded-xl bg-secondary/50 px-5 will-change-transform"
            >
              <SectorCategoryMotif
                category={activeEntry.category}
                className="absolute inset-0 h-full w-full"
              />
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-background text-accent-ink shadow-sm">
                <activeEntry.icon className="h-6 w-6" strokeWidth={1.65} />
              </div>
              <span className="relative z-10 max-w-[60%] truncate text-xs font-medium text-muted-foreground">
                {activeEntry.categoryLabel}
              </span>
            </div>

            {/* Unboxed Metadata */}
            <div
              data-spotlight-copy
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-accent-ink"
            >
              <span>{activeEntry.categoryLabel}</span>
              {activeEntry.tag && (
                <>
                  <span aria-hidden="true" className="text-muted-foreground/60">
                    ·
                  </span>
                  <span className="text-muted-foreground">{activeEntry.tag}</span>
                </>
              )}
            </div>

            {/* Sector Title & Pitch */}
            <h3
              data-spotlight-copy
              className="mt-2 text-balance font-headline text-xl font-light leading-snug tracking-tight text-foreground sm:text-2xl"
            >
              {activeEntry.title}
            </h3>

            <p
              data-spotlight-copy
              className="mt-2 text-sm leading-relaxed text-muted-foreground"
            >
              {activeEntry.shortDescription}
            </p>

            {/* Localized Sector Capability Highlights */}
            {activeEntry.capabilities.length > 0 && (
              <div data-spotlight-copy className="mt-5">
                <p className="mb-2.5 text-xs font-medium text-accent-ink">
                  {labels.spotlightLabel}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {activeEntry.capabilities.map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-xl bg-secondary/45 p-3"
                    >
                      <p className="text-xs font-semibold leading-snug text-foreground">
                        {cap.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted-foreground">
                        {cap.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Direct Conversion Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button
                type="button"
                onClick={handleSpotlightQuote}
                className="h-10 rounded-lg px-4 text-xs font-medium whitespace-nowrap shrink-0 sm:text-sm"
              >
                {labels.requestQuote}
              </Button>
              <Button
                variant="outline"
                asChild
                className="group h-10 rounded-lg px-4 text-xs font-medium whitespace-nowrap shrink-0 sm:text-sm"
              >
                <Link href={activeEntry.href}>
                  <span>{labels.exploreLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className={cn(
                      "ms-1.5 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5",
                      isRtl && "rotate-180 group-hover:-translate-x-0.5"
                    )}
                  />
                </Link>
              </Button>
            </div>
          </aside>

          {/* Asymmetric Bento Matrix */}
          <div
            ref={gridRef}
            onMouseLeave={() => {
              if (autoCycle.isRunning && activeEntry) {
                moveGridHighlight(tileRefs.current[activeEntry.slug] ?? null);
              } else {
                moveGridHighlight(null);
              }
            }}
            className="relative order-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:order-1 lg:col-span-7"
          >
            {/* Shared GSAP Gliding Hover Highlight Plane */}
            <div
              ref={gridHighlightRef}
              aria-hidden="true"
              style={{ left: 0, top: 0 }}
              className="pointer-events-none absolute z-0 rounded-xl bg-card shadow-md ring-1 ring-accent/25 opacity-0 will-change-transform"
            />

            {filteredEntries.map((entry, index) => {
              const Icon = entry.icon;
              const isWide = isWideBentoTile(index, filteredEntries.length);
              const isSpotlit = activeEntry.slug === entry.slug;

              return (
                <Link
                  key={entry.slug}
                  ref={(el) => {
                    tileRefs.current[entry.slug] = el;
                  }}
                  href={entry.href}
                  data-bento-tile
                  onMouseEnter={(e) => handleTileEngage(e.currentTarget, entry.slug)}
                  onFocus={(e) => handleTileEngage(e.currentTarget, entry.slug)}
                  className={cn(
                    "group relative z-10 flex flex-col justify-between rounded-xl p-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:p-5",
                    isWide ? "sm:col-span-2 min-h-[136px]" : "min-h-[132px]",
                    isSpotlit
                      ? "bg-card shadow-sm ring-1 ring-accent/25"
                      : "bg-secondary/40 hover:bg-transparent"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors duration-200",
                        isSpotlit
                          ? "bg-accent text-accent-foreground"
                          : "bg-background text-accent-ink shadow-xs group-hover:bg-accent group-hover:text-accent-foreground"
                      )}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </div>

                    <div className="flex min-w-0 items-center gap-2 pt-0.5">
                      {entry.tag && (
                        <span className="truncate text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                          {entry.tag}
                        </span>
                      )}
                      <ArrowUpRight
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink",
                          isRtl && "-scale-x-100 group-hover:-translate-x-0.5",
                          isSpotlit && "text-accent-ink"
                        )}
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3
                      className={cn(
                        "font-headline text-base font-semibold leading-snug tracking-tight transition-colors duration-200",
                        isSpotlit
                          ? "text-accent-ink"
                          : "text-foreground group-hover:text-accent-ink"
                      )}
                    >
                      {entry.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm",
                        isWide ? "line-clamp-2 max-w-2xl" : "line-clamp-2"
                      )}
                    >
                      {entry.shortDescription}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ) : (
        /* Clean Empty State */
        <div className="mx-auto my-8 max-w-md rounded-2xl bg-secondary/40 p-10 text-center">
          <Search aria-hidden="true" className="mx-auto mb-3 h-9 w-9 text-muted-foreground/60" />
          <h3 className="text-base font-semibold text-foreground">{labels.noResultsTitle}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{labels.noResultsHint}</p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="mt-5 gap-1.5 rounded-lg"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{labels.resetFilters}</span>
          </Button>
        </div>
      )}
    </div>
  );
}
