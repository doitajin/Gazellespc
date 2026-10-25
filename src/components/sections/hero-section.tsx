
"use client";

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, CreditCard, MessageCircle } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { useTheme } from "@/components/theme-provider";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import { THESIS_DURATION, THESIS_EASE, staggerContainer } from "@/lib/motion";

// SoftAurora is a single-pass WebGL2 shader (Perlin-noise aurora bands) —
// dramatically cheaper than the old multi-pass fluid simulation it replaces,
// and it pauses itself when off-screen or when the tab is hidden.
const SoftAurora = dynamic(() => import("@/components/SoftAurora"), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full bg-gradient-to-b from-accent/[0.04] via-background to-background dark:from-accent/[0.12] dark:via-background dark:to-background" />
    ),
});

export default function HeroSection() {
    const t = useTranslations('HomePage.Hero');
    const { resolvedTheme } = useTheme();
    const heroRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();

    // Brand palette: deep brand blue + soft sky cyan (hsl(203 100% 50%) family)
    const lightColors = { color1: '#0A85D0', color2: '#8FD4F2' };
    const darkColors = { color1: '#0D6EB8', color2: '#29B6F6' };
    const palette = resolvedTheme === 'dark' ? darkColors : lightColors;

    // Guided-scroll parallax: the hero content gently lifts and dissolves as
    // the reader scrolls into the page — motion is skipped for reduced-motion.
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"],
    });
    const contentY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -72]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, prefersReducedMotion ? 1 : 0]);
    const contentScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 0.97]);

    return (
        <div
            ref={heroRef}
            id="hero"
            className="relative h-screen h-[100svh] w-full overflow-hidden bg-gradient-to-b from-accent/[0.04] via-background to-background dark:from-accent/[0.12] dark:via-background dark:to-background"
            suppressHydrationWarning
        >
            {/* SoftAurora shader background — the site's signature visual */}
            <div className="absolute inset-0 z-0">
                <SoftAurora
                    color1={palette.color1}
                    color2={palette.color2}
                    speed={0.45}
                    scale={2.2}
                    brightness={0.9}
                    noiseFrequency={2.2}
                    noiseAmplitude={0.9}
                    bandHeight={0.42}
                    bandSpread={1.1}
                    octaveDecay={0.12}
                    layerOffset={0.35}
                    colorSpeed={0.6}
                    spectrum={0.55}
                    tilt={-8}
                    enableMouseInteraction={!prefersReducedMotion}
                    mouseInfluence={0.18}
                    clickPulse={false}
                    intro
                    lightMode={resolvedTheme !== 'dark'}
                    opacity={resolvedTheme === 'dark' ? 0.5 : 0.55}
                    className="w-full h-full"
                />
            </div>

            {/* Gradient overlays for text readability */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/20 via-transparent to-background/60" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-accent/[0.04] via-transparent to-accent/[0.08] dark:from-accent/[0.08] dark:to-accent/[0.04]" />

            {/* Content — cascade: badge → BlurText → subtitle → CTAs share the
                thesis easing so the hero motion language is the same one that
                governs every section heading below. */}
            <motion.div
                variants={staggerContainer(0.18, 0.2)}
                initial="hidden"
                animate="visible"
                transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
                style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
                className="container px-4 md:px-6 relative h-full flex flex-col items-center justify-center text-center z-20 pt-20"
            >
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
                        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                    }}
                    transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
                    className="mb-6"
                >
                    <Badge
                        variant="outline"
                        className="py-1 px-3 text-accent bg-accent/10 border-accent/30 backdrop-blur-sm"
                    >
                        <span className="relative flex h-2 w-2 me-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/70" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                        </span>
                        {t('badge')}
                    </Badge>
                </motion.div>
                <motion.div
                    variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1 },
                    }}
                    transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}
                >
                    <BlurText
                        as="h1"
                        text={t('title')}
                        delay={80}
                        animateBy="words"
                        direction="top"
                        className="font-headline text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary drop-shadow-lg"
                    />
                </motion.div>
                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 16 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
                    className="mx-auto max-w-[700px] text-foreground/80 md:text-xl mt-4 backdrop-blur-sm"
                >
                    {t('subtitle')}
                </motion.p>
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 12 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
                    className="mt-8 flex flex-wrap items-center justify-center gap-4"
                >
                    <Button asChild size="lg" variant="shine" className="rounded-full px-7">
                        {/* The visible label is the accessible name — a separate
                            aria-label here said something else entirely and failed
                            label-content-name-mismatch. It also promised a free SEO
                            audit while pointing at /about. */}
                        <Link href="/contact">
                            {t('learnMore')} <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full px-7 backdrop-blur-md bg-background/50 hover:bg-background/80 border-border/80">
                        <Link href="/contact">{t('contactUs')}</Link>
                    </Button>
                </motion.div>

                {/* Executive Assurance Strip */}
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 8 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: THESIS_DURATION.enter, delay: 0.3, ease: THESIS_EASE }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-muted-foreground/90 font-medium"
                >
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                        <span>{t('trustMilestones')}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                        <CreditCard className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={2} />
                        <span>{t('trustPayments')}</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                        <span>{t('trustWhatsApp')}</span>
                    </div>
                </motion.div>
            </motion.div>

            {/* Scroll cue — guided scrolling affordance */}
            <motion.a
                href="#company-metrics"
                aria-label={t('scrollCue')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-muted-foreground/70 hover:text-accent transition-colors"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] font-medium">{t('scrollCue')}</span>
                <span className="relative h-9 w-5 rounded-full border border-current/60 flex justify-center pt-1.5">
                    <motion.span
                        className="h-1.5 w-1.5 rounded-full bg-current"
                        animate={prefersReducedMotion ? {} : { y: [0, 12, 0], opacity: [1, 0.3, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                </span>
            </motion.a>
        </div>
    );
}
