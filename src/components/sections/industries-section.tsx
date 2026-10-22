"use client";

import { useState, useMemo } from "react";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from 'next-intl';
import { industries } from "@/lib/industries";
import { Reveal } from "@/components/reveal";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ArrowUpRight, Sparkles, Building2, PhoneCall } from "lucide-react";

// Categorization of industries for intuitive user filtering
const INDUSTRY_METADATA: Record<string, { category: "energy-industry" | "commerce-lifestyle" | "tech-finance" | "health-education"; tagEn: string; tagAr: string }> = {
    "oil-and-gas-digital-solutions-muscat": {
        category: "energy-industry",
        tagEn: "Upstream / Downstream",
        tagAr: "التنقيب والإنتاج"
    },
    "manufacturing-digital-marketing-muscat": {
        category: "energy-industry",
        tagEn: "Industry 4.0 & ERP",
        tagAr: "المصانع والأنظمة الذكية"
    },
    "logistics-digital-marketing-muscat": {
        category: "commerce-lifestyle",
        tagEn: "Supply Chain & Tracking",
        tagAr: "سلاسل الإمداد والتتبع"
    },
    "agriculture-digital-marketing-muscat": {
        category: "health-education",
        tagEn: "AgriTech & Cold Chain",
        tagAr: "التقنيات الزراعية"
    },
    "tourism-digital-marketing-muscat": {
        category: "commerce-lifestyle",
        tagEn: "Experiential & Booking",
        tagAr: "حجوزات وتجارب سياحية"
    },
    "energy-digital-marketing-muscat": {
        category: "energy-industry",
        tagEn: "Mining & Natural Assets",
        tagAr: "التعدين والموارد الطبيعية"
    },
    "construction-digital-marketing-muscat": {
        category: "energy-industry",
        tagEn: "Tenders & Infrastructure",
        tagAr: "المناقصات والبنية التحتية"
    },
    "financial-services-digital-marketing-muscat": {
        category: "tech-finance",
        tagEn: "FinTech & Banking UX",
        tagAr: "التقنية المالية والمصرفية"
    },
    "retail-and-fb-digital-marketing-muscat": {
        category: "commerce-lifestyle",
        tagEn: "Omnichannel & WhatsApp",
        tagAr: "متاجر وقنوات بيع متعددة"
    },
    "real-estate-digital-marketing-muscat": {
        category: "commerce-lifestyle",
        tagEn: "Virtual Portals & Leads",
        tagAr: "بوابات عقارية وجولات افتراضية"
    },
    "it-digital-marketing-muscat": {
        category: "tech-finance",
        tagEn: "B2B SaaS & Telecom",
        tagAr: "البرمجيات والاتصالات"
    },
    "healthcare-digital-marketing-muscat": {
        category: "health-education",
        tagEn: "Patient Care & Compliance",
        tagAr: "الرعاية الصحية والامتثال"
    },
    "cleaning-services-digital-marketing-muscat": {
        category: "tech-finance",
        tagEn: "Booking Engines & Dispatch",
        tagAr: "محركات الحجز والجدولة"
    },
    "education-digital-marketing-muscat": {
        category: "health-education",
        tagEn: "E-Learning & Portals",
        tagAr: "التعليم الرقمي والمنصات"
    },
};

type CategoryId = "all" | "energy-industry" | "commerce-lifestyle" | "tech-finance" | "health-education";

export default function IndustriesSection() {
    const t = useTranslations('HomePage');
    const tIndustries = useTranslations('Industries');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
    const [searchQuery, setSearchQuery] = useState("");

    const categories: { id: CategoryId; labelKey: 'industriesAllFilter' | 'industriesEnergyFilter' | 'industriesCommerceFilter' | 'industriesTechFilter' | 'industriesHealthFilter' }[] = [
        { id: "all", labelKey: "industriesAllFilter" },
        { id: "energy-industry", labelKey: "industriesEnergyFilter" },
        { id: "commerce-lifestyle", labelKey: "industriesCommerceFilter" },
        { id: "tech-finance", labelKey: "industriesTechFilter" },
        { id: "health-education", labelKey: "industriesHealthFilter" },
    ];

    // Filter industries based on active category and search query
    const filteredIndustries = useMemo(() => {
        return industries.filter((industry) => {
            const meta = INDUSTRY_METADATA[industry.slug];
            const matchesCategory = selectedCategory === "all" || meta?.category === selectedCategory;

            if (!matchesCategory) return false;

            if (!searchQuery.trim()) return true;

            const query = searchQuery.toLowerCase().trim();
            const title = tIndustries(`${industry.slug}.title`).toLowerCase();
            const desc = tIndustries(`${industry.slug}.shortDescription`).toLowerCase();
            const tag = isRtl ? (meta?.tagAr?.toLowerCase() || "") : (meta?.tagEn?.toLowerCase() || "");

            return title.includes(query) || desc.includes(query) || tag.includes(query);
        });
    }, [selectedCategory, searchQuery, tIndustries, isRtl]);

    return (
        <section id="industries" className="w-full py-16 md:py-28 lg:py-36 bg-background relative overflow-hidden">
            {/* Ambient Backlight */}
            <div className="absolute top-1/3 -start-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('industriesBadge')}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('industriesTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('industriesSubtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* User-Friendly Controls: Filter Pills & Instant Search Bar */}
                <Reveal variant="rise" delay={0.2} className="mb-10 sm:mb-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-2 sm:p-2.5 rounded-3xl bg-secondary/30 border border-border/60 backdrop-blur-sm">
                        {/* Interactive Category Selector */}
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 w-full md:w-auto">
                            {categories.map((cat) => {
                                const isActive = selectedCategory === cat.id;
                                return (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setSelectedCategory(cat.id)}
                                        className={`relative px-4 py-2 rounded-2xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                                            isActive
                                                ? "bg-primary text-primary-foreground shadow-sm"
                                                : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                                        }`}
                                    >
                                        <span>{t(cat.labelKey)}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search Input Bar */}
                        <div className="relative w-full md:w-80">
                            <div className="absolute inset-y-0 start-3.5 flex items-center pointer-events-none text-muted-foreground">
                                <Search className="w-4 h-4" />
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('industriesSearchPlaceholder')}
                                className="w-full ps-10 pe-9 py-2 rounded-2xl bg-card border border-border/60 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="absolute inset-y-0 end-2.5 flex items-center px-1 text-muted-foreground hover:text-foreground"
                                    aria-label={t('industriesResetSearch')}
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    </div>
                </Reveal>

                {/* Industries Grid */}
                {filteredIndustries.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredIndustries.map((industry) => {
                                const Icon = industry.icon;
                                const meta = INDUSTRY_METADATA[industry.slug];
                                const href = `/industries/${isRtl ? industry.arabicSlug : industry.slug}`;
                                const tag = isRtl ? meta?.tagAr : meta?.tagEn;

                                return (
                                    <motion.div
                                        key={industry.slug}
                                        layout
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                                        className="h-full"
                                    >
                                        <Link
                                            href={href}
                                            className="group block h-full rounded-[2rem] p-1 bg-gradient-to-b from-border/70 via-border/30 to-border/50 hover:from-accent/50 hover:to-border/80 transition-all duration-400 shadow-xs hover:shadow-xl hover:shadow-accent/5"
                                        >
                                            <div className="h-full rounded-[calc(2rem-4px)] bg-card p-6 flex flex-col justify-between border border-border/40 transition-colors group-hover:border-accent/40 relative overflow-hidden">
                                                {/* Subtle Corner Glow on Hover */}
                                                <div className="absolute top-0 end-0 w-28 h-28 bg-accent/5 rounded-bl-full pointer-events-none group-hover:bg-accent/15 transition-colors duration-400" />

                                                <div>
                                                    {/* Top Row: Icon + Sector Badge */}
                                                    <div className="flex items-center justify-between gap-3 mb-5">
                                                        <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300 shadow-xs">
                                                            <Icon className="h-6 w-6" strokeWidth={1.75} />
                                                        </div>

                                                        {tag && (
                                                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary/80 text-muted-foreground text-[11px] font-medium tracking-tight border border-border/50 group-hover:text-foreground transition-colors">
                                                                {tag}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Industry Title */}
                                                    <h3 className="text-lg font-semibold font-headline tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-2.5">
                                                        {tIndustries(`${industry.slug}.title`)}
                                                    </h3>

                                                    {/* Descriptive Pitch */}
                                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                                        {tIndustries(`${industry.slug}.shortDescription`)}
                                                    </p>
                                                </div>

                                                {/* Bottom Action Strip with Button-in-Button Trailing Arrow */}
                                                <div className="pt-5 mt-5 border-t border-border/40 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                                    <span>{t('industriesExplore')}</span>
                                                    <div className="w-8 h-8 rounded-full bg-secondary/80 border border-border/60 flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300">
                                                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    /* Empty Search State */
                    <div className="rounded-3xl border border-dashed border-border/80 p-12 text-center max-w-md mx-auto my-8">
                        <Building2 className="w-10 h-10 text-muted-foreground/60 mx-auto mb-3" />
                        <h4 className="text-base font-semibold text-foreground mb-1">
                            {t('industriesNoResults')}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-4">
                            "{searchQuery}"
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery("");
                                setSelectedCategory("all");
                            }}
                            className="px-4 py-2 rounded-full bg-secondary text-foreground text-xs font-medium hover:bg-secondary/80 transition-all"
                        >
                            {t('industriesResetSearch')}
                        </button>
                    </div>
                )}

                {/* Bottom Magnet Banner for Custom / Unlisted GCC Sectors */}
                <Reveal variant="rise" delay={0.25} className="mt-16 sm:mt-20">
                    <div className="rounded-[2.5rem] p-1.5 bg-gradient-to-r from-accent/30 via-border/60 to-primary/30 shadow-lg">
                        <div className="rounded-[calc(2.5rem-6px)] bg-card/95 backdrop-blur-md p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 border border-border/40">
                            <div className="max-w-2xl text-center lg:text-start">
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    Bespoke GCC Sector Architecture
                                </span>
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-light font-headline tracking-tight text-foreground">
                                    {t('industriesCustomTitle')}
                                </h3>
                                <p className="mt-2 text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                                    {t('industriesCustomSubtitle')}
                                </p>
                            </div>

                            <Link
                                href="/contact"
                                className="shrink-0 px-6 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center gap-2 group"
                            >
                                <PhoneCall className="w-4 h-4" />
                                <span>{t('industriesCustomCta')}</span>
                                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ms-1">
                                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                </div>
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
