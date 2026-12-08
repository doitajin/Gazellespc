"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  Pause,
  Play,
  GripHorizontal,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  clampRange,
  computeShortestTargetOffset,
  computeTestimonialCardMetrics,
  deriveClientInitials,
  getPresetForTestimonialIndex,
  resolveNearestCircularIndex,
} from "@/lib/testimonials-carousel-math";
import type {
  TestimonialCanvasItem,
  TestimonialsLiveFrame,
} from "@/components/canvas/testimonials-carousel-canvas";

const TestimonialsCarouselCanvas = dynamic(
  () => import("@/components/canvas/testimonials-carousel-canvas"),
  { ssr: false },
);

export type Testimonial = {
  id?: number | string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  rating?: number;
  avatar?: string;
  highlight?: string;
};

type AnimatedTestimonialsProps = {
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplayInterval?: number;
  trustedCompanies?: string[];
  className?: string;
};

export function AnimatedTestimonials({
  testimonials,
  autoplay = true,
  autoplayInterval = 5400,
  trustedCompanies,
  className,
}: AnimatedTestimonialsProps) {
  const t = useTranslations("A11y");
  const locale = useLocale();
  const isRtl = locale === "ar";
  const shouldReduceMotion = Boolean(useReducedMotion());

  const count = testimonials.length;
  const [active, setActive] = useState(0);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [webglActive, setWebglActive] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);
  const cardDomRefs = useRef<Array<HTMLElement | null>>([]);
  const webglActiveRef = useRef(false);
  webglActiveRef.current = webglActive;

  const canvasItems: TestimonialCanvasItem[] = useMemo(
    () =>
      testimonials.map((item, idx) => ({
        id: item.id ?? idx,
        name: item.name,
        role: item.role,
        company: item.company,
        highlight: item.highlight,
        index: idx,
      })),
    [testimonials],
  );

  const liveFrameRef = useRef<TestimonialsLiveFrame>({
    virtualOffset: 0,
    velocity: 0,
    metrics: testimonials.map((_, idx) =>
      computeTestimonialCardMetrics(idx, 0, Math.max(1, testimonials.length), {
        velocity: 0,
        isRtl,
      }),
    ),
  });

  const animRef = useRef({
    virtualOffset: 0,
    targetOffset: 0,
    velocity: 0,
    dragging: false,
    dragStartX: 0,
    dragStartOffset: 0,
    lastPointerX: 0,
    lastPointerTime: 0,
    lastActiveIndex: 0,
    syncDom: () => {},
  });

  const handleWebglStatus = useCallback((nextActive: boolean) => {
    webglActiveRef.current = nextActive;
    setWebglActive(nextActive);
    animRef.current.syncDom();
  }, []);

  // Main requestAnimationFrame spring & DOM synchronization loop
  useEffect(() => {
    if (count === 0) return;

    const animState = animRef.current;
    let rafId = 0;
    let lastTime = performance.now();

    const applyFrame = () => {
      const state = animState;
      const metrics = liveFrameRef.current.metrics;
      const slotW = slotRef.current?.offsetWidth || 680;
      const isCanvas = webglActiveRef.current && !shouldReduceMotion;

      liveFrameRef.current.virtualOffset = state.virtualOffset;
      liveFrameRef.current.velocity = state.velocity;

      for (let i = 0; i < count; i += 1) {
        const m = computeTestimonialCardMetrics(i, state.virtualOffset, count, {
          velocity: shouldReduceMotion ? 0 : state.velocity,
          isRtl,
        });
        metrics[i] = m;

        const el = cardDomRefs.current[i];
        if (!el) continue;

        if (shouldReduceMotion) {
          const visible = i === state.lastActiveIndex;
          el.style.transform = "translate3d(0, 0, 0) scale(1)";
          el.style.opacity = visible ? "1" : "0";
          el.style.pointerEvents = visible ? "auto" : "none";
          el.style.zIndex = String(visible ? 20 : 1);
          continue;
        }

        const xPx = m.xOffsetRatio * slotW;
        const rotY = isCanvas ? (m.rotateYDeg * 0.25).toFixed(2) : m.rotateYDeg.toFixed(2);
        const skewY = (m.twistRad * 2.1).toFixed(2);
        el.style.transform = `translate3d(${xPx.toFixed(2)}px, 0, 0) scale(${m.scale.toFixed(4)}) rotateY(${rotY}deg) skewY(${skewY}deg)`;

        if (isCanvas) {
          // Foreground and cross-fading cards remain readable during morph transitions
          el.style.opacity = m.domOpacity.toFixed(3);
          el.style.pointerEvents = m.domOpacity >= 0.35 ? "auto" : "none";
        } else {
          el.style.opacity = m.opacity.toFixed(3);
          el.style.pointerEvents = m.focusStrength >= 0.55 ? "auto" : "none";
        }
        el.style.zIndex = String(m.zRank);
      }
    };

    animState.syncDom = applyFrame;
    applyFrame();

    const loop = (now: number) => {
      const state = animState;
      const dt = Math.min(Math.max((now - lastTime) * 0.001, 1e-4), 0.08);
      lastTime = now;

      if (!state.dragging) {
        const diff = state.targetOffset - state.virtualOffset;
        if (Math.abs(diff) > 0.0008 || Math.abs(state.velocity) > 0.004) {
          const factor = shouldReduceMotion ? 1 : 1 - Math.exp(-9.5 * dt);
          const nextOffset = state.virtualOffset + diff * factor;
          const instantVel = clampRange((nextOffset - state.virtualOffset) / Math.max(dt, 0.008), -4.5, 4.5);
          state.velocity = state.velocity + (instantVel - state.velocity) * Math.min(1, 12 * dt);
          state.virtualOffset = nextOffset;

          if (Math.abs(state.targetOffset - state.virtualOffset) < 0.0012 && Math.abs(state.velocity) < 0.02) {
            state.virtualOffset = state.targetOffset;
            state.velocity = 0;
          }
        } else if (state.velocity !== 0) {
          state.velocity = 0;
        }
      } else {
        // Gentle velocity decay while finger/cursor holds still during drag
        state.velocity *= Math.exp(-7 * dt);
        if (Math.abs(state.velocity) < 0.01) state.velocity = 0;
      }

      const nearest = resolveNearestCircularIndex(state.virtualOffset, count);
      if (nearest !== state.lastActiveIndex) {
        state.lastActiveIndex = nearest;
        setActive(nearest);
      }

      applyFrame();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      animState.syncDom = () => {};
    };
  }, [count, isRtl, shouldReduceMotion]);

  const goToTarget = useCallback(
    (nextTargetOffset: number, impulseVel = 0) => {
      const state = animRef.current;
      state.targetOffset = nextTargetOffset;
      if (impulseVel !== 0 && !shouldReduceMotion) {
        state.velocity = clampRange(state.velocity + impulseVel, -4.0, 4.0);
      }
      const nextIdx = resolveNearestCircularIndex(nextTargetOffset, count);
      if (nextIdx !== state.lastActiveIndex) {
        state.lastActiveIndex = nextIdx;
        setActive(nextIdx);
      }
    },
    [count, shouldReduceMotion],
  );

  const handleStep = useCallback(
    (stepDelta: number) => {
      if (count <= 1) return;
      const base = Math.round(animRef.current.targetOffset);
      goToTarget(base + stepDelta, stepDelta * 1.9);
    },
    [count, goToTarget],
  );

  const handleSelectIndex = useCallback(
    (targetIdx: number) => {
      if (count <= 1) return;
      const nextOffset = computeShortestTargetOffset(
        animRef.current.virtualOffset,
        targetIdx,
        count,
      );
      const direction = nextOffset >= animRef.current.virtualOffset ? 1 : -1;
      goToTarget(nextOffset, direction * 1.8);
    },
    [count, goToTarget],
  );

  const effectivePaused = Boolean(
    !autoplay || shouldReduceMotion || isUserPaused || isHovered || isDragging || count <= 1,
  );

  useEffect(() => {
    if (effectivePaused) return;
    const timer = window.setInterval(() => {
      handleStep(1);
    }, autoplayInterval);
    return () => window.clearInterval(timer);
  }, [effectivePaused, autoplayInterval, handleStep]);

  // Pointer drag / swipe interaction on carousel stage
  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a")) return;

    const state = animRef.current;
    state.dragging = true;
    state.dragStartX = e.clientX;
    state.dragStartOffset = state.virtualOffset;
    state.lastPointerX = e.clientX;
    state.lastPointerTime = performance.now();
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    if (!state.dragging) return;

    const cardWidth = slotRef.current?.offsetWidth || 680;
    const stride = cardWidth * 0.64;
    const rtlSign = isRtl ? -1 : 1;
    const totalDx = e.clientX - state.dragStartX;
    const nextOffset = state.dragStartOffset - (totalDx / stride) * rtlSign;

    const now = performance.now();
    const dtMs = Math.max(8, now - state.lastPointerTime);
    const dx = e.clientX - state.lastPointerX;
    const instVel = clampRange((-(dx / stride) * rtlSign) / (dtMs * 0.001), -4.5, 4.5);

    state.velocity = state.velocity * 0.45 + instVel * 0.55;
    state.virtualOffset = nextOffset;
    state.lastPointerX = e.clientX;
    state.lastPointerTime = now;
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = animRef.current;
    if (!state.dragging) return;
    state.dragging = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // Momentum snap to closest circular card
    const projected = state.virtualOffset + state.velocity * 0.14;
    const snapped = Math.round(projected);
    state.targetOffset = snapped;
  };

  const handleStageKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleStep(isRtl ? -1 : 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleStep(isRtl ? 1 : -1);
    }
  };

  if (count === 0) return null;

  return (
    <div
      className={cn("w-full isolate", className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Interactive 3D Liquid Carousel Stage */}
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={t("testimonialCarousel")}
        tabIndex={0}
        onKeyDown={handleStageKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          "relative mx-auto w-full select-none outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-3xl",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ touchAction: "pan-y", perspective: "1300px" }}
      >
        <TestimonialsCarouselCanvas
          items={canvasItems}
          slotRef={slotRef}
          liveFrameRef={liveFrameRef}
          isRtl={isRtl}
          onWebglStatusChange={handleWebglStatus}
        />

        {/* Reference center slot (measures card width/height and bounds stacked DOM cards) */}
        <div
          ref={slotRef}
          className="relative z-10 mx-auto h-[452px] w-full max-w-[780px] sm:h-[330px] lg:h-[350px]"
        >
          {testimonials.map((testimonial, index) => {
            const isSelected = index === active;
            const preset = getPresetForTestimonialIndex(index);
            const initials = deriveClientInitials(testimonial.name);

            return (
              <article
                key={testimonial.id ?? testimonial.name}
                ref={(el) => {
                  cardDomRefs.current[index] = el;
                }}
                aria-hidden={!isSelected}
                data-testimonial-card={index}
                data-active={isSelected ? "true" : "false"}
                className={cn(
                  "absolute inset-0 flex flex-col sm:flex-row overflow-hidden rounded-[24px] will-change-transform",
                  webglActive && !shouldReduceMotion
                    ? "bg-transparent border border-transparent shadow-none"
                    : "border border-border/75 bg-card shadow-lg",
                )}
              >
                {/* Lead Monogram Emblem Stage (rendered live by Three.js when WebGL active; graceful fallback otherwise) */}
                <div className="relative h-[136px] w-full shrink-0 sm:h-full sm:w-[35%]">
                  {(!webglActive || shouldReduceMotion) && (
                    <div
                      className="flex h-full w-full flex-col items-center justify-center border-b border-border/40 sm:border-b-0 sm:border-e"
                      style={{
                        background: `radial-gradient(circle at 48% 44%, ${preset.accentHex}33, #0b1730 70%, #060b19 100%)`,
                      }}
                    >
                      <div
                        className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border text-3xl font-semibold text-white font-headline"
                        style={{ borderColor: `${preset.accentHex}88` }}
                      >
                        {initials}
                      </div>
                      <span
                        dir="ltr"
                        className="mt-2 font-mono text-[11px] tabular-nums tracking-[0.18em] text-slate-300/80"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  )}
                </div>

                {/* Semantic Reading Column */}
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-5 sm:p-7 lg:p-8">
                  <div className="space-y-3">
                    {/* Star rating + unboxed highlight metric */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${testimonial.rating ?? 5} / 5`}
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={cn(
                              "h-4 w-4",
                              starIdx < (testimonial.rating ?? 5)
                                ? "fill-amber-400 text-amber-400"
                                : "fill-muted text-muted-foreground/40",
                            )}
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>

                      {testimonial.highlight && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-ink">
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          <span className="truncate">{testimonial.highlight}</span>
                        </span>
                      )}
                    </div>

                    {/* Client Quote */}
                    <blockquote className="text-[15px] sm:text-base lg:text-[17px] font-light leading-relaxed text-foreground/90 line-clamp-5">
                      &ldquo;{testimonial.content}&rdquo;
                    </blockquote>
                  </div>

                  {/* Clean Attribution Footer */}
                  <div className="border-t border-border/50 pt-3.5">
                    <p className="text-base sm:text-lg font-medium font-headline tracking-tight text-foreground">
                      {testimonial.name}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground">
                      {[testimonial.role, testimonial.company]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Unified Carousel Controls Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label={t("previousTestimonial")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card text-foreground transition-colors hover:border-accent/50 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
          </button>

          <div
            role="tablist"
            aria-label={t("testimonialCarousel")}
            className="flex items-center gap-1 rounded-xl border border-border/60 bg-secondary/35 p-1"
          >
            {testimonials.map((item, idx) => {
              const selected = idx === active;
              const preset = getPresetForTestimonialIndex(idx);
              return (
                <button
                  key={item.id ?? item.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={t("selectTestimonialAria", { name: item.name })}
                  onClick={() => handleSelectIndex(idx)}
                  className={cn(
                    "relative h-8 min-w-[2.25rem] whitespace-nowrap shrink-0 rounded-lg px-2.5 text-xs font-mono tabular-nums transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                      : "text-muted-foreground hover:bg-background/70 hover:text-foreground",
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-0.5 h-0.5 rounded-full"
                      style={{ backgroundColor: preset.accentHex }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label={t("nextTestimonial")}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card text-foreground transition-colors hover:border-accent/50 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ChevronRight className="h-4 w-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="flex items-center gap-3 ms-auto">
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-muted-foreground whitespace-nowrap">
            <GripHorizontal className="h-3.5 w-3.5 opacity-70" />
            <span>{t("dragCarouselHint")}</span>
          </span>

          <span
            dir="ltr"
            aria-live="polite"
            className="font-mono text-xs tabular-nums tracking-[0.16em] text-muted-foreground whitespace-nowrap"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => setIsUserPaused((p) => !p)}
            aria-pressed={isUserPaused}
            aria-label={
              isUserPaused ? t("resumeTestimonials") : t("pauseTestimonials")
            }
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-border/70 bg-card px-3.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {effectivePaused ? (
              <Play className="h-3.5 w-3.5" />
            ) : (
              <Pause className="h-3.5 w-3.5" />
            )}
            <span>
              {isUserPaused ? t("resumeTestimonials") : t("pauseTestimonials")}
            </span>
          </button>
        </div>
      </div>

      {trustedCompanies && trustedCompanies.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border/45 pt-4 text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">
            {t("trustedBy")}
          </span>
          {trustedCompanies.map((company, idx) => (
            <span key={company} className="inline-flex items-center gap-4">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{company}</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
