"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { ArrowUpRight, Check, PhoneCall } from "lucide-react";
import { services, type Service } from "@/lib/services";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import Breadcrumbs from "@/components/breadcrumbs";
import FaqBlock from "@/components/sections/faq-block";
import IndustriesBentoExplorer, {
  type ExplorerLabels,
} from "@/components/industries/industries-bento-explorer";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "96879223620";

/** Service pairings shown under the sector grid — internal linking for SEO. */
const RELATED_SERVICE_SLUGS = [
  "web-design-company-muscat",
  "seo-company-oman",
  "ecommerce-development-muscat",
  "mobile-app-development-muscat",
  "branding-agency-muscat",
  "erp-solutions-muscat",
];

export type IndustriesFaqItem = { question: string; answer: string };

type ProcessStep = { title: string; body: string };

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  const t = useTranslations("IndustriesPage");
  const tHeader = useTranslations("Header");
  const { onOpen } = useQuoteModal();
  const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    t("hero.whatsappMessage")
  )}`;
  const proofPoints = [t("hero.proof1"), t("hero.proof2"), t("hero.proof3")];

  return (
    <section className="relative overflow-hidden bg-background pb-12 pt-12 md:pb-16 md:pt-24">
      {/* Fades from zero alpha so there is no seam against the fixed header. */}
      <AmbientRefractiveWash variant="hero" interactivePointer />
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="py-12">
          <Breadcrumbs pageTitle={tHeader("industries")} />
        </div>

        <Reveal variant="blur-rise" duration={0.6}>
          <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            {t("hero.eyebrow")}
          </p>

          <h1 className="mt-5 max-w-4xl text-balance font-headline text-[clamp(2.1rem,5.2vw,3.8rem)] font-light leading-[1.18] md:leading-[1.14] rtl:leading-[1.32] md:rtl:leading-[1.28] tracking-tight text-foreground">
            {t("hero.title")}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {t("hero.subtitle")}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" onClick={onOpen} className="group h-12 px-7 text-sm font-medium">
              {t("hero.ctaPrimary")}
              <ArrowUpRight
                aria-hidden="true"
                className="ms-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 px-6 text-sm font-medium">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="me-2 h-4 w-4" />
                {t("hero.ctaSecondary")}
              </a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-6">
          {proofPoints.map((point) => (
            <span key={point} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-ink" />
              {point}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Stats band                                                          */
/* ------------------------------------------------------------------ */

function StatsBand() {
  const t = useTranslations("IndustriesPage");
  const cells = [
    { label: t("stats.sectorsLabel"), value: t("stats.sectorsValue") },
    { label: t("stats.marketsLabel"), value: t("stats.marketsValue") },
    { label: t("stats.languagesLabel"), value: t("stats.languagesValue") },
    { label: t("stats.baseLabel"), value: t("stats.baseValue") },
  ];

  return (
    <section className="container mx-auto px-4 pb-4 md:px-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40 md:grid-cols-4">
        {cells.map((cell) => (
          <div key={cell.label} className="bg-background px-5 py-6 md:px-6 md:py-7">
            <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {cell.label}
            </dt>
            <dd className="mt-2 font-headline text-[clamp(1rem,1.7vw,1.3rem)] font-light leading-snug text-foreground">
              {cell.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sector explorer (asymmetric bento + live spotlight, URL-synced)     */
/* ------------------------------------------------------------------ */

function SectorExplorer() {
  const t = useTranslations("IndustriesPage");

  const labels = useMemo<ExplorerLabels>(
    () => ({
      filterGroupLabel: t("explorer.filterGroupLabel"),
      categories: {
        all: t("explorer.filterAll"),
        "energy-industry": t("explorer.filterEnergy"),
        "commerce-lifestyle": t("explorer.filterCommerce"),
        "tech-finance": t("explorer.filterTech"),
        "health-education": t("explorer.filterHealth"),
      },
      searchLabel: t("explorer.searchLabel"),
      searchPlaceholder: t("explorer.searchPlaceholder"),
      clearSearch: t("explorer.clearSearch"),
      resultCount: (count, total) => t("explorer.resultCount", { count, total }),
      resetFilters: t("explorer.reset"),
      noResultsTitle: t("explorer.noResults"),
      noResultsHint: t("explorer.noResultsHint"),
      spotlightLabel: t("explorer.spotlightLabel"),
      requestQuote: t("explorer.requestQuote"),
      exploreLabel: t("explorer.explore"),
    }),
    [t]
  );

  return (
    <section
      id="sectors"
      className="relative w-full overflow-x-clip bg-background py-8 scroll-mt-24 md:py-12 lg:py-16"
    >
      <AmbientRefractiveWash variant="section" />

      <div className="container relative z-10 px-4 md:px-6">
        {/* Section header */}
        <div className="mb-8 max-w-3xl sm:mb-10">
          <Reveal variant="blur-rise">
            <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
              {t("explorer.eyebrow")}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={0.08}>
            <h2 className="text-balance font-headline text-3xl font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("explorer.title")}
            </h2>
          </Reveal>

          <Reveal variant="rise" delay={0.16}>
            <p className="mt-3 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
              {t("explorer.subtitle")}
            </p>
          </Reveal>
        </div>

        <IndustriesBentoExplorer
          labels={labels}
          urlSync
          analyticsContext="industries-page"
        />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bespoke sector band (mid-page — the global CTA form closes the page) */
/* ------------------------------------------------------------------ */

function CustomSectorBand() {
  const t = useTranslations("IndustriesPage");
  const locale = useLocale();
  const isRtl = locale === "ar";

  return (
    <section className="w-full pb-8 md:pb-12">
      <div className="container px-4 md:px-6">
        <Reveal variant="rise" delay={0.2}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-secondary/45 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                {t("custom.eyebrow")}
              </p>
              <h2 className="text-balance font-headline text-xl font-light tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                {t("custom.title")}
              </h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
                {t("custom.subtitle")}
              </p>
            </div>

            <Button
              size="lg"
              asChild
              className="group h-11 shrink-0 rounded-lg px-6 text-xs font-medium whitespace-nowrap sm:text-sm"
            >
              <Link href="/contact">
                <PhoneCall aria-hidden="true" className="me-2 h-4 w-4" />
                <span>{t("custom.cta")}</span>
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

/* ------------------------------------------------------------------ */
/* Process — editorial divided rows                                    */
/* ------------------------------------------------------------------ */

function ProcessSection() {
  const t = useTranslations("IndustriesPage");
  const steps = t.raw("process.steps") as ProcessStep[];

  return (
    <section id="process" className="w-full bg-secondary/15 py-8 scroll-mt-24 md:py-12 lg:py-16">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center sm:mb-16">
          <Reveal variant="blur-rise">
            <p className="mb-3 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              {t("process.eyebrow")}
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
            </p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h2 className="text-balance font-headline text-3xl font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("process.title")}
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={0.16}>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-xl">
              {t("process.subtitle")}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-4xl divide-y divide-border/60 border-y border-border/60">
          {steps.map((step, index) => (
            <Reveal key={step.title} variant="rise" duration={0.5}>
              <div className="grid gap-4 py-6 md:grid-cols-12 md:gap-6 md:py-8">
                <div className="md:col-span-4">
                  <span className="font-headline text-sm tabular-nums text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-headline text-[clamp(1.35rem,2.4vw,1.9rem)] font-light leading-[1.26] rtl:leading-[1.36] tracking-tight text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:col-span-8 md:text-lg">
                  {step.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Related services strip (internal linking)                           */
/* ------------------------------------------------------------------ */

function ServicesStrip() {
  const t = useTranslations("IndustriesPage");
  const tServices = useTranslations("Services");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const related = RELATED_SERVICE_SLUGS.map((slug) =>
    services.find((service) => service.slug === slug)
  ).filter((service): service is Service => Boolean(service));

  return (
    <section className="w-full py-8 md:py-12">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center">
          <Reveal variant="blur-rise">
            <p className="mb-3 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              {t("services.eyebrow")}
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
            </p>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h2 className="text-balance font-headline text-3xl font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground sm:text-4xl">
              {t("services.title")}
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={0.16}>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground">
              {t("services.subtitle")}
            </p>
          </Reveal>
        </div>

        <RevealStaggerGroup className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
          {related.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.slug}
                href={`/services/${isRtl ? service.arabicSlug : service.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-border/60 bg-card/60 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40 hover:text-accent-ink"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-accent-ink" strokeWidth={1.75} />
                {tServices(`${service.slug}.title`)}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-90 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            );
          })}
        </RevealStaggerGroup>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

function IndustriesFaq({ items }: { items: IndustriesFaqItem[] }) {
  const t = useTranslations("IndustriesPage");

  return (
    <div className="w-full py-8 md:py-12 lg:py-16">
      <div className="container px-4 md:px-6">
        <FaqBlock
          id="faq"
          eyebrow={t("faq.eyebrow")}
          title={t("faq.title")}
          subtitle={t("faq.subtitle")}
          items={items}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function IndustriesPageClient({ faqItems }: { faqItems: IndustriesFaqItem[] }) {
  return (
    <>
      <Hero />
      <StatsBand />
      <SectorExplorer />
      <CustomSectorBand />
      <ProcessSection />
      <ServicesStrip />
      <IndustriesFaq items={faqItems} />
    </>
  );
}
