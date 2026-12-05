"use client";

import { useMemo } from "react";
import { ArrowUpRight, PhoneCall } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import IndustriesBentoExplorer, {
  type ExplorerLabels,
} from "@/components/industries/industries-bento-explorer";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@/navigation";

export default function IndustriesSection() {
  const t = useTranslations("HomePage");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const labels = useMemo<ExplorerLabels>(
    () => ({
      filterGroupLabel: t("industriesFilterGroupLabel"),
      categories: {
        all: t("industriesAllFilter"),
        "energy-industry": t("industriesEnergyFilter"),
        "commerce-lifestyle": t("industriesCommerceFilter"),
        "tech-finance": t("industriesTechFilter"),
        "health-education": t("industriesHealthFilter"),
      },
      searchLabel: t("industriesSearchPlaceholder"),
      searchPlaceholder: t("industriesSearchPlaceholder"),
      clearSearch: t("industriesResetSearch"),
      resultCount: (count, total) => t("industriesResultCount", { count, total }),
      resetFilters: t("industriesResetSearch"),
      noResultsTitle: t("industriesNoResults"),
      noResultsHint: t("industriesSubtitle"),
      spotlightLabel: t("industriesSpotlightLabel"),
      requestQuote: t("industriesRequestQuote"),
      exploreLabel: t("industriesExplore"),
    }),
    [t]
  );

  return (
    <section
      id="industries"
      className="relative w-full overflow-x-clip bg-background py-8 md:py-12 lg:py-16"
    >
      <AmbientRefractiveWash variant="section" />

      <div className="container relative z-10 px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-8 max-w-3xl">
          <Reveal variant="blur-rise">
            <p className="mb-2.5 text-xs font-medium tracking-[0.14em] text-accent-ink uppercase">
              {t("industriesBadge")}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={0.08}>
            <h2 className="text-balance font-headline text-3xl font-light leading-[1.22] tracking-tight text-foreground rtl:leading-[1.34] sm:text-4xl lg:text-5xl">
              {t("industriesTitle")}
            </h2>
          </Reveal>

          <Reveal variant="rise" delay={0.16}>
            <p className="mt-3 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              {t("industriesSubtitle")}
            </p>
          </Reveal>
        </div>

        {/* Asymmetric Bento & Live Sector Spotlight */}
        <IndustriesBentoExplorer
          labels={labels}
          urlSync={false}
          analyticsContext="homepage"
        />

        {/* Bespoke GCC Sector Callout */}
        <Reveal variant="rise" delay={0.15} className="mt-8 sm:mt-10">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-secondary/45 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-1.5 text-xs font-medium tracking-[0.14em] text-accent-ink uppercase">
                {t("industriesCustomEyebrow")}
              </p>
              <h3 className="text-balance font-headline text-xl font-light leading-snug tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                {t("industriesCustomTitle")}
              </h3>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
                {t("industriesCustomSubtitle")}
              </p>
            </div>

            <Button
              size="lg"
              asChild
              className="group h-11 shrink-0 rounded-lg px-6 text-xs font-medium whitespace-nowrap sm:text-sm"
            >
              <Link href="/contact">
                <PhoneCall className="me-2 h-4 w-4" aria-hidden="true" />
                <span>{t("industriesCustomCta")}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className={cn(
                    "ms-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                    isRtl && "-scale-x-100 group-hover:-translate-x-0.5"
                  )}
                />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
