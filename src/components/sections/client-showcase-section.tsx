"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Link } from "@/navigation";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from 'next-intl';
import { clients } from "@/lib/clients";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import { getCaseStudyImage } from "@/lib/wordpress";
import { sanitizeTitle } from "@/lib/sanitize-html";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import {
    Sparkles,
    ArrowUpRight,
    ShieldCheck,
    Star,
    Quote,
    Award,
    TrendingUp,
    CheckCircle2,
    Building2,
    Check
} from "lucide-react";

// Fallback featured case studies when remote WordPress API has no data or is offline
const fallbackCaseStudies = [
    {
        slug: "quantro-erp",
        title: "Quantro ERP & Digital Portal",
        category: "Enterprise Software",
        excerpt: "Enterprise resource planning and multi-branch management system designed for industrial manufacturing and regional distribution.",
        image: "/images/services/erp.jpg",
        impact: "+180% Process Speed",
        tags: ["Custom ERP", "Multi-Branch", "Next.js", "Muscat"]
    },
    {
        slug: "al-oruba-international",
        title: "Al-Oruba International Logistics",
        category: "Logistics & Transport",
        excerpt: "Bilingual GCC freight portal with real-time cargo visibility, automated customs clearance workflows, and WhatsApp inquiry funnels.",
        image: "/images/services/website-design.jpg",
        impact: "3.4x Faster Inquiries",
        tags: ["Bilingual RTL", "Fleet Tracking", "WhatsApp Desk"]
    },
    {
        slug: "horizon-ats",
        title: "Horizon Talent & Recruitment Hub",
        category: "HR & Recruitment",
        excerpt: "High-performance applicant tracking system and bilingual career portal built for GCC enterprise staffing and executive search.",
        image: "/images/services/digital-marketing.jpg",
        impact: "99.8% Uptime",
        tags: ["Applicant Portal", "Cloud Architecture", "Search Engine"]
    }
];

export default function ClientShowcaseSection({ caseStudies }: { caseStudies: WpCaseStudy[] }) {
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

    // Determine displayed studies
    const hasLiveStudies = caseStudies && caseStudies.length > 0;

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

                {/* Case Studies Showcase Grid */}
                <RevealStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14">
                    {hasLiveStudies ? (
                        caseStudies.slice(0, 3).map((study, idx) => {
                            const image = getCaseStudyImage(study);
                            const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '').trim() || '';
                            const categories = study._embedded?.['wp:term']?.[0];
                            const categoryName = categories && categories.length > 0 ? sanitizeTitle(categories[0].name) : "Digital Architecture";
                            const impactLabel = idx === 0 ? "+180% Conversions" : idx === 1 ? "Muscat, Oman" : "GCC Verified";

                            return (
                                <div key={study.slug} className="h-full">
                                    <div className="group h-full rounded-[2.25rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 hover:from-accent/50 hover:to-border/80 transition-all duration-500 shadow-xs hover:shadow-2xl hover:shadow-accent/5 flex flex-col">
                                        <div className="rounded-[calc(2.25rem-6px)] bg-card overflow-hidden flex flex-col justify-between h-full border border-border/40 group-hover:border-accent/40 transition-colors">
                                            {/* Visual Image Stage */}
                                            <Link href={`/portfolio/${study.slug}`} className="block relative overflow-hidden aspect-[16/10] bg-secondary/30">
                                                <Image
                                                    src={image.src}
                                                    alt={image.alt}
                                                    width={700}
                                                    height={450}
                                                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                                {/* Floating Top Badges */}
                                                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                                                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                                                        {categoryName}
                                                    </span>
                                                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                        {impactLabel}
                                                    </span>
                                                </div>
                                            </Link>

                                            {/* Details & Copy */}
                                            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                                                <div>
                                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-2.5">
                                                        <Link
                                                            href={`/portfolio/${study.slug}`}
                                                            dangerouslySetInnerHTML={{ __html: sanitizeTitle(study.title.rendered) }}
                                                        />
                                                    </h3>
                                                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                                        {excerpt || "Tailored digital platform built with custom architecture, bilingual accessibility, and verified performance metrics."}
                                                    </p>
                                                </div>

                                                {/* Card Footer with Button-in-Button Trailing Action */}
                                                <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                                    <span className="flex items-center gap-1.5 font-semibold text-accent">
                                                        {t('caseStudyView')}
                                                    </span>
                                                    <div className="w-8 h-8 rounded-full bg-secondary/80 border border-border/60 flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300">
                                                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        fallbackCaseStudies.map((study) => (
                            <div key={study.slug} className="h-full">
                                <div className="group h-full rounded-[2.25rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 hover:from-accent/50 hover:to-border/80 transition-all duration-500 shadow-xs hover:shadow-2xl hover:shadow-accent/5 flex flex-col">
                                    <div className="rounded-[calc(2.25rem-6px)] bg-card overflow-hidden flex flex-col justify-between h-full border border-border/40 group-hover:border-accent/40 transition-colors">
                                        {/* Visual Image Stage */}
                                        <Link href={`/portfolio/${study.slug}`} className="block relative overflow-hidden aspect-[16/10] bg-secondary/30">
                                            <Image
                                                src={study.image}
                                                alt={study.title}
                                                width={700}
                                                height={450}
                                                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                            {/* Floating Top Badges */}
                                            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                                                <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                                                    {study.category}
                                                </span>
                                                <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-semibold flex items-center gap-1 shadow-xs">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                                                    {study.impact}
                                                </span>
                                            </div>
                                        </Link>

                                        {/* Details & Copy */}
                                        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                                            <div>
                                                <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-2.5">
                                                    <Link href={`/portfolio/${study.slug}`}>
                                                        {study.title}
                                                    </Link>
                                                </h3>
                                                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                                                    {study.excerpt}
                                                </p>

                                                {/* Capability Tags */}
                                                <div className="flex flex-wrap gap-1.5 mt-4">
                                                    {study.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="px-2.5 py-0.5 rounded-full bg-secondary/60 text-muted-foreground text-[10px] font-medium border border-border/40"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Card Footer */}
                                            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                                <span className="flex items-center gap-1.5 font-semibold text-accent">
                                                    {t('caseStudyView')}
                                                </span>
                                                <div className="w-8 h-8 rounded-full bg-secondary/80 border border-border/60 flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300">
                                                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </RevealStaggerGroup>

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

                {/* Trust & Proof Bar */}
                <Reveal variant="rise" delay={0.2} className="mb-16 sm:mb-20">
                    <div className="rounded-[2.25rem] p-1.5 bg-gradient-to-r from-border/70 via-border/30 to-border/70 shadow-xs">
                        <div className="rounded-[calc(2.25rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-8 border border-border/40 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-2">
                                    <Award className="w-5 h-5" strokeWidth={1.75} />
                                </div>
                                <span className="text-xl sm:text-2xl font-bold font-headline text-foreground">
                                    {t('clientMetric1')}
                                </span>
                                <span className="text-xs text-muted-foreground mt-0.5">Established Presence</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-2">
                                    <TrendingUp className="w-5 h-5" strokeWidth={1.75} />
                                </div>
                                <span className="text-xl sm:text-2xl font-bold font-headline text-foreground">
                                    {t('clientMetric2')}
                                </span>
                                <span className="text-xs text-muted-foreground mt-0.5">Oman & Regional Scope</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-2">
                                    <ShieldCheck className="w-5 h-5 text-emerald-500" strokeWidth={1.75} />
                                </div>
                                <span className="text-xl sm:text-2xl font-bold font-headline text-foreground">
                                    {t('clientMetric3')}
                                </span>
                                <span className="text-xs text-muted-foreground mt-0.5">Verified Client Trust</span>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-2">
                                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" strokeWidth={1.75} />
                                </div>
                                <span className="text-xl sm:text-2xl font-bold font-headline text-foreground">
                                    {t('clientMetric4')}
                                </span>
                                <span className="text-xs text-muted-foreground mt-0.5">Consistent Delivery</span>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* Verified Omani Founders Testimonial Showcase */}
                <div className="mb-20">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/60 pb-6 mb-8">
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
                                <div className="h-full rounded-[2rem] p-1 bg-gradient-to-b from-border/70 via-border/30 to-border/50 hover:from-accent/40 hover:to-border/60 transition-all duration-300 shadow-xs hover:shadow-xl hover:shadow-accent/5 flex flex-col">
                                    <div className="rounded-[calc(2rem-4px)] bg-card p-6 sm:p-7 flex flex-col justify-between h-full border border-border/40 relative overflow-hidden">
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
                                    </div>
                                </div>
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
                    <div className="rounded-3xl p-1 bg-gradient-to-r from-border/50 via-border/20 to-border/50">
                        <div className="rounded-[calc(1.5rem-2px)] bg-card/60 backdrop-blur-md py-6 sm:py-8 border border-border/40 relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_12%,white_88%,transparent)]">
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
                                            className="flex-shrink-0 px-6 py-3.5 rounded-2xl bg-secondary/30 border border-border/40 hover:bg-card hover:border-accent/40 hover:scale-105 transition-all duration-300 shadow-xs flex items-center justify-center min-w-[130px] sm:min-w-[160px] h-16 sm:h-20"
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
            </div>
        </section>
    );
}
