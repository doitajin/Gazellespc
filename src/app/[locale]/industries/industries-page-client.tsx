"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "@/navigation";
import { Link } from "@/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, PhoneCall, Search, Sparkles, X } from "lucide-react";
import { industries, type Industry } from "@/lib/industries";
import {
  INDUSTRY_METADATA,
  isIndustryCategoryId,
  type IndustryCategoryId,
} from "@/lib/industry-categories";
import { services, type Service } from "@/lib/services";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/icons";
import Breadcrumbs from "@/components/breadcrumbs";
import ServiceFaq from "@/components/service/service-faq";
import { useQuoteModal } from "@/hooks/use-quote-modal";

const WHATSAPP_NUMBER = "96879223620";

const CATEGORY_KEYS: { id: IndustryCategoryId; labelKey: string }[] = [
  { id: "all", labelKey: "filterAll" },
  { id: "energy-industry", labelKey: "filterEnergy" },
  { id: "commerce-lifestyle", labelKey: "filterCommerce" },
  { id: "tech-finance", labelKey: "filterTech" },
  { id: "health-education", labelKey: "filterHealth" },
];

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
    <section className="relative overflow-hidden bg-background pb-12 pt-28 md:pb-16 md:pt-36">
      {/* Fades from zero alpha so there is no seam against the fixed header. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(65%_100%_at_50%_0%,hsl(var(--accent)/0)_0%,hsl(var(--accent)/0.1)_20%,transparent_72%)]"
      />
      <div className="container relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-10 md:mb-12">
          <Breadcrumbs pageTitle={tHeader("industries")} />
        </div>

        <Reveal variant="blur-rise" duration={0.6}>
          <p className="flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            {t("hero.eyebrow")}
          </p>

          <h1 className="mt-5 max-w-4xl font-headline text-[clamp(2.1rem,5.2vw,3.8rem)] font-light leading-[1.06] tracking-tight text-foreground">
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

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-6">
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
    <section className="container mx-auto max-w-6xl px-4 pb-4 md:px-6">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40 md:grid-cols-4">
        {cells.map((cell) => (
          <div key={cell.label} className="bg-background px-5 py-6 md:px-6 md:py-7">
            <dt className="text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {cell.label}
            </dt>
            <dd className="mt-2 font-headline text-[clamp(1rem,1.7vw,1.3rem)] font-light leading-tight text-foreground">
              {cell.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Sector card                                                         */
/* ------------------------------------------------------------------ */

function SectorCard({
  industry,
  tag,
  title,
  shortDescription,
  exploreLabel,
}: {
  industry: Industry;
  tag?: string;
  title: string;
  shortDescription: string;
  exploreLabel: string;
}) {
  const locale = useLocale();
  const isRtl = locale === "ar";
  const Icon = industry.icon;
  const href = `/industries/${isRtl ? industry.arabicSlug : industry.slug}`;

  return (
    <Link href={href} className="group block h-full">
      <GlowCard
        glowColor="blue"
        customSize
        className="h-full rounded-xl p-6 flex flex-col justify-between relative overflow-hidden"
      >
        {/* Subtle corner glow on hover */}
        <div
          aria-hidden="true"
          className="absolute end-0 top-0 h-28 w-28 rounded-bl-full bg-accent/5 pointer-events-none transition-colors duration-400 group-hover:bg-accent/15"
        />

        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent-ink shadow-xs transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground"
            >
              <Icon className="h-6 w-6" strokeWidth={1.75} />
            </div>

            {tag ? (
              <span className="inline-flex items-center rounded-full border border-border/50 bg-secondary/80 px-2.5 py-1 text-[11px] font-medium tracking-tight text-muted-foreground transition-colors group-hover:text-foreground">
                {tag}
              </span>
            ) : null}
          </div>

          <h3 className="mb-2.5 font-headline text-lg font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent-ink">
            {title}
          </h3>

          <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {shortDescription}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between pt-4 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
          <span>{exploreLabel}</span>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-90 rtl:group-hover:-translate-x-0.5"
            />
          </div>
        </div>
      </GlowCard>
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Sector explorer (filter + instant search, URL-synced)               */
/* ------------------------------------------------------------------ */

function SectorExplorer() {
  const t = useTranslations("IndustriesPage");
  const tIndustries = useTranslations("Industries");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();

  // URL is the source of truth for shared views (?sector=energy&q=oil). The
  // initial render is always the full grid — all 14 sector links are in the
  // SSR HTML for crawlers — and any deep-linked filter is applied right after
  // hydration instead of inside a useSearchParams() deopt.
  const [category, setCategory] = useState<IndustryCategoryId>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sector = params.get("sector");
    const q = params.get("q");
    if (isIndustryCategoryId(sector)) setCategory(sector);
    if (q) setQuery(q);
  }, []);

  const syncUrl = useCallback(
    (nextCategory: IndustryCategoryId, nextQuery: string) => {
      const params = new URLSearchParams();
      if (nextCategory !== "all") params.set("sector", nextCategory);
      if (nextQuery.trim()) params.set("q", nextQuery.trim());
      const qs = params.toString();
      window.history.replaceState(null, "", qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname]
  );

  const handleCategoryChange = (id: IndustryCategoryId) => {
    setCategory(id);
    syncUrl(id, query);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    syncUrl(category, value);
  };

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    syncUrl("all", "");
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return industries.filter((industry) => {
      const meta = INDUSTRY_METADATA[industry.slug];
      if (category !== "all" && meta?.category !== category) return false;
      if (!q) return true;
      const title = tIndustries(`${industry.slug}.title`).toLowerCase();
      const desc = tIndustries(`${industry.slug}.shortDescription`).toLowerCase();
      const tag = (isRtl ? meta?.tagAr : meta?.tagEn)?.toLowerCase() ?? "";
      return title.includes(q) || desc.includes(q) || tag.includes(q);
    });
  }, [category, query, tIndustries, isRtl]);

  const isFiltered = category !== "all" || query.trim().length > 0;

  const gridClassName =
    "grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <section
      id="sectors"
      className="relative w-full overflow-hidden bg-background py-16 scroll-mt-24 md:py-28 lg:py-36"
    >
      {/* Ambient backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-32 top-1/3 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="container px-4 md:px-6">
        {/* Section header */}
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center sm:mb-16">
          <Reveal variant="blur-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-accent-ink">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              {t("explorer.eyebrow")}
            </span>
          </Reveal>

          <Reveal variant="rise" delay={0.08}>
            <h2 className="font-headline text-3xl font-light leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("explorer.title")}
            </h2>
          </Reveal>

          <Reveal variant="rise" delay={0.16}>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-xl">
              {t("explorer.subtitle")}
            </p>
          </Reveal>
        </div>

        {/* Controls: category pills + instant search */}
        <Reveal variant="rise" delay={0.2} className="mb-6">
          <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-border/20 bg-secondary/30 p-2 sm:p-2.5 md:flex-row">
            <div
              role="group"
              aria-label={t("explorer.filterGroupLabel")}
              className="flex w-full flex-wrap items-center justify-center gap-1.5 md:w-auto md:justify-start"
            >
              {CATEGORY_KEYS.map((cat) => {
                const isActive = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground"
                    }`}
                  >
                    {t(`explorer.${cat.labelKey}`)}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 start-3.5 flex items-center text-muted-foreground"
              >
                <Search className="h-4 w-4" />
              </div>
              <input
                type="text"
                id="sector-search"
                name="sector-search"
                aria-label={t("explorer.searchLabel")}
                autoComplete="off"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
                placeholder={t("explorer.searchPlaceholder")}
                className="w-full rounded-lg border border-border/30 bg-card py-2 pe-9 ps-10 text-xs text-foreground transition-all placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-sm"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  className="absolute inset-y-0 end-2.5 flex items-center px-1 text-muted-foreground hover:text-foreground"
                  aria-label={t("explorer.clearSearch")}
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>
        </Reveal>

        {/* Result count + reset */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <p aria-live="polite" className="text-xs text-muted-foreground sm:text-sm">
            {t("explorer.resultCount", { count: filtered.length, total: industries.length })}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-accent-ink transition-colors hover:underline sm:text-sm"
            >
              {t("explorer.reset")}
            </button>
          ) : null}
        </div>

        {/* Sector grid */}
        {filtered.length > 0 ? (
          reduceMotion ? (
            <div className={gridClassName}>
              {filtered.map((industry) => {
                const meta = INDUSTRY_METADATA[industry.slug];
                return (
                  <SectorCard
                    key={industry.slug}
                    industry={industry}
                    tag={isRtl ? meta?.tagAr : meta?.tagEn}
                    title={tIndustries(`${industry.slug}.title`)}
                    shortDescription={tIndustries(`${industry.slug}.shortDescription`)}
                    exploreLabel={t("explorer.explore")}
                  />
                );
              })}
            </div>
          ) : (
            <motion.div layout className={gridClassName}>
              <AnimatePresence mode="popLayout">
                {filtered.map((industry) => {
                  const meta = INDUSTRY_METADATA[industry.slug];
                  return (
                    <motion.div
                      key={industry.slug}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                      className="h-full"
                    >
                      <SectorCard
                        industry={industry}
                        tag={isRtl ? meta?.tagAr : meta?.tagEn}
                        title={tIndustries(`${industry.slug}.title`)}
                        shortDescription={tIndustries(`${industry.slug}.shortDescription`)}
                        exploreLabel={t("explorer.explore")}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          )
        ) : (
          /* Empty state — educational, not a dead end */
          <div className="mx-auto my-8 max-w-md rounded-xl border border-dashed border-border/80 p-12 text-center">
            <Search aria-hidden="true" className="mx-auto mb-3 h-10 w-10 text-muted-foreground/60" />
            <h3 className="mb-1 text-base font-semibold text-foreground">{t("explorer.noResults")}</h3>
            <p className="mb-4 text-xs text-muted-foreground">{t("explorer.noResultsHint")}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-secondary px-4 py-2 text-xs font-medium text-foreground transition-all hover:bg-secondary/80"
            >
              {t("explorer.reset")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Bespoke sector band (mid-page — the global CTA form closes the page) */
/* ------------------------------------------------------------------ */

function CustomSectorBand() {
  const t = useTranslations("IndustriesPage");

  return (
    <section className="w-full pb-16 md:pb-24">
      <div className="container px-4 md:px-6">
        <Reveal variant="rise" delay={0.25}>
          <GlowCard
            glowColor="blue"
            customSize
            className="flex flex-col items-center justify-between gap-6 rounded-xl p-8 sm:p-10 lg:flex-row"
          >
            <div className="max-w-2xl text-center lg:text-start">
              <span className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-ink">
                <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                {t("custom.eyebrow")}
              </span>
              <h2 className="font-headline text-xl font-light tracking-tight text-foreground sm:text-2xl lg:text-3xl">
                {t("custom.title")}
              </h2>
              <p className="mt-2 text-sm font-light leading-relaxed text-muted-foreground sm:text-base">
                {t("custom.subtitle")}
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-xs font-medium text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95 sm:text-sm"
            >
              <PhoneCall aria-hidden="true" className="h-4 w-4" />
              <span>{t("custom.cta")}</span>
              <div className="ms-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10">
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-90 rtl:group-hover:-translate-x-0.5"
                />
              </div>
            </Link>
          </GlowCard>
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
    <section id="process" className="w-full bg-secondary/15 py-16 scroll-mt-24 md:py-28 lg:py-36">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center sm:mb-16">
          <Reveal variant="blur-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-accent-ink">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              {t("process.eyebrow")}
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h2 className="font-headline text-3xl font-light leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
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
              <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-10 md:py-11">
                <div className="md:col-span-4">
                  <span className="font-headline text-sm tabular-nums text-accent-ink">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-headline text-[clamp(1.35rem,2.4vw,1.9rem)] font-light leading-[1.2] tracking-tight text-foreground">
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
    <section className="w-full py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center">
          <Reveal variant="blur-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-accent-ink">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              {t("services.eyebrow")}
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h2 className="font-headline text-3xl font-light leading-[1.15] tracking-tight text-foreground sm:text-4xl">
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
    <section id="faq" className="w-full bg-secondary/15 py-16 scroll-mt-24 md:py-28 lg:py-36">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-12 flex max-w-3xl flex-col items-center text-center sm:mb-16">
          <Reveal variant="blur-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-accent-ink">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
              {t("faq.eyebrow")}
            </span>
          </Reveal>
          <Reveal variant="rise" delay={0.08}>
            <h2 className="font-headline text-3xl font-light leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {t("faq.title")}
            </h2>
          </Reveal>
          <Reveal variant="rise" delay={0.16}>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground md:text-xl">
              {t("faq.subtitle")}
            </p>
          </Reveal>
        </div>

        <div className="mx-auto max-w-3xl">
          <ServiceFaq items={items} />
        </div>
      </div>
    </section>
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
