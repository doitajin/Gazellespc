"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

/**
 * Full-bleed editorial filmstrip carousel.
 *
 * Cards share one top edge; the focused card unfurls to full height while its
 * neighbours stay clipped to roughly half. The whole backdrop re-grades to the
 * focused item's `accent`, and the focused image cross-fades behind the type.
 *
 * Deliberate deviations from the reference implementation, for this codebase:
 * - NO wheel capture. The site runs Lenis smooth scroll sitewide; a wheel-hijack
 *   here would trap the page. Drag, click, arrows and keyboard only.
 * - Items may carry an `href`, so a case study can actually be opened.
 * - Respects prefers-reduced-motion (transitions collapse to instant).
 */

export interface HeroCarouselItem {
  title: string;
  image: string;
  credit?: string;
  meta?: string[];
  accent?: string;
  href?: string;
}

export interface HeroCarouselProps {
  items: HeroCarouselItem[];
  defaultIndex?: number;
  brand?: string;
  eyebrow?: string;
  id?: string;
  onBack?: () => void;
  onMenu?: () => void;
  className?: string;
  /** Label for the focused item's link, when it has an href. */
  ctaLabel?: string;
  /** Optional ms between automatic advances. Omit for manual only. */
  autoPlay?: number;
}

const DEFAULT_ACCENT = "#5196fe";

export default function HeroCarousel({
  items,
  defaultIndex = 0,
  brand,
  eyebrow,
  id,
  onBack,
  onMenu,
  className = "",
  ctaLabel,
  autoPlay,
}: HeroCarouselProps) {
  const t = useTranslations("A11y");
  const resolvedCtaLabel = ctaLabel ?? t("viewCaseStudy");
  const count = items.length;
  const [active, setActive] = useState(() => Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));
  const [reduced, setReduced] = useState(false);
  const dragRef = useRef<{ x: number; moved: boolean } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Clamp when the list changes.
  useEffect(() => {
    setActive(a => Math.min(a, Math.max(count - 1, 0)));
  }, [count]);

  // Keep the focused thumbnail in view when the strip overflows (mobile).
  // Horizontal-only scroll so the page itself never jumps.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const tab = strip.querySelector<HTMLElement>(`[data-tab-index="${active}"]`);
    if (!tab) return;
    const target = tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2;
    strip.scrollTo({ left: Math.max(0, target), behavior: reduced ? "auto" : "smooth" });
  }, [active, reduced]);

  // Smoothly scroll the page to a specific slide within the sticky container
  const scrollToSlide = useCallback(
    (index: number) => {
      if (count === 0) return;
      const targetIndex = Math.max(0, Math.min(index, count - 1));
      setActive(targetIndex);

      const container = containerRef.current;
      if (!container || count < 2) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      const totalScrollable = rect.height - vh;
      if (totalScrollable <= 0) return;

      const targetProgress = (targetIndex + 0.5) / count;
      const targetScrollY = window.scrollY + rect.top + targetProgress * totalScrollable;

      const lenis = (window as unknown as {
        __lenis?: { scrollTo: (target: number, options?: { immediate?: boolean }) => void };
      }).__lenis;

      if (lenis) {
        lenis.scrollTo(targetScrollY);
      } else {
        window.scrollTo({ top: targetScrollY, behavior: "smooth" });
      }
    },
    [count]
  );

  // Sticky-pin natural scroll driver:
  // Maps scroll progress through the container to the active project slide.
  // 100% immune to fast-scroll skipping because physical height must be traversed.
  useEffect(() => {
    const container = containerRef.current;
    if (!container || count < 2) return;

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const rect = container.getBoundingClientRect();
        const vh = window.innerHeight;
        const totalScrollable = rect.height - vh;
        if (totalScrollable <= 0) return;

        // Progress from 0 (container top reaches viewport top) to 1 (container bottom reaches viewport bottom)
        const progress = Math.min(Math.max(-rect.top / totalScrollable, 0), 0.999);
        const nextIndex = Math.floor(progress * count);
        if (nextIndex !== activeRef.current) {
          setActive(nextIndex);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, [count]);

  useEffect(() => {
    if (!autoPlay || count < 2) return;
    const id = window.setInterval(() => {
      setActive(a => (a + 1) % count);
    }, autoPlay);
    return () => window.clearInterval(id);
  }, [autoPlay, count]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragRef.current = { x: e.clientX, moved: false };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    if (Math.abs(e.clientX - drag.x) > 8) drag.moved = true;
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag || !drag.moved) return;
    const delta = e.clientX - drag.x;
    if (Math.abs(delta) < 48) return;
    scrollToSlide(active + (delta < 0 ? 1 : -1));
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToSlide(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToSlide(active - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      scrollToSlide(0);
    } else if (e.key === "End") {
      e.preventDefault();
      scrollToSlide(count - 1);
    }
  };

  if (count === 0) return null;

  const current = items[active];
  const accent = current.accent || DEFAULT_ACCENT;
  const ease = reduced ? "none" : "cubic-bezier(0.32, 0.72, 0, 1)";

  return (
    <div
      ref={containerRef}
      id={id}
      className="relative w-full"
      style={{ height: `${Math.max(count, 1) * 75 + 25}vh` }}
    >
      <section
        ref={rootRef}
        aria-roledescription="carousel"
        aria-label={brand ? `${brand} — ${t("caseStudies")}` : t("caseStudies")}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragRef.current = null)}
        className={`sticky top-0 isolate flex h-[100svh] min-h-[620px] w-full select-none flex-col overflow-hidden bg-[#05060a] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 [touch-action:pan-y] ${className}`.trim()}
      >
      {/* ---------- Backdrop: cross-fading art + accent grade ---------- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {items.map((item, i) => (
          <Image
            key={item.image + i}
            src={item.image}
            alt=""
            fill
            sizes="100vw"
            priority={i === active}
            className="object-cover"
            style={{
              opacity: i === active ? 1 : 0,
              transition: `opacity 900ms ${ease}`,
            }}
          />
        ))}

        {/* Accent grade — the backdrop takes on the focused item's hue. */}
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 95% at 50% 0%, ${accent}66 0%, transparent 62%)`,
            transition: `background 700ms ${ease}`,
          }}
        />
        {/* Legibility scrims */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/35 to-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent" />
        {/* Extra floor scrim so the filmstrip separates from screenshot-style art */}
        <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
      </div>

      {/* ---------- Top bar ---------- */}
      <div className="relative z-20 flex items-center justify-between gap-4 px-5 pt-6 md:px-10 md:pt-8">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              {t("back")}
            </button>
          )}
          {brand && (
            <span className="font-headline text-sm font-medium uppercase tracking-[0.28em] text-white/90">
              {brand}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tabular-nums text-white/55">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          {onMenu && (
            <button
              type="button"
              onClick={onMenu}
              className="rounded-full border border-white/25 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:border-white/50 hover:text-white"
            >
              {t("menu")}
            </button>
          )}
        </div>
      </div>

      {/* ---------- Type block ---------- */}
      <div className="relative z-20 flex flex-1 flex-col justify-center px-5 py-8 md:px-10 md:py-10">
        {eyebrow && (
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-white/60">{eyebrow}</p>
        )}

        <h2
          key={current.title}
          className="max-w-[16ch] whitespace-pre-line font-headline text-[clamp(2.5rem,7vw,5.5rem)] font-light leading-[1.15] rtl:leading-[1.3] tracking-tight text-white"
          style={{ animation: reduced ? undefined : "hero-carousel-rise 620ms cubic-bezier(0.22,1,0.36,1) both" }}
        >
          {current.title}
        </h2>

        {current.credit && (
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-white/70">{current.credit}</p>
        )}

        {current.meta && current.meta.length > 0 && (
          <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs uppercase tracking-[0.16em] text-white/55">
            {current.meta.map(entry => (
              <li key={entry} className="flex items-center gap-3">
                <span>{entry}</span>
                {entry !== current.meta?.[current.meta.length - 1] && (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
                )}
              </li>
            ))}
          </ul>
        )}

        {current.href && (
          <div className="mt-7">
            {current.href.startsWith("http") ? (
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-black transition-transform hover:scale-[1.03]"
              >
                {resolvedCtaLabel}
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 17 17 7M17 7H8m9 0v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ) : (
              <Link
                href={current.href}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-black transition-transform hover:scale-[1.03]"
              >
                {resolvedCtaLabel}
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M7 17 17 7M17 7H8m9 0v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* ---------- Filmstrip ---------- */}
      <div className="relative z-20 w-full px-5 pb-7 md:px-10 md:pb-10">
        <div
          ref={stripRef}
          role="tablist"
          aria-label={t("caseStudyThumbnails")}
          className="flex items-start justify-start gap-2 overflow-x-auto pb-1 sm:justify-center sm:gap-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => {
            const isActive = i === active;
            return (
              <button
                key={item.title + i}
                type="button"
                role="tab"
                data-tab-index={i}
                aria-selected={isActive}
                aria-label={item.title.replace(/\n/g, " ")}
                onClick={() => scrollToSlide(i)}
                className="group relative shrink-0 overflow-hidden rounded-lg shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] ring-1 ring-white/30 transition-[width,height,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70"
                style={{
                  width: "clamp(72px, 9vw, 128px)",
                  height: isActive ? "clamp(150px, 24vh, 230px)" : "clamp(78px, 12.5vh, 120px)",
                  opacity: isActive ? 1 : 0.5,
                  transitionDuration: reduced ? "0ms" : "520ms",
                  transitionTimingFunction: "cubic-bezier(0.32,0.72,0,1)",
                }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="130px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 transition-opacity"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent 55%)",
                    opacity: isActive ? 0 : 1,
                  }}
                />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ background: item.accent || DEFAULT_ACCENT }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes hero-carousel-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      </section>
    </div>
  );
}
