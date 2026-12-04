"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, CreditCard, MessageCircle } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import { THESIS_DURATION, THESIS_EASE, staggerContainer } from "@/lib/motion";
import { useTheme } from "@/components/theme-provider";

import HeroGradient from "@/components/hero-gradient";
import HeroGParticles from "@/components/canvas/hero-g-particles";
import type { HeroShockwaveSignal, HeroVisualPreset } from "@/components/canvas/hero-shader-presets";

export default function HeroSection() {
  const t = useTranslations("HomePage.Hero");
  const heroRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { resolvedTheme } = useTheme();

  const [preset, setPreset] = useState<HeroVisualPreset>("sculpt");
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [shockwave, setShockwave] = useState<HeroShockwaveSignal | null>(null);
  const shockCounterRef = useRef(0);

  // Auto-pause offscreen WebGL render loops whenever user scrolls past hero
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsHeroVisible(entry.isIntersecting);
        }
      },
      {
        rootMargin: "120px 0px",
        threshold: 0.02,
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleShockwave = useCallback((clientX: number, clientY: number) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    shockCounterRef.current += 1;
    setShockwave({ id: shockCounterRef.current, nx, ny });
  }, []);

  const activeTheme: "light" | "dark" = resolvedTheme === "light" ? "light" : "dark";

  // Guided-scroll parallax: hero content lifts cleanly as reader scrolls down
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -60]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, prefersReducedMotion ? 1 : 0]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 0.98]);

  return (
    <div
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] lg:min-h-[760px] xl:min-h-[820px] w-full overflow-hidden bg-background flex flex-col justify-center"
      suppressHydrationWarning
    >
      {/* Interactive WebGL refractive glass shader backdrop synced with theme, presets, visibility & shockwaves */}
      <HeroGradient
        preset={preset}
        theme={activeTheme}
        isActive={isHeroVisible}
        shockwave={shockwave}
      />

      {/* Contrast overlays calibrated to protect copy legibility over active glass shader */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/35 via-transparent to-background/75 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-accent/[0.03] via-transparent to-accent/[0.06] dark:from-accent/[0.07] dark:to-accent/[0.04] pointer-events-none" />

      {/* Split Hero Content Container */}
      <motion.div
        variants={staggerContainer(0.18, 0.2)}
        initial="hidden"
        animate="visible"
        transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
        style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
        className="container px-4 sm:px-6 md:px-8 relative z-20 pt-24 sm:pt-28 pb-20 sm:pb-24 lg:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-14 items-center">
          {/* LEFT COLUMN: Hero Copy, CTAs, and Executive Trust Signals */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-start">
            {/* Eyebrow Badge (solid translucent surface over WebGL, static accent marker) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
              className="mb-5 self-center lg:self-start"
            >
              <Badge
                variant="outline"
                className="py-1 px-3 text-accent-ink bg-card/90 border-accent/35"
              >
                <span className="inline-flex h-2 w-2 rounded-full bg-accent-ink me-2 shrink-0" />
                {t("badge")}
              </Badge>
            </motion.div>

            {/* Main Title Heading with BlurText */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
              transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}
              className="w-full"
            >
              <BlurText
                as="h1"
                text={t("title")}
                delay={80}
                animateBy="words"
                direction="top"
                className="font-headline text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-light tracking-tighter text-primary leading-[1.2] md:leading-[1.16] rtl:leading-[1.34] md:rtl:leading-[1.28] justify-center lg:justify-start"
              />
            </motion.div>

            {/* Subtitle Paragraph */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
              className="max-w-[620px] text-foreground/85 text-base sm:text-lg md:text-xl mt-4 leading-relaxed"
            >
              {t("subtitle")}
            </motion.p>

            {/* Primary & Secondary Action Buttons (zero backdrop-blur over WebGL) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <Button asChild size="lg" variant="shine" className="rounded-full px-7">
                <Link href="/contact">
                  {t("learnMore")} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-7 bg-background/90 hover:bg-background border-border/80"
              >
                <Link href="/contact">{t("contactUs")}</Link>
              </Button>
            </motion.div>

            {/* Executive Assurance Strip (solid translucent RGBA cards, zero backdrop-blur over WebGL) */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 8 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: THESIS_DURATION.enter, delay: 0.3, ease: THESIS_EASE }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs text-muted-foreground font-medium"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 border border-border/60 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                <span>{t("trustMilestones")}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 border border-border/60 shadow-xs">
                <CreditCard className="w-3.5 h-3.5 text-accent-ink shrink-0" strokeWidth={2} />
                <span>{t("trustPayments")}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 border border-border/60 shadow-xs">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                <span>{t("trustWhatsApp")}</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Volumetric 3D "G" Monogram + Compact Bottom Mode Switcher */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.92, y: 20 },
              visible: { opacity: 1, scale: 1, y: 0 },
            }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-6 flex items-center justify-center w-full"
          >
            <HeroGParticles
              preset={preset}
              onPresetChange={setPreset}
              theme={activeTheme}
              isActive={isHeroVisible}
              onShockwave={handleShockwave}
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue — guided scrolling affordance */}
      <motion.a
        href="#company-metrics"
        aria-label={t("scrollCue")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 text-muted-foreground hover:text-accent-ink transition-colors"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-medium">{t("scrollCue")}</span>
        <span className="relative h-8 w-5 rounded-full border border-current/60 flex justify-center pt-1">
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-current"
            animate={prefersReducedMotion ? {} : { y: [0, 10, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </div>
  );
}
