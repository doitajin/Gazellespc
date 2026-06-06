
"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import LiquidEther from "@/components/ui/liquid-ether";
import { useTheme } from "next-themes";
import BlurText from "@/components/ui/BlurText";

export default function HeroSection() {
    const t = useTranslations('HomePage.Hero');
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Color configurations for the Gazelle brand (vibrant blue effect)
    // Light mode: Bright sky blue, electric blue, and deep royal blue
    const lightColors = ["#086cdfff", "#22b4eeff", "#e6f2fdff"];
    // Dark mode: Deep electric blue, bright cyan accent, and indigo glow
    const darkColors = ["#0066FF", "#00D4FF", "#67cff8"];

    return (
        <div className="relative h-screen w-full overflow-hidden">
            {/* LiquidEther Background */}
            <div className="absolute inset-0 z-0">
                {mounted && (
                    <LiquidEther
                        colors={resolvedTheme === 'dark' ? darkColors : lightColors}
                        mouseForce={20}
                        cursorSize={100}
                        resolution={0.3}
                        isViscous={true}
                        viscous={30}
                        iterationsViscous={16}
                        iterationsPoisson={8}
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
                )}
            </div>

            {/* Gradient Overlay for better text readability with blue tint */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-background/20 via-transparent to-background/60" />
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-blue-500/5 via-transparent to-blue-600/10 dark:from-blue-500/10 dark:to-blue-400/5" />

            {/* Content */}
            <div className="container px-4 md:px-6 relative h-full flex flex-col items-center justify-center text-center z-20 pt-20">
                <Badge
                    variant="outline"
                    className="py-1 px-3 text-accent bg-accent/10 border-accent/30 mb-6 backdrop-blur-sm"
                >
                    {t('badge')}
                </Badge>
                <BlurText
                    text={t('title')}
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="font-headline text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl text-primary drop-shadow-lg"
                />
                <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl mt-4 backdrop-blur-sm">
                    {t('subtitle')}
                </p>
                <div className="mt-8 space-x-4">
                    <Button asChild size="lg" variant="shine">
                        <Link href="/about" aria-label={t('learnMoreLabel')}>
                            {t('learnMore')} <ArrowRight className="ms-2 h-5 w-5 rtl:rotate-180" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="backdrop-blur-sm">
                        <Link href="/contact">{t('contactUs')}</Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
