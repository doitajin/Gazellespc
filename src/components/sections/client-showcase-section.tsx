"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from 'next-intl';
import { clients } from "@/lib/clients";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/reveal";
import {
    ArrowUpRight,
    Quote,
} from "lucide-react";
import { AnimatedTestimonials } from "@/components/blocks/animated-testimonials";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

// ─── 1. Our Work & Trusted Clients — intro heading + CTA ─────────────────────
export default function ClientShowcaseSection() {
    const t = useTranslations('HomePage');

    return (
        <section id="clients" className="w-full pt-12 pb-8 md:pt-16 md:pb-10 bg-background relative overflow-hidden">
            <AmbientRefractiveWash variant="section" />

            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-start max-w-3xl mb-8">
                    <Reveal variant="blur-rise">
                        <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                            <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                            {t('clientsBadge')}
                        </p>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.22] rtl:leading-[1.34]">
                            {t('clientsTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('clientsSubtitle')}
                        </p>
                    </Reveal>
                </div>

                <Reveal variant="rise" delay={0.22}>
                    <Link
                        href="/portfolio"
                        className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center gap-2 group"
                    >
                        <span>{t('viewAllProjects')}</span>
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ms-1">
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                        </div>
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}

// ─── 2. Testimonials + Logo Marquee ──────────────────────────────────────────
export function ClientSocialProofSection() {
    const t = useTranslations('HomePage');
    const tTestimonials = useTranslations('HomePage.Testimonials');
    const locale = useLocale();
    const isRtl = locale === 'ar';
    const shouldReduceMotion = useReducedMotion();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const duplicatedClients = useMemo(() => {
        return [...clients, ...clients];
    }, []);

    const marqueeVariants = {
        animate: {
            x: isRtl ? ['0%', '50%'] : ['0%', '-50%'],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop" as const,
                    duration: 35,
                    ease: "linear",
                },
            },
        },
    };

    const testimonials = [
        {
            id: 1,
            name: tTestimonials('t1.name'),
            role: tTestimonials('t1.role'),
            company: tTestimonials('t1.company'),
            content: tTestimonials('t1.quote'),
            rating: 5,
            highlight: tTestimonials('t1.highlight')
        },
        {
            id: 2,
            name: tTestimonials('t2.name'),
            role: tTestimonials('t2.role'),
            company: tTestimonials('t2.company'),
            content: tTestimonials('t2.quote'),
            rating: 5,
            highlight: tTestimonials('t2.highlight')
        },
        {
            id: 3,
            name: tTestimonials('t3.name'),
            role: tTestimonials('t3.role'),
            company: tTestimonials('t3.company'),
            content: tTestimonials('t3.quote'),
            rating: 5,
            highlight: tTestimonials('t3.highlight')
        },
        {
            id: 4,
            name: tTestimonials('t4.name'),
            role: tTestimonials('t4.role'),
            company: tTestimonials('t4.company'),
            content: tTestimonials('t4.quote'),
            rating: 5
        }
    ];

    return (
        <section className="w-full py-8 md:py-12 lg:py-16 bg-background relative overflow-hidden isolate">
            <AmbientRefractiveWash variant="section" />

            <div className="container px-4 md:px-6 relative z-10 space-y-10">
                {/* Testimonials */}
                <div>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 mb-4">
                        <div>
                            <p className="inline-flex items-center gap-2.5 text-xs font-medium text-accent-ink uppercase tracking-[0.2em] mb-2">
                                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                                <Quote className="w-3.5 h-3.5" />
                                <span>{tTestimonials('eyebrow')}</span>
                            </p>
                            <h3 className="text-balance text-2xl sm:text-3xl font-light font-headline leading-snug tracking-tight text-foreground">
                                {tTestimonials('title')}
                            </h3>
                            <p className="text-sm sm:text-base text-muted-foreground mt-1 max-w-xl">
                                {tTestimonials('subtitle')}
                            </p>
                        </div>
                    </div>

                    <AnimatedTestimonials
                        testimonials={testimonials}
                        autoplay
                        className="mt-2"
                    />
                </div>

                {/* Logo Marquee */}
                <div className="space-y-6">
                    <div className="max-w-2xl">
                        <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                            {t('clientsTrustedHeading')}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
                            {t('clientsTrustedSubtitle')}
                        </p>
                    </div>

                    <div className="rounded-xl bg-card/85 py-6 sm:py-8 border border-border/50 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]">
                        <motion.div
                            className="flex items-center gap-6 sm:gap-10 whitespace-nowrap"
                            variants={marqueeVariants}
                            animate={mounted && shouldReduceMotion ? undefined : "animate"}
                        >
                            {duplicatedClients.map((client, index) => {
                                const image = PlaceHolderImages.find(p => p.id === client.imageId);
                                if (!image) return null;

                                return (
                                    <div
                                        key={`${client.name}-${index}`}
                                        className="flex-shrink-0 px-6 py-3.5 rounded-lg bg-secondary/30 hover:bg-card hover:scale-105 transition-all duration-300 shadow-xs flex items-center justify-center min-w-[130px] sm:min-w-[160px] h-16 sm:h-20"
                                    >
                                        <Image
                                            src={image.imageUrl}
                                            alt={`${client.name} Logo`}
                                            width={140}
                                            height={45}
                                            className="max-h-8 sm:max-h-10 w-auto object-contain opacity-70 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

