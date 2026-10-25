"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from 'next-intl';
import { clients } from "@/lib/clients";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import {
    Sparkles,
    ArrowUpRight,
    ShieldCheck,
    Star,
    Quote,
    CheckCircle2,
    Check
} from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function ClientShowcaseSection() {
    const t = useTranslations('HomePage');
    const tTestimonials = useTranslations('HomePage.Testimonials');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    // Client logos for marquee
    const duplicatedClients = useMemo(() => {
        return [...clients, ...clients];
    }, []);

    // Motion marquee configuration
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

    // Featured founder reviews data
    const testimonials = [
        {
            key: "t1",
            resultBadge: isRtl ? "تضاعف حجوزات العيادة عبر واتساب" : "2x Clinic Bookings via WhatsApp",
            sector: isRtl ? "قطاع الصحة والعيادات" : "Healthcare & Clinics",
            initials: isRtl ? "ف.ح" : "FA"
        },
        {
            key: "t2",
            resultBadge: isRtl ? "تجارة إلكترونية ثنائية بدفع ثواني" : "Bilingual E-Commerce & Thawani",
            sector: isRtl ? "التجارة والتجزئة" : "Retail & E-Commerce",
            initials: isRtl ? "م.ب" : "MB"
        },
        {
            key: "t3",
            resultBadge: isRtl ? "المركز الأول على جوجل مسقط" : "#1 Rank on Google Muscat",
            sector: isRtl ? "المقاولات والإنشاءات" : "Construction & Contracting",
            initials: isRtl ? "خ.ع" : "KA"
        }
    ];

    return (
        <section id="clients" className="w-full py-16 md:py-28 lg:py-36 bg-background relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 -start-36 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/3 -end-36 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Header & Strategic Positioning */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('clientsBadge')}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('clientsTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('clientsSubtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* View All Projects Button */}
                <div className="flex justify-center mb-16 sm:mb-20">
                    <Link
                        href="/portfolio"
                        className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center gap-2 group"
                    >
                        <span>{t('viewAllProjects')}</span>
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ms-1">
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                        </div>
                    </Link>
                </div>



                {/* Verified Omani Founders Testimonial Showcase */}
                <div className="mb-20">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 mb-8">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                                <Quote className="w-3.5 h-3.5" />
                                <span>Verified Client Feedback</span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-light font-headline tracking-tight text-foreground">
                                {tTestimonials('title')}
                            </h3>
                            <p className="text-sm sm:text-base text-muted-foreground mt-1 max-w-xl">
                                {tTestimonials('subtitle')}
                            </p>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground/80 tracking-wider uppercase">
                            Direct Regional Impact
                        </span>
                    </div>

                    <RevealStaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                        {testimonials.map((item) => (
                            <div key={item.key} className="h-full">
                                <GlowCard glowColor="purple" customSize className="h-full rounded-xl p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden">
                                    <div>
                                        {/* Top: 5 Stars + Sector Badge */}
                                        <div className="flex items-center justify-between gap-2 mb-4">
                                            <div className="flex items-center gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" strokeWidth={1} />
                                                ))}
                                            </div>
                                            <span className="text-[11px] font-medium text-muted-foreground px-2.5 py-0.5 rounded-full bg-secondary/60 border border-border/40">
                                                {item.sector}
                                            </span>
                                        </div>

                                        {/* Quote Text */}
                                        <p className="text-sm sm:text-base text-foreground/90 font-light leading-relaxed italic mb-6">
                                            "{tTestimonials(`${item.key}.quote`)}"
                                        </p>
                                    </div>

                                    <div>
                                        {/* Impact Highlight Badge */}
                                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-4">
                                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                            <span>{item.resultBadge}</span>
                                        </div>

                                        {/* Founder Identity Strip */}
                                        <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center font-bold text-xs text-accent font-headline">
                                                    {item.initials}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-sm text-foreground font-headline">
                                                        {tTestimonials(`${item.key}.name`)}
                                                    </h4>
                                                    <p className="text-xs text-muted-foreground">
                                                        {tTestimonials(`${item.key}.company`)}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>Verified</span>
                                            </div>
                                        </div>
                                    </div>
                                </GlowCard>
                            </div>
                        ))}
                    </RevealStaggerGroup>
                </div>

                {/* Trusted Clients Header & Infinite Logo Marquee Deck */}
                <div className="space-y-6">
                    <div className="text-center max-w-2xl mx-auto">
                        <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                            {t('clientsTrustedHeading')}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
                            {t('clientsTrustedSubtitle')}
                        </p>
                    </div>

                    {/* Infinite Logo Marquee Deck */}
                    <div className="rounded-xl bg-card/40 backdrop-blur-md py-6 sm:py-8 border border-border/20 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]">
                        <motion.div
                            className="flex items-center gap-6 sm:gap-10 whitespace-nowrap"
                            variants={marqueeVariants}
                            animate="animate"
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
