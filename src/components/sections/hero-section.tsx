"use client";

import { useRef, useState, useEffect } from 'react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, CreditCard, MessageCircle } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BlurText from "@/components/ui/BlurText";
import { THESIS_DURATION, THESIS_EASE, staggerContainer } from "@/lib/motion";
import { useTheme } from '@/components/theme-provider';

import HeroGradient from "@/components/hero-gradient";
import HeroGParticles from "@/components/canvas/hero-g-particles";

export default function HeroSection() {
    const t = useTranslations('HomePage.Hero');
    const heroRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Guided-scroll parallax: the hero content gently lifts and dissolves as
    // the reader scrolls into the page — motion is skipped for reduced-motion.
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
            {/* GSAP-driven ambient gradient background */}
            <HeroGradient />

            {/* Gradient overlays for crisp text contrast */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/30 via-transparent to-background/70 pointer-events-none" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-accent/[0.04] via-transparent to-accent/[0.08] dark:from-accent/[0.08] dark:to-accent/[0.04]" />

            {/* Content Container — Split Hero Layout (Left: Content, Right: 3D Laptop Particles) */}
            <motion.div
                variants={staggerContainer(0.18, 0.2)}
                initial="hidden"
                animate="visible"
                transition={{ duration: THESIS_DURATION.enter, ease: THESIS_EASE }}
                style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
                className="container px-4 sm:px-6 md:px-8 relative z-20 pt-24 sm:pt-28 pb-16 sm:pb-24 lg:py-28"
            >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-14 items-center">
                    
                    {/* LEFT COLUMN: Hero Copy, CTAs, and Executive Trust Signals */}
                    <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-start">
                        {/* Eyebrow Badge */}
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
                                className="py-1 px-3 text-accent-ink bg-accent/10 border-accent/30 backdrop-blur-sm"
                            >
                                <span className="relative flex h-2 w-2 me-2">
                                    <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent/70" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-ink" />
                                </span>
                                {t('badge')}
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
                                text={t('title')}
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
                            className="max-w-[620px] text-foreground/80 text-base sm:text-lg md:text-xl mt-4 leading-relaxed"
                        >
                            {t('subtitle')}
                        </motion.p>

                        {/* Primary & Secondary Action Buttons */}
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
                            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 text-xs text-muted-foreground font-medium"
                        >
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                                <span>{t('trustMilestones')}</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                                <CreditCard className="w-3.5 h-3.5 text-accent-ink shrink-0" strokeWidth={2} />
                                <span>{t('trustPayments')}</span>
                            </div>
                            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/60 backdrop-blur-md border border-border/50 shadow-xs">
                                <MessageCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" strokeWidth={2} />
                                <span>{t('trustWhatsApp')}</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* RIGHT COLUMN: 3D "G" Monogram with Interactive Fluid Particles */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, scale: 0.92, y: 20 },
                            visible: { opacity: 1, scale: 1, y: 0 },
                        }}
                        transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:col-span-5 xl:col-span-6 flex items-center justify-center w-full"
                    >
                        <HeroGParticles />
                    </motion.div>

                </div>
            </motion.div>

            {/* Scroll cue — guided scrolling affordance */}
            <motion.a
                href="#company-metrics"
                aria-label={t('scrollCue')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-1.5 text-muted-foreground hover:text-accent-ink transition-colors"
            >
                <span className="text-xs uppercase tracking-[0.2em] font-medium">{t('scrollCue')}</span>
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
