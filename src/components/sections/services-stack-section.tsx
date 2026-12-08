"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { services } from "@/lib/services";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from "next-intl";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/reveal";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import ServicesCardStackCanvas, {
  type CardStackCanvasItem,
  type CardStackLiveFrame,
} from "@/components/canvas/services-card-stack-canvas";
import {
  clampRange,
  computeCardMorphMetrics,
  computeOverlapClipMetrics,
  resolveActiveServiceIndex,
} from "@/lib/services-morph-math";
import {
  ArrowUpRight,
  Globe,
  ShoppingBag,
  Bot,
  TrendingUp,
  Share2,
  Search,
  Check,
} from "lucide-react";

const SERVICE_META: Record<
  string,
  {
    category: "platforms" | "growth";
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  }
> = {
  "web-design-company-oman": {
    category: "platforms",
    icon: Globe,
  },
  "ecommerce-development-muscat": {
    category: "platforms",
    icon: ShoppingBag,
  },
  "ai-solutions-muscat": {
    category: "platforms",
    icon: Bot,
  },
  "digital-marketing-oman": {
    category: "growth",
    icon: TrendingUp,
  },
  "social-media-management-muscat": {
    category: "growth",
    icon: Share2,
  },
  "seo-company-oman": {
    category: "growth",
    icon: Search,
  },
};

const ALLOWED_SLUGS = [
  "web-design-company-oman",
  "ecommerce-development-muscat",
  "digital-marketing-oman",
  "seo-company-oman",
  "ai-solutions-muscat",
  "social-media-management-muscat",
] as const;

type LenisLike = {
  on?: (event: string, cb: () => void) => void;
  off?: (event: string, cb: () => void) => void;
};

export default function ServicesStackSection() {
  const t = useTranslations("HomePage");
  const tServices = useTranslations("Services");
  const locale = useLocale();
  const isRtl = locale === "ar";

  const cards = useMemo(
    () =>
      services
        .filter((service) =>
          ALLOWED_SLUGS.includes(service.slug as (typeof ALLOWED_SLUGS)[number]),
        )
        .sort(
          (a, b) =>
            ALLOWED_SLUGS.indexOf(a.slug as (typeof ALLOWED_SLUGS)[number]) -
            ALLOWED_SLUGS.indexOf(b.slug as (typeof ALLOWED_SLUGS)[number]),
        )
        .map((service) => {
          const image = PlaceHolderImages.find((p) => p.id === service.imageId);
          const meta = SERVICE_META[service.slug];
          return {
            slug: service.slug,
            title: tServices(`${service.slug}.title`),
            src:
              service.imageUrl ||
              image?.imageUrl ||
              "/images/services/website-design.jpg",
            description: tServices(`${service.slug}.shortDescription`),
            href: `/services/${locale === "ar" ? service.arabicSlug : service.slug}`,
            meta,
            tag: t(`servicesStack.${service.slug}.tag`),
            deliverables: [
              t(`servicesStack.${service.slug}.deliverable1`),
              t(`servicesStack.${service.slug}.deliverable2`),
              t(`servicesStack.${service.slug}.deliverable3`),
            ],
          };
        }),
    [locale, t, tServices],
  );

  const slugs = useMemo(() => cards.map((c) => c.slug), [cards]);
  const canvasCards: CardStackCanvasItem[] = useMemo(
    () => cards.map((c) => ({ slug: c.slug, src: c.src })),
    [cards],
  );

  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const progressFillRef = useRef<HTMLSpanElement>(null);

  const liveFrameRef = useRef<CardStackLiveFrame>({
    morphFloat: 0,
    scrollVelocity: 0,
    metrics: slugs.map((slug, idx) =>
      computeCardMorphMetrics(idx, 0, slugs.length, { slug, isRtl }),
    ),
  });

  const lastActiveIndexRef = useRef<number>(0);
  const syncDomFrameRef = useRef<(() => void) | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglActive, setWebglActive] = useState(false);
  const webglActiveRef = useRef(false);
  webglActiveRef.current = webglActive;
  const [webglLoadedMask, setWebglLoadedMask] = useState<boolean[]>(() =>
    cards.map(() => false),
  );

  const handleWebglStatusChange = useCallback(
    (active: boolean, loadedMask: boolean[]) => {
      webglActiveRef.current = active;
      setWebglActive(active);
      setWebglLoadedMask(loadedMask);
      syncDomFrameRef.current?.();
    },
    [],
  );

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const deckEl = deckRef.current;
    if (!sectionEl || !deckEl || slugs.length === 0) return;

    gsap.registerPlugin(ScrollTrigger);

    const motionQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    let prefersReducedMotion = Boolean(motionQuery?.matches);

    let currentProgress = 0;
    let smoothedVelocity = 0;
    let targetVelocity = 0;

    const applyCardFrame = (progress01: number, velocity: number) => {
      const { progress, morphFloat, activeIndex: nextActive } =
        resolveActiveServiceIndex(progress01, slugs.length);

      if (progressFillRef.current) {
        const visualScale = Math.max(0.06, progress);
        progressFillRef.current.style.transform = `scaleX(${visualScale.toFixed(4)})`;
      }

      if (nextActive !== lastActiveIndexRef.current) {
        lastActiveIndexRef.current = nextActive;
        setActiveIndex(nextActive);
      }

      const isCanvasRendering = webglActiveRef.current && !prefersReducedMotion;
      const nextMetrics = liveFrameRef.current.metrics;

      // Batch slot geometry reads before mutating styles to avoid layout thrashing
      const slotRects = slugs.map((_, idx) =>
        slotRefs.current[idx]?.getBoundingClientRect() ?? null,
      );

      for (let i = 0; i < slugs.length; i += 1) {
        const m = computeCardMorphMetrics(i, morphFloat, slugs.length, {
          scrollVelocity: prefersReducedMotion ? 0 : velocity,
          isRtl,
          slug: slugs[i],
        });
        nextMetrics[i] = m;
      }

      for (let i = 0; i < slugs.length; i += 1) {
        const m = nextMetrics[i];
        const cardEl = cardRefs.current[i];
        if (!cardEl) continue;

        if (prefersReducedMotion) {
          cardEl.style.transform = `translate3d(0, ${m.translateY.toFixed(2)}px, 0) scale(${m.scale.toFixed(4)})`;
          cardEl.style.opacity = "1";
          cardEl.style.clipPath = "none";
          cardEl.style.pointerEvents = "auto";
        } else {
          // Match DOM typography orientation cleanly to the Three.js curved/twisted slab
          const domRotYDeg = (m.twistRad * 11).toFixed(2);
          const domSkewYDeg = (m.twistRad * 2.2).toFixed(2);
          cardEl.style.transform = `translate3d(0, ${m.translateY.toFixed(2)}px, 0) scale(${m.scale.toFixed(4)}) rotateX(${m.rotateXDeg.toFixed(2)}deg) rotateY(${domRotYDeg}deg) skewY(${domSkewYDeg}deg)`;

          if (isCanvasRendering) {
            const curRect = slotRects[i];
            const nextRect = i + 1 < slugs.length ? slotRects[i + 1] : null;
            const nextMetric = i + 1 < slugs.length ? nextMetrics[i + 1] : null;

            const overlap = curRect
              ? computeOverlapClipMetrics(
                  curRect.top + m.translateY,
                  curRect.height,
                  m.scale,
                  nextRect && nextMetric
                    ? nextRect.top + nextMetric.translateY
                    : null,
                )
              : {
                  clipBottomLocalPx: null,
                  visibleOpacity: m.domOpacity,
                  interactive: m.domOpacity >= 0.2,
                };

            cardEl.style.opacity = overlap.visibleOpacity.toFixed(3);
            cardEl.style.clipPath =
              overlap.clipBottomLocalPx !== null
                ? `inset(0px 0px ${overlap.clipBottomLocalPx.toFixed(1)}px 0px)`
                : "none";
            cardEl.style.pointerEvents = overlap.interactive ? "auto" : "none";
          } else {
            cardEl.style.opacity = "1";
            cardEl.style.clipPath = "none";
            cardEl.style.pointerEvents = "auto";
          }
        }

        cardEl.style.borderRadius = `${m.borderRadiusPx.toFixed(1)}px`;
        cardEl.style.setProperty("--scroll-stack-dim", m.dimOpacity.toFixed(3));
      }

      liveFrameRef.current.morphFloat = morphFloat;
      liveFrameRef.current.scrollVelocity = velocity;
    };

    syncDomFrameRef.current = () => applyCardFrame(currentProgress, smoothedVelocity);
    applyCardFrame(0, 0);

    const morphProxy = { progress: 0 };
    const ctx = gsap.context(() => {
      gsap.to(morphProxy, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: deckEl,
          start: "top 150px",
          end: "bottom 560px",
          scrub: prefersReducedMotion ? true : 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            currentProgress = morphProxy.progress;
            targetVelocity = clampRange(self.getVelocity() / 1600, -1.5, 1.5);
            applyCardFrame(currentProgress, smoothedVelocity);
          },
        },
      });
    }, sectionRef);

    // Smoothly pump & decay scroll velocity so twist/wave settles cleanly when scroll stops
    const onTicker = (_time: number, deltaMs: number) => {
      if (prefersReducedMotion) return;
      const dt = Math.min(deltaMs * 0.001, 0.05);
      targetVelocity *= Math.exp(-6.5 * dt);
      const nextVel = smoothedVelocity + (targetVelocity - smoothedVelocity) * (1 - Math.exp(-10 * dt));
      if (Math.abs(nextVel - smoothedVelocity) > 0.001 || Math.abs(nextVel) > 0.002) {
        smoothedVelocity = Math.abs(nextVel) < 0.002 ? 0 : nextVel;
        applyCardFrame(currentProgress, smoothedVelocity);
      }
    };
    gsap.ticker.add(onTicker);

    // Keep ScrollTrigger tightly synced with sitewide Lenis smooth scroll
    const onLenisScroll = () => ScrollTrigger.update();
    let attachedLenis: LenisLike | undefined;
    const attachLenis = () => {
      const candidate = (window as unknown as { __lenis?: LenisLike }).__lenis;
      if (candidate && candidate !== attachedLenis && candidate.on) {
        attachedLenis?.off?.("scroll", onLenisScroll);
        attachedLenis = candidate;
        attachedLenis.on?.("scroll", onLenisScroll);
      }
    };
    attachLenis();
    const lenisAttachRaf = requestAnimationFrame(attachLenis);

    let refreshRaf = 0;
    const scheduleRefresh = () => {
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      refreshRaf = requestAnimationFrame(() => {
        refreshRaf = 0;
        ScrollTrigger.refresh();
      });
    };

    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(deckEl);

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      smoothedVelocity = 0;
      targetVelocity = 0;
      applyCardFrame(currentProgress, 0);
      ScrollTrigger.refresh();
    };
    motionQuery?.addEventListener?.("change", onMotionChange);

    const initRefreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(lenisAttachRaf);
      cancelAnimationFrame(initRefreshRaf);
      if (refreshRaf) cancelAnimationFrame(refreshRaf);
      syncDomFrameRef.current = null;
      gsap.ticker.remove(onTicker);
      resizeObserver.disconnect();
      motionQuery?.removeEventListener?.("change", onMotionChange);
      attachedLenis?.off?.("scroll", onLenisScroll);
      ctx.revert();
    };
  }, [slugs, isRtl]);

  const activeCard = cards[activeIndex] ?? cards[0];

  return (
    <section
      ref={sectionRef}
      id="services"
      // NOTE: no `overflow-hidden` here. An overflow ancestor becomes the sticky
      // scroll container and breaks both the sticky left column and card stack.
      className="relative w-full bg-background py-8 md:py-12 lg:py-16"
    >
      {/* Original subtle ambient refractive glass wash (kept untouched) */}
      <AmbientRefractiveWash variant="section" />

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* ---------- LEFT: sticky scroll-only editorial column (no index list) ---------- */}
          <div className="lg:sticky lg:top-[132px] lg:self-start">
            <Reveal variant="blur-rise">
              <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                {t("servicesBadge")}
              </p>
            </Reveal>

            <Reveal variant="rise" delay={0.08}>
              <h2 className="text-balance font-headline text-3xl font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {t("servicesTitle")}
              </h2>
            </Reveal>

            <Reveal variant="rise" delay={0.16}>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
                {t("servicesSubtitle")}
              </p>
            </Reveal>

            {activeCard && (
              <div className="mt-8 hidden max-w-sm border-t border-border/50 pt-5 lg:block">
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    dir="ltr"
                    className="font-mono text-xs tabular-nums tracking-[0.18em] text-accent-ink"
                  >
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(cards.length).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {activeCard.tag}
                  </span>
                </div>
                <p className="mt-2 truncate font-headline text-lg font-light text-foreground transition-colors duration-300">
                  {activeCard.title}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-border/60"
                >
                  <span
                    ref={progressFillRef}
                    className="block h-full w-full origin-left rtl:origin-right bg-accent will-change-transform"
                    style={{ transform: "scaleX(0.06)" }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* ---------- RIGHT: Three.js 3D curved/twisted liquid card deck ---------- */}
          <div className="relative w-full lg:-mt-6">
            <ServicesCardStackCanvas
              cards={canvasCards}
              slotRefs={slotRefs}
              liveFrameRef={liveFrameRef}
              isRtl={isRtl}
              onWebglStatusChange={handleWebglStatusChange}
            />

            <div
              ref={deckRef}
              className="relative z-10 px-0 sm:px-2 lg:px-4 [--stack-base:86px] [--stack-offset:10px] lg:[--stack-base:132px] lg:[--stack-offset:18px]"
              style={{ perspective: "1200px" }}
            >
              {cards.map((card, index) => {
                const Icon = card.meta?.icon || Globe;
                const isFocused = index === activeIndex;
                const webglHandlesMedia = webglActive && Boolean(webglLoadedMask[index]);

                return (
                  <Fragment key={card.slug}>
                    {index > 0 && (
                      <div
                        aria-hidden="true"
                        className="h-[92px] sm:h-[128px] lg:h-[168px]"
                      />
                    )}
                    <div
                      ref={(el) => {
                        slotRefs.current[index] = el;
                      }}
                      className="sticky"
                      style={{
                        top: `calc(var(--stack-base) + ${index} * var(--stack-offset))`,
                        marginBottom: `calc(${cards.length - 1 - index} * var(--stack-offset))`,
                        zIndex: index + 1,
                      }}
                    >
                      <Link
                        ref={(el) => {
                          cardRefs.current[index] = el;
                        }}
                        href={card.href}
                        data-service-card={card.slug}
                        data-active={isFocused ? "true" : "false"}
                        className={`group relative flex min-h-[19rem] w-full origin-top flex-col overflow-hidden rounded-[26px] border will-change-transform sm:min-h-[20rem] sm:flex-row ${
                          webglActive
                            ? "border-transparent bg-transparent shadow-none"
                            : "border-border/65 bg-card transition-[border-color,box-shadow] duration-300 data-[active=true]:border-accent/45 data-[active=true]:shadow-[0_24px_60px_-18px_rgba(15,23,42,0.18)]"
                        }`}
                      >
                        {/* Media (DOM fallback/badges while Three.js renders curved/twisted image slab) */}
                        <div className="relative h-36 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[40%]">
                          <Image
                            src={card.src}
                            alt={card.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 40vw"
                            className={`object-cover transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105 ${
                              webglHandlesMedia ? "opacity-0" : "opacity-100"
                            }`}
                          />
                          {!webglHandlesMedia && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent sm:bg-gradient-to-r sm:from-black/55 sm:via-black/10 sm:to-transparent" />
                          )}

                          <div className="relative z-10 flex items-center justify-between gap-2 p-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/75 text-white">
                              <Icon
                                className="h-4 w-4 text-accent"
                                strokeWidth={1.75}
                              />
                            </div>
                            {card.tag && (
                              <span className="rounded-md border border-white/15 bg-black/75 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-white">
                                {card.tag}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Body */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-4 sm:p-6">
                          <div>
                            <h3 className="font-headline text-xl font-light leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent-ink sm:text-2xl">
                              {card.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                              {card.description}
                            </p>

                            {card.deliverables && (
                              <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-border/45 pt-3 text-xs text-muted-foreground">
                                {card.deliverables.map((deliv) => (
                                  <li
                                    key={deliv}
                                    className="inline-flex items-center gap-1.5 font-medium"
                                  >
                                    <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                                    <span>{deliv}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                            <span className="font-semibold text-accent-ink">
                              {t("servicesExplore")}
                            </span>
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-90 rtl:group-hover:-translate-x-0.5" />
                            </span>
                          </div>
                        </div>

                        {/* Fallback CSS depth dim when WebGL card slab is inactive */}
                        {!webglActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black opacity-[var(--scroll-stack-dim,0)]"
                          />
                        )}
                      </Link>
                    </div>
                  </Fragment>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
