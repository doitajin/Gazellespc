"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, LayoutGrid, RotateCcw, Search, X } from "lucide-react";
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
  const hasAnimatedCategoryRef = useRef(false);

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

  // Entrance GSAP choreography when panel mounts
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-mega-stagger]",
        { opacity: 0, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: 0.2,
          stagger: 0.025,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
      gsap.fromTo(
        "[data-mega-card]",
        { opacity: 0, y: 5 },
        {
          opacity: 1,
          y: 0,
          duration: 0.18,
          stagger: 0.012,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [kind]);

  // Subtle card stagger when switching categories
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
        { opacity: 0.35, y: 4 },
        {
          opacity: 1,
          y: 0,
          duration: 0.16,
          stagger: 0.01,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, container);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleReset = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setHoveredSlug(null);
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
      data-lenis-prevent
      dir={isRtl ? "rtl" : "ltr"}
      className="relative w-[min(calc(100vw-2rem),1040px)] overflow-hidden"
    >
      {/* Optical radial corner sheen over crisp surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_15%_0%,hsl(var(--accent)/0.07),transparent_70%)] dark:bg-[radial-gradient(60%_55%_at_15%_0%,hsl(var(--accent)/0.11),transparent_70%)]"
      />

      <div className="relative grid min-h-0 grid-cols-1 lg:grid-cols-[228px_minmax(0,1fr)_272px] xl:grid-cols-[244px_minmax(0,1fr)_308px]">
        {/* Column 1: Category Rail */}
        <aside
          data-mega-stagger
          className="flex flex-col justify-between border-b border-border/60 bg-secondary/25 p-3.5 lg:border-b-0 lg:border-e lg:p-4 xl:p-5"
        >
          <div>
            <div className="mb-3 flex items-center justify-between px-2">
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
                    className={cn(
                      "group relative flex min-h-[38px] items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-start text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "bg-background text-foreground shadow-sm border border-border/70"
                        : "text-muted-foreground hover:bg-background/60 hover:text-foreground border border-transparent"
                    )}
                  >
                    <span className="truncate">{cat.label}</span>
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
            <div className="mt-4 border-t border-border/60 pt-3">
              <NavigationMenuLink asChild>
                <Link
                  href="/industries"
                  onClick={onCloseMenu}
                  className="group flex min-h-[40px] items-center justify-between rounded-lg border border-border/70 bg-background/80 px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent-ink"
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

        {/* Column 2: Instant Search & Filtered Grid */}
        <div data-mega-stagger className="flex min-h-0 min-w-0 flex-col p-4 xl:p-5">
          {/* Search Bar & Count */}
          <div className="mb-3.5 flex items-center gap-2.5">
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
                className="h-10 w-full rounded-lg border border-border/80 bg-background/80 ps-9 pe-9 text-xs text-foreground placeholder:text-muted-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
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

          {/* Results Grid */}
          {filteredEntries.length === 0 ? (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-secondary/20 px-6 py-8 text-center">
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
              data-lenis-prevent
              className="mega-scrollbar grid min-h-0 max-h-[min(328px,calc(100dvh-16rem))] grid-cols-1 gap-1.5 overflow-y-auto overscroll-contain pe-2 sm:grid-cols-2"
            >
              {filteredEntries.map((entry) => {
                const Icon = entry.icon;
                const isSpotlit = spotlightEntry?.slug === entry.slug;
                return (
                  <li key={entry.slug} data-mega-card className="list-none">
                    <NavigationMenuLink asChild>
                      <Link
                        href={entry.href}
                        onClick={onCloseMenu}
                        onMouseEnter={() => setHoveredSlug(entry.slug)}
                        onFocus={() => setHoveredSlug(entry.slug)}
                        className={cn(
                          "group flex min-h-[56px] items-start gap-3 rounded-xl border p-2.5 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          isSpotlit
                            ? "border-border/90 bg-secondary/55"
                            : "border-transparent hover:border-border/70 hover:bg-secondary/35"
                        )}
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/90 text-accent-ink transition-transform duration-150 group-hover:scale-105">
                          <Icon className="h-4 w-4" strokeWidth={1.6} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-semibold text-foreground transition-colors group-hover:text-accent-ink">
                            {entry.title}
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-[11px] leading-relaxed text-muted-foreground">
                            {entry.description}
                          </p>
                        </div>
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
            data-mega-stagger
            className="hidden lg:flex flex-col justify-between border-s border-border/60 bg-secondary/20 p-4 xl:p-5"
          >
            <div>
              {/* Visual Frame */}
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border/70 bg-background">
                {kind === "services" && !spotlightImgUnavailable && spotlightEntry.imageUrl ? (
                  <>
                    <Image
                      src={spotlightEntry.imageUrl}
                      alt={spotlightEntry.title}
                      fill
                      sizes="(max-width: 1279px) 272px, 308px"
                      onError={() => setFailedImgSlug(spotlightEntry.slug)}
                      className="object-cover transition-transform duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />
                    <span className="absolute bottom-2.5 start-3 text-[11px] font-medium tabular-nums text-white/90">
                      {spotlightEntry.indexLabel}
                    </span>
                  </>
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_25%_20%,hsl(var(--accent)/0.16),transparent_65%)] dark:bg-[radial-gradient(circle_at_25%_20%,hsl(var(--accent)/0.22),transparent_65%)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border/80 bg-background/90 text-accent-ink shadow-sm">
                      <spotlightEntry.icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <span className="absolute bottom-2.5 start-3 text-[11px] font-medium tabular-nums text-muted-foreground">
                      {spotlightEntry.indexLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Unboxed Metadata */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-accent-ink">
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

              <h3 className="mt-1.5 text-balance font-headline text-base font-semibold leading-snug text-foreground">
                {spotlightEntry.title}
              </h3>

              <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                {spotlightEntry.description}
              </p>
            </div>

            <div className="mt-4 pt-2">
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
        data-mega-stagger
        className="relative flex flex-wrap items-center justify-between gap-3 border-t border-border/60 bg-background/70 px-5 py-3"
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
