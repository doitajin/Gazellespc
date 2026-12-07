"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Languages,
  MapPin,
  MessageCircle,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Target,
  Telescope,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import { Reveal } from "@/components/reveal";
import { useAutoCycle } from "@/hooks/use-auto-cycle";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import { cn } from "@/lib/utils";

type CapabilityId = "payments" | "whatsapp" | "bilingual" | "seasonal";
type PeakId = "peak1" | "peak2" | "peak3";

const CAPABILITY_ORDER: CapabilityId[] = ["payments", "whatsapp", "bilingual", "seasonal"];
const WORKBENCH_CYCLE_MS = 5500;
const PILLAR_CYCLE_MS = 4500;

const differentiators = [
  { icon: Target, key: "d1" },
  { icon: Telescope, key: "d2" },
  { icon: BarChart3, key: "d3" },
  { icon: MapPin, key: "d4" },
  { icon: Settings2, key: "d5" },
  { icon: CheckCircle2, key: "d6" },
] as const;

const paymentMethods = [
  { id: "thawani", nameKey: "methodThawani", badgeKey: "badgeOmanStandard" },
  { id: "debit", nameKey: "methodDebit", badgeKey: "badgeDirectPay" },
  { id: "apple", nameKey: "methodApple", badgeKey: "badgeOneTap" },
  { id: "benefit", nameKey: "methodBenefit", badgeKey: "badgeCrossBorder" },
] as const;

const seasonalPeaks: { id: PeakId; milestoneKey: string; descKey: string; labelKey: string }[] = [
  {
    id: "peak1",
    labelKey: "peak1",
    milestoneKey: "seasonalMilestone1",
    descKey: "peak1Desc",
  },
  {
    id: "peak2",
    labelKey: "peak2",
    milestoneKey: "seasonalMilestone2",
    descKey: "peak2Desc",
  },
  {
    id: "peak3",
    labelKey: "peak3",
    milestoneKey: "seasonalMilestone3",
    descKey: "peak3Desc",
  },
];

// Deterministic orbital coordinates (60deg intervals starting at 12 o'clock)
const ORBITAL_COORDS = differentiators.map((_, idx) => {
  const angleDeg = idx * 60 - 90;
  const rad = (angleDeg * Math.PI) / 180;
  const radius = 40.5;
  return {
    angleDeg,
    spokeDeg: idx * 60,
    leftPct: `${(50 + radius * Math.cos(rad)).toFixed(3)}%`,
    topPct: `${(50 + radius * Math.sin(rad)).toFixed(3)}%`,
  };
});

const DIAL_TICKS = Array.from({ length: 12 }, (_, idx) => idx * 30);

function useQuickToHighlight() {
  const containerRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);
  const wTo = useRef<gsap.QuickToFunc | null>(null);
  const hTo = useRef<gsap.QuickToFunc | null>(null);
  const oTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const containerEl = containerRef.current;
    const hlEl = highlightRef.current;
    if (!containerEl || !hlEl) return;

    const ctx = gsap.context(() => {
      xTo.current = gsap.quickTo(hlEl, "x", { duration: 0.24, ease: "power3.out" });
      yTo.current = gsap.quickTo(hlEl, "y", { duration: 0.24, ease: "power3.out" });
      wTo.current = gsap.quickTo(hlEl, "width", { duration: 0.22, ease: "power3.out" });
      hTo.current = gsap.quickTo(hlEl, "height", { duration: 0.22, ease: "power3.out" });
      oTo.current = gsap.quickTo(hlEl, "opacity", { duration: 0.16, ease: "power2.out" });
    }, containerEl);

    return () => ctx.revert();
  }, []);

  const moveHighlight = useCallback((cardEl: HTMLElement | null, immediate = false) => {
    const containerEl = containerRef.current;
    const hlEl = highlightRef.current;
    if (!containerEl || !hlEl) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!cardEl) {
      if (immediate || prefersReducedMotion) {
        gsap.set(hlEl, { opacity: 0 });
      } else {
        oTo.current?.(0);
      }
      return;
    }

    const containerRect = containerEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const x = cardRect.left - containerRect.left;
    const y = cardRect.top - containerRect.top;

    if (immediate || prefersReducedMotion) {
      gsap.set(hlEl, {
        x,
        y,
        width: cardRect.width,
        height: cardRect.height,
        opacity: 1,
      });
      return;
    }

    xTo.current?.(x);
    yTo.current?.(y);
    wTo.current?.(cardRect.width);
    hTo.current?.(cardRect.height);
    oTo.current?.(1);
  }, []);

  return { containerRef, highlightRef, moveHighlight };
}

export default function DigitalExperienceSection() {
  const t = useTranslations("HomePage");
  const tDiff = useTranslations("Differentiators");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const { onOpen: openQuoteModal } = useQuoteModal();

  // Interactive Workbench State
  const [activeCapability, setActiveCapability] = useState<CapabilityId>("payments");
  const [activeMethod, setActiveMethod] = useState<string>("thawani");
  const [paidSimulated, setPaidSimulated] = useState(false);
  const [whatsappConfirmed, setWhatsappConfirmed] = useState(false);
  const [bilingualView, setBilingualView] = useState<"ar" | "en">(isRtl ? "ar" : "en");
  const [activePeak, setActivePeak] = useState<PeakId>("peak1");

  // Interactive Execution Pillars State
  const [activePillarIndex, setActivePillarIndex] = useState(0);

  const stageContentRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const bezelRef = useRef<HTMLDivElement>(null);
  const hubContentRef = useRef<HTMLDivElement>(null);
  const degreeRef = useRef<HTMLSpanElement>(null);
  const displayedDegRef = useRef(0);
  const nodeInnerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const capProgressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const spineProgressRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const dialRotationRef = useRef(0);

  const capHighlight = useQuickToHighlight();

  const workbenchCycle = useAutoCycle<HTMLDivElement>({
    intervalMs: WORKBENCH_CYCLE_MS,
    onTick: () => {
      setActiveCapability((prev) => {
        const nextIdx = (CAPABILITY_ORDER.indexOf(prev) + 1) % CAPABILITY_ORDER.length;
        return CAPABILITY_ORDER[nextIdx];
      });
    },
  });

  const pillarCycle = useAutoCycle<HTMLDivElement>({
    intervalMs: PILLAR_CYCLE_MS,
    onTick: () => {
      setActivePillarIndex((prev) => (prev + 1) % differentiators.length);
    },
  });

  const capabilities = [
    {
      id: "payments" as const,
      icon: CreditCard,
      tag: t("gccCards.paymentsTag"),
      title: t("gccCards.paymentsTitle"),
      desc: t("gccCards.paymentsDesc"),
      metricLabel: t("gccCards.paymentsVerified"),
      metricIcon: ShieldCheck,
    },
    {
      id: "whatsapp" as const,
      icon: MessageCircle,
      tag: t("gccCards.whatsappTag"),
      title: t("gccCards.whatsappTitle"),
      desc: t("gccCards.whatsappDesc"),
      metricLabel: t("gccCards.whatsappStat"),
      metricIcon: Zap,
    },
    {
      id: "bilingual" as const,
      icon: Languages,
      tag: t("gccCards.bilingualTag"),
      title: t("gccCards.bilingualTitle"),
      desc: t("gccCards.bilingualDesc"),
      metricLabel: t("gccCards.bilingualStatus"),
      metricIcon: CheckCircle2,
    },
    {
      id: "seasonal" as const,
      icon: CalendarDays,
      tag: t("gccCards.seasonalTag"),
      title: t("gccCards.seasonalTitle"),
      desc: t("gccCards.seasonalDesc"),
      metricLabel: t("gccCards.seasonalStat"),
      metricIcon: TrendingUp,
    },
  ];

  const currentCapability =
    capabilities.find((item) => item.id === activeCapability) ?? capabilities[0];
  const currentMethod =
    paymentMethods.find((item) => item.id === activeMethod) ?? paymentMethods[0];
  const currentPeak =
    seasonalPeaks.find((item) => item.id === activePeak) ?? seasonalPeaks[0];
  const currentPillar = differentiators[activePillarIndex] ?? differentiators[0];

  // Smooth GSAP transition when switching the active GCC capability sandbox
  useEffect(() => {
    const el = stageContentRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power2.out", clearProps: "transform" }
    );
    return () => {
      tween.kill();
    };
  }, [activeCapability]);

  // Shortest-path GSAP orbital compass rotation + counter-rotation + smooth degree readout
  useEffect(() => {
    const wheelEl = wheelRef.current;
    const bezelEl = bezelRef.current;
    const hubEl = hubContentRef.current;
    const degEl = degreeRef.current;
    const uprightNodes = nodeInnerRefs.current.filter(
      (node): node is HTMLSpanElement => node !== null
    );
    if (!wheelEl) return;

    const targetDeg = activePillarIndex * 60;
    const targetMod = -targetDeg;
    const current = dialRotationRef.current;
    const delta = ((((targetMod - current) % 360) + 540) % 360) - 180;
    const nextRotation = current + delta;
    dialRotationRef.current = nextRotation;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      gsap.set(wheelEl, { rotation: nextRotation });
      if (bezelEl) gsap.set(bezelEl, { rotation: nextRotation * -0.5 });
      if (uprightNodes.length) gsap.set(uprightNodes, { rotation: -nextRotation });
      displayedDegRef.current = targetDeg;
      if (degEl) degEl.textContent = `${targetDeg}°`;
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(wheelEl, {
        rotation: nextRotation,
        duration: 0.62,
        ease: "power3.out",
        overwrite: "auto",
      });

      if (bezelEl) {
        gsap.to(bezelEl, {
          rotation: nextRotation * -0.5,
          duration: 0.72,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (uprightNodes.length) {
        gsap.to(uprightNodes, {
          rotation: -nextRotation,
          duration: 0.62,
          ease: "power3.out",
          overwrite: "auto",
        });
      }

      if (degEl) {
        const proxy = { val: displayedDegRef.current };
        gsap.to(proxy, {
          val: targetDeg,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
          onUpdate: () => {
            displayedDegRef.current = proxy.val;
            degEl.textContent = `${Math.round(proxy.val)}°`;
          },
        });
      }

      if (hubEl) {
        gsap.fromTo(
          hubEl,
          { opacity: 0.35, y: 6 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", clearProps: "transform" }
        );
      }
    });

    return () => ctx.revert();
  }, [activePillarIndex]);

  // Animate thin edge progress indicator for active GCC capability tab
  useEffect(() => {
    const activeIdx = CAPABILITY_ORDER.indexOf(activeCapability);
    capProgressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      if (!workbenchCycle.isRunning || idx !== activeIdx) {
        gsap.killTweensOf(bar);
        gsap.set(bar, { scaleX: 0 });
      }
    });

    const activeBar = capProgressRefs.current[activeIdx];
    if (!workbenchCycle.isRunning || !activeBar) return;

    const tween = gsap.fromTo(
      activeBar,
      { scaleX: 0 },
      { scaleX: 1, duration: WORKBENCH_CYCLE_MS / 1000, ease: "none" }
    );
    return () => {
      tween.kill();
    };
  }, [activeCapability, workbenchCycle.isRunning]);

  // Animate thin edge progress indicator for expanded Execution Pillar row
  useEffect(() => {
    spineProgressRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      if (!pillarCycle.isRunning || idx !== activePillarIndex) {
        gsap.killTweensOf(bar);
        gsap.set(bar, { scaleX: 0 });
      }
    });

    const activeBar = spineProgressRefs.current[activePillarIndex];
    if (!pillarCycle.isRunning || !activeBar) return;

    const tween = gsap.fromTo(
      activeBar,
      { scaleX: 0 },
      { scaleX: 1, duration: PILLAR_CYCLE_MS / 1000, ease: "none" }
    );
    return () => {
      tween.kill();
    };
  }, [activePillarIndex, pillarCycle.isRunning]);

  const ActiveCapIcon = currentCapability.icon;
  const ActiveMetricIcon = currentCapability.metricIcon;
  const ActivePillarIcon = currentPillar.icon;

  return (
    <section
      id="digital-experience"
      className="relative w-full overflow-x-clip bg-background py-10 md:py-14 lg:py-16"
    >
      <AmbientRefractiveWash variant="section" />

      <div className="container relative z-10 px-4 md:px-6">
        {/* Section Editorial Header */}
        <div className="mb-8 max-w-3xl md:mb-10">
          <Reveal variant="blur-rise">
            <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              {t("experienceBadge")}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={0.08}>
            <h2 className="font-headline text-balance text-3xl font-light leading-[1.22] tracking-tight text-foreground sm:text-4xl lg:text-5xl rtl:leading-[1.34]">
              {t("experienceTitle")}
            </h2>
          </Reveal>

          <Reveal variant="rise" delay={0.14}>
            <p className="mt-4 text-lg font-light leading-relaxed text-muted-foreground md:text-xl">
              {t("experienceSubtitle")}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={0.2}>
            <div className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted-foreground/90 md:text-lg">
              {t.rich("experienceParagraph1", {
                p: (chunks) => <p>{chunks}</p>,
              })}
            </div>
          </Reveal>
        </div>

        {/* Interactive GCC Capability Workbench */}
        <div
          ref={workbenchCycle.containerRef}
          {...workbenchCycle.containerProps}
          className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6"
        >
          {/* Left Rail: Interactive Capability Selector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
              {t("gccCards.mock.capabilityLabel")}
            </p>

            <div
              ref={capHighlight.containerRef}
              onMouseLeave={() => capHighlight.moveHighlight(null)}
              role="tablist"
              aria-label={t("gccCards.mock.capabilityLabel")}
              className="relative flex flex-1 flex-col gap-2.5"
            >
              <div
                ref={capHighlight.highlightRef}
                aria-hidden="true"
                style={{ left: 0, top: 0 }}
                className="pointer-events-none absolute z-0 rounded-2xl bg-card shadow-md ring-1 ring-accent/25 opacity-0 will-change-transform"
              />

              {capabilities.map((cap, idx) => {
                const Icon = cap.icon;
                const isSelected = activeCapability === cap.id;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      workbenchCycle.markManualInteraction();
                      setActiveCapability(cap.id);
                    }}
                    onMouseEnter={(e) => capHighlight.moveHighlight(e.currentTarget)}
                    onFocus={(e) => capHighlight.moveHighlight(e.currentTarget)}
                    className={cn(
                      "group relative z-10 flex w-full cursor-pointer items-center justify-between gap-3.5 overflow-hidden rounded-2xl p-4 text-start transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                      isSelected
                        ? "bg-card shadow-sm ring-1 ring-accent/45"
                        : "bg-card/65 hover:bg-transparent ring-1 ring-border/40"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        className={cn(
                          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200",
                          isSelected
                            ? "bg-accent text-accent-foreground shadow-xs"
                            : "bg-accent/10 text-accent-ink group-hover:bg-accent/20"
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>

                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-accent-ink">
                          {cap.tag}
                        </span>
                        <span className="mt-0.5 block truncate font-headline text-base font-medium text-foreground">
                          {cap.title}
                        </span>
                      </div>
                    </div>

                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 transition-transform duration-200",
                        isSelected
                          ? "text-accent-ink translate-x-0.5 rtl:-translate-x-0.5"
                          : "text-muted-foreground/60 group-hover:text-foreground",
                        isRtl && "-scale-x-100"
                      )}
                    />

                    {/* Subtle Auto-Advance Edge Progress Track */}
                    <span
                      ref={(el) => {
                        capProgressRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-start scale-x-0 bg-accent/80"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage: Live Interactive Sandbox Panel */}
          <div className="flex lg:col-span-7">
            <div
              role="tabpanel"
              aria-label={currentCapability.title}
              className="flex w-full flex-col justify-between rounded-2xl bg-card/90 p-5 shadow-sm ring-1 ring-border/55 sm:p-7"
            >
              <div ref={stageContentRef} className="flex h-full flex-col justify-between gap-5">
                {/* Active Capability Header */}
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                      <ActiveCapIcon className="h-4 w-4" aria-hidden="true" />
                      <span>{currentCapability.tag}</span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <ActiveMetricIcon
                        className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                      <span>{currentCapability.metricLabel}</span>
                    </span>
                  </div>

                  <h3 className="font-headline text-2xl font-light tracking-tight text-foreground sm:text-[1.75rem]">
                    {currentCapability.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {currentCapability.desc}
                  </p>
                </div>

                {/* Live Capability Playground */}
                {activeCapability === "payments" && (
                  <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 sm:p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {t("gccCards.mock.checkoutTitle")}
                      </span>
                      <span className="font-mono text-sm font-semibold tabular-nums text-accent-ink">
                        {t("gccCards.mock.checkoutAmount")}
                      </span>
                    </div>

                    <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {paymentMethods.map((method) => {
                        const isSelected = activeMethod === method.id;
                        return (
                          <button
                            key={method.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => {
                              setActiveMethod(method.id);
                              setPaidSimulated(false);
                            }}
                            className={cn(
                              "flex cursor-pointer flex-col justify-between rounded-xl border p-3 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                              isSelected
                                ? "border-accent/60 bg-accent/15 text-foreground shadow-xs"
                                : "border-border/50 bg-card/85 text-muted-foreground hover:border-border hover:text-foreground"
                            )}
                          >
                            <span className="truncate text-xs font-semibold text-foreground">
                              {t(`gccCards.mock.${method.nameKey}`)}
                            </span>
                            <span className="mt-1 text-[11px] text-muted-foreground">
                              {t(`gccCards.mock.${method.badgeKey}`)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/45 pt-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />
                        <span>
                          {t("gccCards.mock.gatewayStandard")} •{" "}
                          <strong className="font-medium text-foreground">
                            {t(`gccCards.mock.${currentMethod.nameKey}`)}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {paidSimulated && (
                          <button
                            type="button"
                            onClick={() => setPaidSimulated(false)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border/60 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground whitespace-nowrap shrink-0 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                          >
                            <RotateCcw className="h-3 w-3" aria-hidden="true" />
                            <span>{t("gccCards.mock.resetCheckout")}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setPaidSimulated(true)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 shadow-sm transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            paidSimulated
                              ? "bg-emerald-600 text-white"
                              : "bg-primary text-primary-foreground hover:opacity-90"
                          )}
                        >
                          {paidSimulated ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t("gccCards.mock.verifiedSettled")}</span>
                            </>
                          ) : (
                            <>
                              <span>{t("gccCards.mock.testCheckout")}</span>
                              <ArrowUpRight
                                className={cn("h-3.5 w-3.5", isRtl && "-scale-x-100")}
                                aria-hidden="true"
                              />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeCapability === "whatsapp" && (
                  <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 sm:p-5">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {t("gccCards.mock.deskName")}
                      </span>
                      <span className="font-mono text-xs tabular-nums text-accent-ink">
                        {t("gccCards.mock.funnelLabel")}
                      </span>
                    </div>

                    <div className="space-y-2.5 rounded-xl bg-background/50 p-3.5">
                      <div className="flex justify-end">
                        <div className="max-w-[85%] rounded-xl rounded-tr-none border border-accent/20 bg-accent/15 px-3.5 py-2 text-xs leading-relaxed text-foreground">
                          <p>{t("gccCards.whatsappUserMsg")}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-muted-foreground">
                            <span>{t("gccCards.mock.timeUser")}</span>
                            <Check className="h-3 w-3 text-accent-ink" aria-hidden="true" />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-start">
                        <div className="max-w-[85%] rounded-xl rounded-tl-none bg-card px-3.5 py-2 text-xs leading-relaxed text-foreground shadow-xs">
                          <p className="mb-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                            {t("gccCards.mock.deskName")}
                          </p>
                          <p>{t("gccCards.whatsappReplyMsg")}</p>
                          <div className="mt-1 flex items-center justify-end text-[11px] text-muted-foreground">
                            <span>{t("gccCards.mock.timeReply")}</span>
                          </div>
                        </div>
                      </div>

                      {whatsappConfirmed && (
                        <div className="flex justify-end">
                          <div className="inline-flex items-center gap-1.5 rounded-xl rounded-tr-none bg-emerald-600/15 px-3.5 py-2 text-xs font-medium text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{t("gccCards.mock.slotConfirmed")}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-border/45 pt-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setWhatsappConfirmed((prev) => !prev)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            whatsappConfirmed
                              ? "border border-border/60 bg-card text-muted-foreground hover:text-foreground"
                              : "bg-primary text-primary-foreground hover:opacity-90"
                          )}
                        >
                          {whatsappConfirmed ? (
                            <>
                              <RotateCcw className="h-3 w-3" aria-hidden="true" />
                              <span>{t("gccCards.mock.resetChat")}</span>
                            </>
                          ) : (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t("gccCards.mock.confirmSlot")}</span>
                            </>
                          )}
                        </button>
                      </div>

                      <a
                        href="https://api.whatsapp.com/send?phone=96879223620"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/35 bg-emerald-600/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:text-emerald-300"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t("gccCards.mock.openWhatsapp")}</span>
                        <ArrowUpRight
                          className={cn("h-3 w-3", isRtl && "-scale-x-100")}
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                )}

                {activeCapability === "bilingual" && (
                  <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 sm:p-5">
                    <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {t("gccCards.mock.sandboxTitle")}
                      </span>

                      <div className="inline-flex rounded-full border border-border/50 bg-background/70 p-0.5">
                        <button
                          type="button"
                          aria-pressed={bilingualView === "ar"}
                          onClick={() => setBilingualView("ar")}
                          className={cn(
                            "cursor-pointer rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            bilingualView === "ar"
                              ? "bg-card text-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {t("gccCards.mock.viewAr")}
                        </button>
                        <button
                          type="button"
                          aria-pressed={bilingualView === "en"}
                          onClick={() => setBilingualView("en")}
                          className={cn(
                            "cursor-pointer rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                            bilingualView === "en"
                              ? "bg-card text-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground"
                          )}
                        >
                          {t("gccCards.mock.viewEn")}
                        </button>
                      </div>
                    </div>

                    <div
                      dir={bilingualView === "ar" ? "rtl" : "ltr"}
                      className="rounded-xl border border-border/45 bg-card/85 p-5 text-start shadow-xs"
                    >
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-accent-ink">
                          {bilingualView === "ar" ? "DIR: RTL • AR" : "DIR: LTR • EN"}
                        </span>
                        <span className="h-1.5 w-12 rounded-full bg-accent/35" aria-hidden="true" />
                      </div>

                      {bilingualView === "ar" ? (
                        <div className="space-y-1.5">
                          <p className="font-headline text-lg font-medium leading-snug text-foreground">
                            {t("gccCards.bilingualArPreview")}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("gccCards.mock.arPreviewBody")}
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <p className="font-headline text-lg font-medium leading-snug text-foreground">
                            {t("gccCards.bilingualEnPreview")}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {t("gccCards.mock.enPreviewBody")}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeCapability === "seasonal" && (
                  <div className="rounded-xl border border-border/50 bg-secondary/30 p-4 sm:p-5">
                    <div className="mb-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {seasonalPeaks.map((peak) => {
                        const isSelected = activePeak === peak.id;
                        return (
                          <button
                            key={peak.id}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setActivePeak(peak.id)}
                            className={cn(
                              "cursor-pointer rounded-xl border p-3.5 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                              isSelected
                                ? "border-accent/60 bg-accent/15 text-foreground shadow-xs"
                                : "border-border/50 bg-card/85 text-muted-foreground hover:border-border hover:text-foreground"
                            )}
                          >
                            <span className="block font-mono text-[11px] font-semibold tabular-nums text-accent-ink">
                              {t(`gccCards.mock.${peak.labelKey}`)}
                            </span>
                            <span className="mt-1 block text-xs font-semibold text-foreground sm:text-sm">
                              {t(`gccCards.${peak.milestoneKey}`)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/45 bg-card/85 p-4">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-foreground">
                          {t(`gccCards.${currentPeak.milestoneKey}`)}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                          {t(`gccCards.mock.${currentPeak.descKey}`)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={openQuoteModal}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground whitespace-nowrap shrink-0 shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span>{t("gccCards.mock.seasonalCta")}</span>
                        <ArrowUpRight
                          className={cn("h-3.5 w-3.5", isRtl && "-scale-x-100")}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section Header for Interactive Core Execution Pillars */}
        <div className="mt-12 mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end md:mt-14">
          <div>
            <h3 className="font-headline text-balance text-2xl font-light tracking-tight text-foreground sm:text-3xl">
              {t("gccCards.differentiatorsTitle")}
            </h3>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground sm:text-base">
              {t("gccCards.differentiatorsSubtitle")}
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {t("gccCards.mock.pillarsLabel")}
          </span>
        </div>

        {/* Interactive 6-Axis Orbital Compass + Kinetic Typographic Spine */}
        <div
          ref={pillarCycle.containerRef}
          {...pillarCycle.containerProps}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Axis Instrument: Interactive Rotating Orbital Compass */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  pillarCycle.markManualInteraction();
                  setActivePillarIndex((prev) => (prev + 1) % differentiators.length);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  pillarCycle.markManualInteraction();
                  setActivePillarIndex((prev) =>
                    prev === 0 ? differentiators.length - 1 : prev - 1
                  );
                }
              }}
              className="relative aspect-square w-full max-w-[330px] select-none sm:max-w-[390px]"
            >
              {/* Soft radial ambient halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[8%] rounded-full bg-radial from-accent/15 via-accent/5 to-transparent blur-2xl"
              />

              {/* Counter-tempo precision bezel with degree tick marks */}
              <div
                ref={bezelRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-[2%] rounded-full border border-border/50 will-change-transform"
              >
                {DIAL_TICKS.map((deg) => (
                  <span
                    key={deg}
                    style={{
                      left: "50%",
                      top: 0,
                      transformOrigin: "50% 50%",
                      transform: `translateX(-50%) rotate(${deg}deg)`,
                      height: "100%",
                    }}
                    className="absolute block w-px"
                  >
                    <span
                      className={cn(
                        "block w-px bg-border/80",
                        deg % 60 === 0 ? "h-2.5 bg-accent/60" : "h-1.5"
                      )}
                    />
                  </span>
                ))}
              </div>

              {/* Stationary 12-o'clock crown reticle */}
              <div
                aria-hidden="true"
                style={{ left: "50%", top: "0.5%", transform: "translateX(-50%)" }}
                className="pointer-events-none absolute z-30 flex flex-col items-center"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-sm ring-4 ring-background" />
              </div>

              {/* Rotating Orbital Ring + Spokes + 6 Upright Pillar Nodes */}
              <div
                ref={wheelRef}
                className="absolute inset-0 will-change-transform"
              >
                {/* Orbital ring track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[9.5%] rounded-full border border-border/60"
                />

                {/* 6 Radial Hairline Spokes */}
                {ORBITAL_COORDS.map((coord, idx) => {
                  const isSelected = activePillarIndex === idx;
                  return (
                    <span
                      key={differentiators[idx].key}
                      aria-hidden="true"
                      style={{
                        left: "50%",
                        top: "50%",
                        width: "1px",
                        height: "40.5%",
                        transformOrigin: "50% 100%",
                        transform: `translate(-50%, -100%) rotate(${coord.spokeDeg}deg)`,
                      }}
                      className={cn(
                        "pointer-events-none absolute transition-colors duration-300",
                        isSelected ? "bg-accent/75" : "bg-border/40"
                      )}
                    />
                  );
                })}

                {/* 6 Orbiting Interactive Nodes */}
                {differentiators.map((item, idx) => {
                  const Icon = item.icon;
                  const coord = ORBITAL_COORDS[idx];
                  const isSelected = activePillarIndex === idx;

                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-label={tDiff(item.key)}
                      aria-pressed={isSelected}
                      onClick={() => {
                        pillarCycle.markManualInteraction();
                        setActivePillarIndex(idx);
                      }}
                      style={{
                        left: coord.leftPct,
                        top: coord.topPct,
                        transform: "translate(-50%, -50%)",
                      }}
                      className={cn(
                        "group absolute z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:h-14 sm:w-14",
                        isSelected
                          ? "scale-110 bg-accent text-accent-foreground shadow-lg ring-4 ring-background"
                          : "bg-card text-muted-foreground shadow-sm ring-1 ring-border/70 hover:scale-105 hover:text-foreground hover:ring-accent/60"
                      )}
                    >
                      <span
                        ref={(el) => {
                          nodeInnerRefs.current[idx] = el;
                        }}
                        className="flex items-center justify-center will-change-transform"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Central Precision Compass Core */}
              <div className="pointer-events-none absolute inset-[25%] z-10 flex items-center justify-center rounded-full bg-card/95 p-4 text-center shadow-lg ring-1 ring-border/70 backdrop-blur-md">
                <div ref={hubContentRef} className="pointer-events-auto flex flex-col items-center">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent-ink ring-1 ring-accent/30">
                    <ActivePillarIcon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <h4 className="font-headline text-sm font-semibold leading-snug text-foreground sm:text-base">
                    {tDiff(currentPillar.key)}
                  </h4>

                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label={t("gccCards.mock.pillarPrevious")}
                      onClick={() => {
                        pillarCycle.markManualInteraction();
                        setActivePillarIndex((prev) =>
                          prev === 0 ? differentiators.length - 1 : prev - 1
                        );
                      }}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowLeft
                        className={cn("h-3.5 w-3.5", isRtl && "-scale-x-100")}
                        aria-hidden="true"
                      />
                    </button>

                    <span
                      ref={degreeRef}
                      className="min-w-[3.25rem] font-mono text-[11px] font-medium tabular-nums text-muted-foreground"
                    >
                      0°
                    </span>

                    <button
                      type="button"
                      aria-label={t("gccCards.mock.pillarNext")}
                      onClick={() => {
                        pillarCycle.markManualInteraction();
                        setActivePillarIndex((prev) =>
                          prev === differentiators.length - 1 ? 0 : prev + 1
                        );
                      }}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-background/80 text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      <ArrowRight
                        className={cn("h-3.5 w-3.5", isRtl && "-scale-x-100")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Instrument: Kinetic Expanding Typographic Spine */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border/50 border-y border-border/50">
              {differentiators.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activePillarIndex === idx;

                return (
                  <div
                    key={item.key}
                    className={cn(
                      "group relative overflow-hidden transition-colors duration-300",
                      isSelected ? "bg-accent/[0.04]" : "hover:bg-accent/[0.02]"
                    )}
                  >
                    {/* Active Start-Edge Luminous Indicator Line */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute inset-y-3 start-0 w-[3px] rounded-full bg-accent transition-all duration-300",
                        isSelected ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0"
                      )}
                    />

                    <button
                      type="button"
                      aria-expanded={isSelected}
                      onClick={() => {
                        pillarCycle.markManualInteraction();
                        setActivePillarIndex(idx);
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-5 sm:py-5"
                    >
                      <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                            isSelected
                              ? "bg-accent text-accent-foreground shadow-xs"
                              : "bg-secondary/70 text-muted-foreground group-hover:text-foreground"
                          )}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>

                        <span
                          className={cn(
                            "font-headline tracking-tight transition-all duration-300",
                            isSelected
                              ? "text-xl font-medium text-foreground sm:text-2xl"
                              : "text-base font-light text-muted-foreground group-hover:text-foreground sm:text-lg"
                          )}
                        >
                          {tDiff(item.key)}
                        </span>
                      </div>

                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-4 shrink-0 transition-transform duration-300",
                          isSelected
                            ? "rotate-90 text-accent-ink"
                            : "text-muted-foreground/60 group-hover:text-foreground",
                          !isSelected && isRtl && "-scale-x-100"
                        )}
                      />
                    </button>

                    {/* Smooth CSS Grid Accordion Body (Zero Layout Thrash) */}
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                        isSelected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="flex flex-col justify-between gap-4 ps-16 pe-4 pb-5 sm:flex-row sm:items-end sm:ps-[4.5rem] sm:pe-5">
                          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {tDiff(`${item.key}Desc`)}
                          </p>

                          <button
                            type="button"
                            onClick={openQuoteModal}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground whitespace-nowrap shrink-0 self-start shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:self-auto"
                          >
                            <span>{t("gccCards.mock.activePillarCta")}</span>
                            <ArrowUpRight
                              className={cn("h-3.5 w-3.5", isRtl && "-scale-x-100")}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Subtle Auto-Cycle Bottom Edge Progress Track */}
                    <span
                      ref={(el) => {
                        spineProgressRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-start scale-x-0 bg-accent/70"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
