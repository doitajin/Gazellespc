"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Quote,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { AnimatedTestimonials } from "@/components/blocks/animated-testimonials";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import {
  getValidShowcaseClients,
  normalizeShowcaseProjects,
} from "@/lib/orbital-showcase-math";

const OrbitalShowcaseCanvas = dynamic(
  () => import("@/components/canvas/orbital-showcase-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="relative w-full h-[410px] sm:h-[470px] lg:h-[540px] rounded-2xl border border-border/60 bg-secondary/30 flex items-center justify-center">
        <Skeleton className="w-3/4 h-3/4 rounded-xl" />
      </div>
    ),
  },
);

export interface ClientShowcaseSectionProps {
  caseStudies?: WpCaseStudy[];
}

export default function ClientShowcaseSection({
  caseStudies,
}: ClientShowcaseSectionProps) {
  const t = useTranslations("HomePage");
  const tOrbital = useTranslations("HomePage.orbitalShowcase");
  const tTestimonials = useTranslations("HomePage.Testimonials");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const shouldReduceMotion = useReducedMotion();

  const projects = useMemo(
    () => normalizeShowcaseProjects(caseStudies, t("caseStudyCategoryLabel")),
    [caseStudies, t],
  );

  const partners = useMemo(() => getValidShowcaseClients(), []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [activePartnerIndex, setActivePartnerIndex] = useState<number | null>(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isCanvasHovered, setIsCanvasHovered] = useState(false);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, Math.max(projects.length - 1, 0)));
  }, [projects.length]);

  const activeProject = projects[activeIndex] || projects[0];
  const activePartner =
    activePartnerIndex !== null ? partners[activePartnerIndex] ?? null : null;

  const syncPartnerFromProject = useCallback(
    (projectIdx: number) => {
      const proj = projects[projectIdx];
      if (!proj || partners.length === 0) return;
      if (proj.partnerHint) {
        const matchIdx = partners.findIndex(
          (p) => p.name.toLowerCase() === proj.partnerHint?.toLowerCase(),
        );
        if (matchIdx >= 0) {
          setActivePartnerIndex(matchIdx);
          return;
        }
      }
      setActivePartnerIndex(projectIdx % partners.length);
    },
    [partners, projects],
  );

  const handleSelectProject = useCallback(
    (idx: number) => {
      if (projects.length === 0) return;
      const normalized = ((idx % projects.length) + projects.length) % projects.length;
      setActiveIndex(normalized);
      syncPartnerFromProject(normalized);
    },
    [projects.length, syncPartnerFromProject],
  );

  const handleStepProject = useCallback(
    (delta: number) => {
      handleSelectProject(activeIndex + delta);
    },
    [activeIndex, handleSelectProject],
  );

  const handleSelectPartner = useCallback(
    (partnerIdx: number) => {
      if (partners.length === 0) return;
      const safe = ((partnerIdx % partners.length) + partners.length) % partners.length;
      setActivePartnerIndex(safe);
    },
    [partners.length],
  );

  const handleStageKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleStepProject(isRtl ? -1 : 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleStepProject(isRtl ? 1 : -1);
    }
  };

  const testimonials = useMemo(
    () => [
      {
        id: 1,
        name: tTestimonials("t1.name"),
        role: tTestimonials("t1.role"),
        company: tTestimonials("t1.company"),
        content: tTestimonials("t1.quote"),
        rating: 5,
        highlight: tTestimonials("t1.highlight"),
      },
      {
        id: 2,
        name: tTestimonials("t2.name"),
        role: tTestimonials("t2.role"),
        company: tTestimonials("t2.company"),
        content: tTestimonials("t2.quote"),
        rating: 5,
        highlight: tTestimonials("t2.highlight"),
      },
      {
        id: 3,
        name: tTestimonials("t3.name"),
        role: tTestimonials("t3.role"),
        company: tTestimonials("t3.company"),
        content: tTestimonials("t3.quote"),
        rating: 5,
        highlight: tTestimonials("t3.highlight"),
      },
      {
        id: 4,
        name: tTestimonials("t4.name"),
        role: tTestimonials("t4.role"),
        company: tTestimonials("t4.company"),
        content: tTestimonials("t4.quote"),
        rating: 5,
      },
      {
        id: 5,
        name: tTestimonials("t5.name"),
        company: tTestimonials("t5.company"),
        content: tTestimonials("t5.quote"),
        rating: 5,
      },
    ],
    [tTestimonials],
  );

  const effectivePaused = Boolean(shouldReduceMotion || isUserPaused || isCanvasHovered);

  return (
    <section
      id="clients"
      className="w-full py-12 md:py-16 lg:py-20 bg-background relative overflow-x-clip isolate"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(65%_45%_at_18%_18%,hsl(var(--accent)/0.08)_0%,transparent_72%),radial-gradient(55%_45%_at_85%_35%,hsl(var(--primary)/0.06)_0%,transparent_75%)]"
      />

      <div className="container px-4 md:px-6 relative z-10 space-y-12 md:space-y-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <Reveal variant="blur-rise">
              <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                {t("clientsBadge")}
              </p>
            </Reveal>

            <Reveal variant="rise" delay={0.08}>
              <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.2] rtl:leading-[1.34]">
                {t("clientsTitle")}
              </h2>
            </Reveal>

            <Reveal variant="rise" delay={0.14}>
              <p className="mt-4 text-base md:text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">
                {t("clientsSubtitle")}
              </p>
            </Reveal>
          </div>

          <Reveal variant="rise" delay={0.18}>
            <Link
              href="/portfolio"
              className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center gap-2 group shrink-0"
            >
              <span>{t("viewAllProjects")}</span>
              <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center ms-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div
          role="region"
          onKeyDown={handleStageKeyDown}
          aria-label={t("clientsTitle")}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col gap-3">
            <OrbitalShowcaseCanvas
              projects={projects}
              activeProjectIndex={activeIndex}
              isPaused={isUserPaused}
              isRtl={isRtl}
              onSelectProject={handleSelectProject}
              onHoverPauseChange={setIsCanvasHovered}
              onFocusIndexDrift={(idx) => {
                setActiveIndex(idx);
                syncPartnerFromProject(idx);
              }}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-card px-3.5 py-2.5 shadow-sm">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleStepProject(-1)}
                  aria-label={tOrbital("previousProject")}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/70 bg-secondary/40 text-foreground hover:bg-secondary transition-colors"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>

                <div
                  role="tablist"
                  aria-label={t("clientsTitle")}
                  className="flex items-center gap-1 px-1"
                >
                  {projects.map((proj, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={tOrbital("selectProjectAria", { title: proj.title })}
                        onClick={() => handleSelectProject(idx)}
                        className={cn(
                          "relative h-8 min-w-[2.1rem] px-2 rounded-lg text-xs font-mono tabular-nums transition-all",
                          isActive
                            ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                            : "text-muted-foreground hover:text-foreground hover:bg-secondary/60",
                        )}
                      >
                        {String(idx + 1).padStart(2, "0")}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-1.5 bottom-0.5 h-0.5 rounded-full"
                            style={{ backgroundColor: proj.accent }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleStepProject(1)}
                  aria-label={tOrbital("nextProject")}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border/70 bg-secondary/40 text-foreground hover:bg-secondary transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>

              <div className="flex items-center gap-3 ms-auto">
                <span className="hidden sm:inline-block text-xs text-muted-foreground">
                  {tOrbital("canvasHint")}
                </span>
                <button
                  type="button"
                  onClick={() => setIsUserPaused((p) => !p)}
                  aria-label={isUserPaused ? tOrbital("resumeOrbit") : tOrbital("pauseOrbit")}
                  aria-pressed={isUserPaused}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border/70 bg-secondary/40 text-xs font-medium text-foreground hover:bg-secondary transition-colors"
                >
                  {effectivePaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isUserPaused ? tOrbital("resumeOrbit") : tOrbital("pauseOrbit")}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {activeProject && (
            <div
              data-testid="orbital-live-preview"
              className="lg:col-span-5 rounded-2xl border border-border/70 bg-card shadow-lg flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-secondary/50 border-b border-border/50">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.id}
                      initial={shouldReduceMotion ? false : { opacity: 0.4, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0.2 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={activeProject.image}
                        alt={activeProject.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-2 text-white">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em]">
                      <Layers className="w-3.5 h-3.5" />
                      {activeProject.category}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-white/85">
                      {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(projects.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 transition-colors duration-300"
                    style={{ backgroundColor: activeProject.accent }}
                  />
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium uppercase tracking-[0.16em] text-accent-ink">
                    <span>{tOrbital("activeLabel")}</span>
                    {activeProject.impact && (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold normal-case tracking-normal">
                        <TrendingUp className="w-3.5 h-3.5" />
                        {activeProject.impact}
                      </span>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeProject.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-3"
                    >
                      <h3 className="text-2xl font-light font-headline tracking-tight text-foreground leading-snug">
                        {activeProject.title}
                      </h3>
                      {activeProject.excerpt && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {activeProject.excerpt}
                        </p>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {activeProject.tags.length > 0 && (
                    <div className="pt-2 border-t border-border/50 space-y-2">
                      <span className="block text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                        {tOrbital("deliverablesLabel")}
                      </span>
                      <ul className="flex flex-wrap gap-1.5">
                        {activeProject.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-md border border-border/60 bg-secondary/40 px-2.5 py-1 text-xs font-medium text-foreground/85"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-secondary/25 border-t border-border/50 flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  {tOrbital("monolithCount", { count: projects.length })}
                </span>
                <Link
                  href={activeProject.href}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-all group"
                >
                  <span>{t("caseStudyView")}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-border/60 bg-card/75 p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border/50 mb-8">
            <div>
              <p className="inline-flex items-center gap-2.5 text-xs font-medium text-accent-ink uppercase tracking-[0.2em] mb-2">
                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                <Quote className="w-3.5 h-3.5" />
                <span>{tTestimonials("eyebrow")}</span>
              </p>
              <h3 className="text-balance text-2xl sm:text-3xl font-light font-headline leading-snug tracking-tight text-foreground">
                {tTestimonials("title")}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground mt-1 max-w-xl">
                {tTestimonials("subtitle")}
              </p>
            </div>
          </div>

          <AnimatedTestimonials
            testimonials={testimonials}
            autoplay={!effectivePaused}
          />
        </div>

        <div className="space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-accent-ink mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tOrbital("trustedRibbonTitle")}</span>
              </p>
              <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                {t("clientsTrustedHeading")}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
                {t("clientsTrustedSubtitle")}
              </p>
            </div>

            <div className="text-xs text-muted-foreground flex flex-col sm:items-end gap-0.5">
              {activePartner ? (
                <span
                  data-testid="active-partner-label"
                  className="font-medium text-foreground"
                >
                  {tOrbital("activePartnerSpotlight", { name: activePartner.name })}
                </span>
              ) : null}
              <span>{tOrbital("clickPartnerHint")}</span>
            </div>
          </div>

          <div
            role="list"
            aria-label={t("clientsTrustedHeading")}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
          >
            {partners.map((partner, idx) => {
              const isSelected = idx === activePartnerIndex;
              return (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => handleSelectPartner(idx)}
                  onMouseEnter={() => handleSelectPartner(idx)}
                  aria-pressed={isSelected}
                  aria-label={partner.name}
                  className={cn(
                    "group relative rounded-xl border p-3.5 h-20 flex items-center justify-center transition-all duration-200",
                    "bg-white/95 dark:bg-slate-100 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-accent ring-2 ring-accent/35 shadow-md"
                      : "border-border/60 opacity-85 hover:opacity-100",
                  )}
                >
                  <Image
                    src={partner.imageUrl}
                    alt={`${partner.name} Logo`}
                    width={136}
                    height={44}
                    className={cn(
                      "max-h-9 w-auto object-contain transition-all duration-200",
                      isSelected
                        ? "grayscale-0 opacity-100"
                        : "grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100",
                    )}
                  />
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClientSocialProofSection() {
  return null;
}
