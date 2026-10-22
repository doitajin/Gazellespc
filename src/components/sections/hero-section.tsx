
"use client";

import dynamic from 'next/dynamic';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, CreditCard, MessageCircle } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { useTheme } from "next-themes";
import BlurText from "@/components/ui/BlurText";
import { motion } from "framer-motion";
import { THESIS_DURATION, THESIS_EASE, staggerContainer } from "@/lib/motion";

const LiquidEther = dynamic(() => import("@/components/ui/liquid-ether"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-gradient-to-b from-accent/[0.04] via-background to-background dark:from-accent/[0.12] dark:via-background dark:to-background" />
  ),
});

export default function HeroSection() {
    const t = useTranslations('HomePage.Hero');
    const { resolvedTheme } = useTheme();

    // Light mode: Deeper brand blue variants (avoiding AI-default #0066FF)
    const lightColors = ["#0A85D0", "#4FC3F7", "#E1F0FE"];
    // Dark mode: Muted cyan-blue with depth
    const darkColors = ["#0D6EB8", "#29B6F6", "#7EC8E3"];

    return (
        <div id="hero" className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-accent/[0.04] via-background to-background dark:from-accent/[0.12] dark:via-background dark:to-background" suppressHydrationWarning>
            {/* LiquidEther Background */}
            <div className="absolute inset-0 z-0">
                <LiquidEther
                    colors={resolvedTheme === 'dark' ? darkColors : lightColors}
                    mouseForce={20}
                    cursorSize={100}
                    resolution={0.2}
                    isViscous={true}
                    viscous={30}
                    iterationsViscous={4}
                    iterationsPoisson={4}
                    dt={0.016}
                    BFECC={true}
                    autoDemo={false}
                    autoSpeed={0.5}
                    autoIntensity={2.2}
                    takeoverDuration={0.5}
                    autoResumeDelay={2000}
                    autoRampDuration={1.0}
                    className="w-full h-full"
                />
            </div>

            {/* Gradient Overlay for better text readability with blue tint */}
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
                        <Link href="/about" aria-label={t('learnMoreLabel')}>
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
        </div>
    );
}
