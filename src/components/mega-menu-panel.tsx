"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, LayoutGrid, RotateCcw, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { WhatsappIcon } from "@/components/icons";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import { event } from "@/lib/analytics-events";
import { industries } from "@/lib/industries";
import {
  INDUSTRY_CATEGORY_IDS,
  INDUSTRY_METADATA,
  type IndustryCategoryId,
} from "@/lib/industry-categories";
import {
  SERVICE_CATEGORY_IDS,
  SERVICE_METADATA,
  type ServiceCategoryId,
} from "@/lib/service-categories";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { Link } from "@/navigation";

export interface MegaMenuPanelProps {
  kind: "services" | "industries";
  onCloseMenu: () => void;
}

interface MegaMenuEntry {
  slug: string;
  href: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  tagLabel?: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  imageUrl?: string;
  indexLabel: string;
}

export default function MegaMenuPanel({ kind, onCloseMenu }: MegaMenuPanelProps) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("Header");
  const tServices = useTranslations("Services");
  const tIndustries = useTranslations("Industries");
  const { onOpen: openQuoteModal } = useQuoteModal();

  const rootRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLElement>(null);
  const searchRowRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const gridHighlightRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const hasAnimatedCategoryRef = useRef(false);
  const prevSpotlightSlugRef = useRef<string | null>(null);

  const hlXTo = useRef<gsap.QuickToFunc | null>(null);
  const hlYTo = useRef<gsap.QuickToFunc | null>(null);
  const hlWTo = useRef<gsap.QuickToFunc | null>(null);
  const hlHTo = useRef<gsap.QuickToFunc | null>(null);
  const hlOpacityTo = useRef<gsap.QuickToFunc | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [failedImgSlug, setFailedImgSlug] = useState<string | null>(null);

  const entries = useMemo<MegaMenuEntry[]>(() => {
    if (kind === "services") {
      return services.map((service, index) => {
        const category = SERVICE_METADATA[service.slug]?.category ?? "platforms-commerce";
        return {
          slug: service.slug,
          href: `/services/${isRtl ? service.arabicSlug : service.slug}`,
          title: tServices(`${service.slug}.title`),
          description: tServices(`${service.slug}.shortDescription`),
          category,
          categoryLabel: t(`megaMenu.serviceCategories.${category}`),
          icon: service.icon,
          imageUrl: service.imageUrl,
          indexLabel: String(index + 1).padStart(2, "0"),
        };
      });
    }

    return industries.map((industry, index) => {
      const category = INDUSTRY_METADATA[industry.slug]?.category ?? "energy-industry";
      return {
        slug: industry.slug,
        href: `/industries/${isRtl ? industry.arabicSlug : industry.slug}`,
        title: tIndustries(`${industry.slug}.title`),
        description: tIndustries(`${industry.slug}.shortDescription`),
        category,
        categoryLabel: t(`megaMenu.industryCategories.${category}`),
        tagLabel: tIndustries(`tags.${industry.slug}`),
        icon: industry.icon,
        indexLabel: String(index + 1).padStart(2, "0"),
      };
    });
  }, [kind, isRtl, t, tServices, tIndustries]);

  const categories = useMemo(() => {
    const ids: ReadonlyArray<ServiceCategoryId | IndustryCategoryId> =
      kind === "services" ? SERVICE_CATEGORY_IDS : INDUSTRY_CATEGORY_IDS;

    return ids.map((id) => {
      const count =
        id === "all"
          ? entries.length
          : entries.filter((entry) => entry.category === id).length;
      const label =
        kind === "services"
          ? t(`megaMenu.serviceCategories.${id}`)
          : t(`megaMenu.industryCategories.${id}`);
      return { id, label, count };
    });
  }, [kind, entries, t]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((entry) => {
      if (activeCategory !== "all" && entry.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.categoryLabel.toLowerCase().includes(q) ||
        (entry.tagLabel?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [entries, activeCategory, searchQuery]);

  const spotlightEntry = useMemo(() => {
    if (hoveredSlug) {
      const match = filteredEntries.find((entry) => entry.slug === hoveredSlug);
      if (match) return match;
    }
    return filteredEntries[0] ?? entries[0];
  }, [hoveredSlug, filteredEntries, entries]);

  // Move floating GSAP highlight plane seamlessly under any hovered/focused card
  const moveGridHighlight = useCallback(
    (cardEl: HTMLElement | null, immediate = false) => {
      const gridEl = gridRef.current;
      const hlEl = gridHighlightRef.current;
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
    },
    []
  );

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

  // Hide hover highlight when filter/search hides the hovered card
  useEffect(() => {
    if (!hoveredSlug) {
      moveGridHighlight(null, true);
    }
  }, [hoveredSlug, activeCategory, searchQuery, moveGridHighlight]);

  // GSAP Entrance Timeline Choreography on menu open / Services <-> Industries switch
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dirX = isRtl ? 14 : -14;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      if (railRef.current) {
        tl.fromTo(
          railRef.current,
          { opacity: 0, x: dirX },
          { opacity: 1, x: 0, duration: 0.28, clearProps: "transform" },
          0
        );
      }

      if (searchRowRef.current) {
        tl.fromTo(
          searchRowRef.current,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.24, clearProps: "transform" },
          0.04
        );
      }

      tl.fromTo(
        "[data-mega-card]",
        { opacity: 0, y: 12, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          stagger: { amount: 0.16, from: "start" },
          clearProps: "transform",
        },
        0.06
      );

      if (spotlightRef.current) {
        tl.fromTo(
          spotlightRef.current,
          { opacity: 0, x: -dirX },
          { opacity: 1, x: 0, duration: 0.3, clearProps: "transform" },
          0.08
        );
      }

      if (footerRef.current) {
        tl.fromTo(
          footerRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.24, clearProps: "transform" },
          0.12
        );
      }
    }, container);

    return () => ctx.revert();
  }, [kind, isRtl]);

  // GSAP cascade when switching categories
  useEffect(() => {
    if (!hasAnimatedCategoryRef.current) {
      hasAnimatedCategoryRef.current = true;
      return;
    }
    const container = rootRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-mega-card]",
        { opacity: 0.2, y: 8, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.22,
          stagger: { amount: 0.1, from: "start" },
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activeCategory]);

  // GSAP spotlight preview cross-transition whenever hovered/focused item changes
  useEffect(() => {
    const nextSlug = spotlightEntry?.slug ?? null;
    if (!prevSpotlightSlugRef.current) {
      prevSpotlightSlugRef.current = nextSlug;
      return;
    }
    if (prevSpotlightSlugRef.current === nextSlug) return;
    prevSpotlightSlugRef.current = nextSlug;

    const panel = spotlightRef.current;
    if (!panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-spotlight-media]",
        { opacity: 0.65, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.28, ease: "power2.out", clearProps: "transform" }
      );
      gsap.fromTo(
        "[data-spotlight-copy]",
        { opacity: 0.4, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          stagger: 0.03,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, panel);

    return () => ctx.revert();
  }, [spotlightEntry?.slug]);

  const handleCardHover = (cardEl: HTMLElement, slug: string, entering: boolean) => {
    if (entering) {
      setHoveredSlug(slug);
      moveGridHighlight(cardEl);
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const iconBox = cardEl.querySelector("[data-card-icon]");
    const arrowEl = cardEl.querySelector("[data-card-arrow]");
    const shiftX = isRtl ? -3 : 3;

    if (iconBox) {
      gsap.to(iconBox, {
        scale: entering ? 1.1 : 1,
        y: entering ? -1 : 0,
        duration: entering ? 0.22 : 0.18,
        ease: entering ? "back.out(1.8)" : "power2.out",
        overwrite: "auto",
      });
    }

    if (arrowEl) {
      gsap.to(arrowEl, {
        x: entering ? shiftX : 0,
        opacity: entering ? 1 : 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleReset = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setHoveredSlug(null);
    moveGridHighlight(null, true);
  };

  const handleQuoteClick = () => {
    onCloseMenu();
    openQuoteModal();
    event({
      action: "click_quote",
      category: "mega-menu",
      label: kind === "services" ? "Mega Menu Services CTA" : "Mega Menu Industries CTA",
    });
  };

  const spotlightImgUnavailable =
    !spotlightEntry?.imageUrl || failedImgSlug === spotlightEntry.slug;

  return (
    <div
      ref={rootRef}
      dir={isRtl ? "rtl" : "ltr"}
      className="relative w-[min(calc(100vw-2rem),1140px)] overflow-hidden"
    >
      {/* Optical radial corner sheen over crisp surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_15%_0%,hsl(var(--accent)/0.07),transparent_70%)] dark:bg-[radial-gradient(60%_55%_at_15%_0%,hsl(var(--accent)/0.11),transparent_70%)]"
      />

      <div className="relative grid grid-cols-1 lg:grid-cols-[232px_minmax(0,1fr)_256px] xl:grid-cols-[240px_minmax(0,1fr)_288px]">
        {/* Column 1: Category Rail */}
        <aside
          ref={railRef}
          className="flex flex-col justify-between border-b border-border/60 bg-secondary/25 p-3.5 lg:border-b-0 lg:border-e lg:p-4"
        >
          <div>
            <div className="mb-2.5 flex items-center justify-between px-2">
              <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                {kind === "services"
                  ? t("megaMenu.servicesHeading")
                  : t("megaMenu.industriesHeading")}
              </span>
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {entries.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-1 lg:flex-col">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setHoveredSlug(null);
                    }}
                    onMouseEnter={(e) => {
                      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                      const label = e.currentTarget.querySelector("[data-cat-label]");
                      if (label) {
                        gsap.to(label, {
                          x: isRtl ? -3 : 3,
                          duration: 0.18,
                          ease: "power2.out",
                          overwrite: "auto",
                        });
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                      const label = e.currentTarget.querySelector("[data-cat-label]");
                      if (label) {
                        gsap.to(label, {
                          x: 0,
                          duration: 0.18,
                          ease: "power2.out",
                          overwrite: "auto",
                        });
                      }
                    }}
                    className={cn(
                      "group relative flex min-h-[36px] items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-start text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "bg-background text-foreground shadow-sm border border-border/70"
                        : "text-muted-foreground hover:bg-background/60 hover:text-foreground border border-transparent"
                    )}
                  >
                    <span data-cat-label className="truncate will-change-transform">
                      {cat.label}
                    </span>
                    <span
                      className={cn(
                        "text-[11px] tabular-nums transition-colors",
                        isActive ? "text-accent-ink font-semibold" : "text-muted-foreground/80"
                      )}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {kind === "industries" && (
            <div className="mt-3 border-t border-border/60 pt-3">
              <NavigationMenuLink asChild>
                <Link
                  href="/industries"
                  onClick={onCloseMenu}
                  className="group flex min-h-[38px] items-center justify-between rounded-lg border border-border/70 bg-background/80 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent-ink"
                >
                  <span className="flex items-center gap-2 truncate">
                    <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-accent-ink" />
                    <span className="truncate">{t("allIndustries")}</span>
                  </span>
                  <ArrowRight
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5",
                      isRtl && "rotate-180 group-hover:-translate-x-0.5"
                    )}
                  />
                </Link>
              </NavigationMenuLink>
            </div>
          )}
        </aside>

        {/* Column 2: Instant Search & Full Non-Scrolling Grid */}
        <div className="flex min-w-0 flex-col p-3.5 xl:p-4">
          {/* Search Bar & Count */}
          <div ref={searchRowRef} className="mb-3 flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setHoveredSlug(null);
                }}
                onKeyDown={(e) => {
                  if (e.key !== "Escape") {
                    e.stopPropagation();
                  }
                }}
                placeholder={
                  kind === "services"
                    ? t("megaMenu.searchServicesPlaceholder")
                    : t("megaMenu.searchIndustriesPlaceholder")
                }
                aria-label={
                  kind === "services"
                    ? t("megaMenu.searchServicesPlaceholder")
                    : t("megaMenu.searchIndustriesPlaceholder")
                }
                className="h-9 w-full rounded-lg border border-border/80 bg-background/80 ps-9 pe-9 text-xs text-foreground placeholder:text-muted-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setHoveredSlug(null);
                  }}
                  aria-label={t("megaMenu.clearSearch")}
                  className="absolute end-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="hidden shrink-0 whitespace-nowrap text-xs font-medium tabular-nums text-muted-foreground sm:inline-block">
              {t("megaMenu.resultCount", {
                count: filteredEntries.length,
                total: entries.length,
              })}
            </span>
          </div>

          {/* Full Visible Results Grid (Zero Internal Scrollbars) */}
          {filteredEntries.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-secondary/20 px-6 py-8 text-center">
              <p className="text-sm font-medium text-foreground">
                {t("megaMenu.noResults")}
              </p>
              <p className="mt-1 max-w-xs text-xs text-muted-foreground">
                {t("megaMenu.noResultsHint")}
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleReset}
                className="mt-4 gap-1.5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t("megaMenu.resetFilters")}</span>
              </Button>
            </div>
          ) : (
            <ul
              ref={gridRef}
              onMouseLeave={() => moveGridHighlight(null)}
              className="relative grid grid-cols-1 gap-1 sm:grid-cols-2 xl:grid-cols-3"
            >
              {/* Shared GSAP Hover Highlight Plane */}
              <div
                ref={gridHighlightRef}
                aria-hidden="true"
                style={{ left: 0, top: 0 }}
                className="pointer-events-none absolute z-0 rounded-xl border border-border/85 bg-secondary/70 opacity-0 will-change-transform"
              />

              {filteredEntries.map((entry) => {
                const Icon = entry.icon;
                const isSpotlit = spotlightEntry?.slug === entry.slug;
                return (
                  <li key={entry.slug} data-mega-card className="relative z-10 list-none">
                    <NavigationMenuLink asChild>
                      <Link
                        href={entry.href}
                        onClick={onCloseMenu}
                        onMouseEnter={(e) => handleCardHover(e.currentTarget, entry.slug, true)}
                        onMouseLeave={(e) => handleCardHover(e.currentTarget, entry.slug, false)}
                        onFocus={(e) => handleCardHover(e.currentTarget, entry.slug, true)}
                        onBlur={(e) => handleCardHover(e.currentTarget, entry.slug, false)}
                        className="group relative flex min-h-[48px] items-center gap-2.5 rounded-xl px-2.5 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div
                          data-card-icon
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border bg-background/95 text-accent-ink will-change-transform transition-colors duration-150",
                            isSpotlit ? "border-accent/45" : "border-border/75"
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={1.65} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div
                            className={cn(
                              "truncate text-xs font-semibold transition-colors duration-150",
                              isSpotlit
                                ? "text-accent-ink"
                                : "text-foreground group-hover:text-accent-ink"
                            )}
                          >
                            {entry.title}
                          </div>
                          <p className="line-clamp-1 text-[11px] leading-snug text-muted-foreground">
                            {entry.description}
                          </p>
                        </div>

                        <ArrowUpRight
                          data-card-arrow
                          aria-hidden="true"
                          className={cn(
                            "h-3.5 w-3.5 shrink-0 text-accent-ink opacity-0 will-change-transform",
                            isRtl && "-scale-x-100"
                          )}
                        />
                      </Link>
                    </NavigationMenuLink>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Column 3: Live Preview Spotlight */}
        {spotlightEntry && (
          <aside
            ref={spotlightRef}
            className="hidden lg:flex flex-col justify-between border-s border-border/60 bg-secondary/20 p-4"
          >
            <div>
              {/* Visual Frame */}
              <div
                data-spotlight-media
                className="relative mb-3.5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/70 bg-background will-change-transform"
              >
                {kind === "services" && !spotlightImgUnavailable && spotlightEntry.imageUrl ? (
                  <>
                    <Image
                      src={spotlightEntry.imageUrl}
                      alt={spotlightEntry.title}
                      fill
                      sizes="(max-width: 1279px) 256px, 288px"
                      onError={() => setFailedImgSlug(spotlightEntry.slug)}
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />
                    <span className="absolute bottom-2 start-2.5 text-[11px] font-medium tabular-nums text-white/90">
                      {spotlightEntry.indexLabel}
                    </span>
                  </>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_25%_20%,hsl(var(--accent)/0.16),transparent_65%)] dark:bg-[radial-gradient(circle_at_25%_20%,hsl(var(--accent)/0.22),transparent_65%)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/80 bg-background/90 text-accent-ink shadow-sm">
                      <spotlightEntry.icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="absolute bottom-2 start-2.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                      {spotlightEntry.indexLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Unboxed Metadata */}
              <div
                data-spotlight-copy
                className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-accent-ink"
              >
                <span>{spotlightEntry.categoryLabel}</span>
                {spotlightEntry.tagLabel && (
                  <>
                    <span aria-hidden="true" className="text-muted-foreground/60">
                      ·
                    </span>
                    <span className="text-muted-foreground">{spotlightEntry.tagLabel}</span>
                  </>
                )}
              </div>

              <h3
                data-spotlight-copy
                className="mt-1.5 text-balance font-headline text-sm font-semibold leading-snug text-foreground xl:text-base"
              >
                {spotlightEntry.title}
              </h3>

              <p
                data-spotlight-copy
                className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-muted-foreground"
              >
                {spotlightEntry.description}
              </p>
            </div>

            <div className="mt-3 pt-2">
              <NavigationMenuLink asChild>
                <Link
                  href={spotlightEntry.href}
                  onClick={onCloseMenu}
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>
                    {kind === "services"
                      ? t("megaMenu.exploreService")
                      : t("megaMenu.exploreIndustry")}
                  </span>
                  <ArrowRight
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5",
                      isRtl && "rotate-180 group-hover:-translate-x-0.5"
                    )}
                  />
                </Link>
              </NavigationMenuLink>
            </div>
          </aside>
        )}
      </div>

      {/* Bottom Conversion Footer Strip */}
      <div
        ref={footerRef}
        className="relative flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-background/70 px-4 py-2.5 xl:px-5"
      >
        <p className="text-xs text-muted-foreground">{t("megaMenu.footerPrompt")}</p>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            className="h-8 gap-1.5 whitespace-nowrap px-3 text-xs"
            asChild
          >
            <a
              href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t("whatsappHeaderMessage"))}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onCloseMenu();
                event({
                  action: "click_whatsapp",
                  category: "mega-menu",
                  label: "Mega Menu WhatsApp",
                });
              }}
            >
              <WhatsappIcon className="h-3.5 w-3.5" />
              <span>{t("mobile.whatsappCta")}</span>
            </a>
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleQuoteClick}
            className="h-8 whitespace-nowrap px-3.5 text-xs font-medium"
          >
            {t("requestQuoteFull")}
          </Button>
        </div>
      </div>
    </div>
  );
}
