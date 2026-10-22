"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { services } from "@/lib/services";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/reveal";
import { motion, AnimatePresence } from "framer-motion";
import {
    Sparkles,
    ArrowUpRight,
    Globe,
    ShoppingBag,
    Bot,
    TrendingUp,
    Share2,
    Search,
    Check
} from "lucide-react";

// Service specific metadata and technical deliverables
const SERVICE_META: Record<string, {
    category: "platforms" | "growth";
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    deliverablesEn: string[];
    deliverablesAr: string[];
    tagEn: string;
    tagAr: string;
}> = {
    'web-design-company-muscat': {
        category: 'platforms',
        icon: Globe,
        deliverablesEn: ["Headless Next.js", "Bilingual RTL / LTR", "Speed Score 95+"],
        deliverablesAr: ["بنية Next.js متقدمة", "عربي وإنجليزي أصيل", "سرعة أداء 95+"],
        tagEn: "Web Architecture",
        tagAr: "بنية وتصميم الويب"
    },
    'ecommerce-development-muscat': {
        category: 'platforms',
        icon: ShoppingBag,
        deliverablesEn: ["Thawani & Debit Pay", "Inventory Sync", "WhatsApp Checkout"],
        deliverablesAr: ["دفع ثواني والبطاقات", "مزامنة المخزون", "شراء عبر واتساب"],
        tagEn: "Local E-Commerce",
        tagAr: "تجارة إلكترونية محلية"
    },
    'ai-solutions-muscat': {
        category: 'platforms',
        icon: Bot,
        deliverablesEn: ["Custom AI Workflows", "WhatsApp AI Agent", "CRM Automation"],
        deliverablesAr: ["مسارات ذكاء اصطناعي", "وكيل واتساب ذكي", "أتمتة إدارة العملاء"],
        tagEn: "AI & Automation",
        tagAr: "أتمتة وذكاء اصطناعي"
    },
    'digital-marketing-agency-muscat': {
        category: 'growth',
        icon: TrendingUp,
        deliverablesEn: ["Google Ads Muscat", "Conversion Funnels", "Verified ROI Analytics"],
        deliverablesAr: ["إعلانات جوجل مسقط", "قنوات تحويل المبيعات", "تقارير أداء وعائد حقيقي"],
        tagEn: "Performance Ads",
        tagAr: "إعلانات الأداء المباشر"
    },
    'social-media-management-muscat': {
        category: 'growth',
        icon: Share2,
        deliverablesEn: ["Instagram Discovery", "Bilingual Copywriting", "Lead Generation"],
        deliverablesAr: ["استكشاف إنستغرام", "صياغة محتوى احترافي", "توليد عملاء محتملين"],
        tagEn: "Social Commerce",
        tagAr: "تجارة عبر المنصات"
    },
    'seo-company-oman': {
        category: 'growth',
        icon: Search,
        deliverablesEn: ["Google Maps #1", "Muscat Keywords", "Zero Spam Guarantee"],
        deliverablesAr: ["تصدر خرائط جوجل", "كلمات بحث مسقط التجارية", "توافق تام مع خوارزميات جوجل"],
        tagEn: "Local Search SEO",
        tagAr: "تصدر محركات البحث"
    }
};

const allowedSlugs = [
    'web-design-company-muscat',
    'ecommerce-development-muscat',
    'digital-marketing-agency-muscat',
    'seo-company-oman',
    'ai-solutions-muscat',
    'social-media-management-muscat'
];

export default function ServicesSection() {
    const t = useTranslations('HomePage');
    const tServices = useTranslations('Services');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    const [selectedCategory, setSelectedCategory] = useState<"all" | "platforms" | "growth">("all");

    // Filter service cards
    const filteredCards = useMemo(() => {
        return services
            .filter(service => allowedSlugs.includes(service.slug))
            .filter(service => {
                const meta = SERVICE_META[service.slug];
                if (selectedCategory === "all") return true;
                return meta?.category === selectedCategory;
            })
            .map(service => {
                const image = PlaceHolderImages.find(p => p.id === service.imageId);
                const meta = SERVICE_META[service.slug];
                return {
                    slug: service.slug,
                    title: tServices(`${service.slug}.title`),
                    src: service.imageUrl || image?.imageUrl || "/images/services/website-design.jpg",
                    description: tServices(`${service.slug}.shortDescription`),
                    href: `/services/${locale === 'ar' ? service.arabicSlug : service.slug}`,
                    meta
                };
            });
    }, [selectedCategory, tServices, locale]);

    return (
        <section id="services" className="w-full py-16 md:py-28 lg:py-36 bg-background relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute top-1/4 -start-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('servicesBadge')}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('servicesTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('servicesSubtitle')}
                        </p>
                    </Reveal>

                    {/* Filter Selector Pills */}
                    <Reveal variant="rise" delay={0.22} className="mt-8">
                        <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-secondary/40 border border-border/60 backdrop-blur-sm">
                            <button
                                type="button"
                                onClick={() => setSelectedCategory("all")}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                                    selectedCategory === "all"
                                        ? "bg-primary text-primary-foreground shadow-xs"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {t('servicesFilterAll')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedCategory("platforms")}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                                    selectedCategory === "platforms"
                                        ? "bg-primary text-primary-foreground shadow-xs"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {t('servicesFilterPlatforms')}
                            </button>
                            <button
                                type="button"
                                onClick={() => setSelectedCategory("growth")}
                                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                                    selectedCategory === "growth"
                                        ? "bg-primary text-primary-foreground shadow-xs"
                                        : "text-muted-foreground hover:text-foreground"
                                }`}
                            >
                                {t('servicesFilterGrowth')}
                            </button>
                        </div>
                    </Reveal>
                </div>

                {/* Services Grid with Double-Bezel Architecture */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredCards.map((card) => {
                            const Icon = card.meta?.icon || Globe;
                            const tag = isRtl ? card.meta?.tagAr : card.meta?.tagEn;
                            const deliverables = isRtl ? card.meta?.deliverablesAr : card.meta?.deliverablesEn;

                            return (
                                <motion.div
                                    key={card.slug}
                                    layout
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                                    className="h-full"
                                >
                                    <Link
                                        href={card.href}
                                        className="group block h-full rounded-[2.25rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 hover:from-accent/50 hover:to-border/80 transition-all duration-500 shadow-xs hover:shadow-2xl hover:shadow-accent/5"
                                    >
                                        <div className="h-full rounded-[calc(2.25rem-6px)] bg-card overflow-hidden flex flex-col justify-between border border-border/40 group-hover:border-accent/40 transition-colors">
                                            
                                            {/* Visual Image Stage with Overlay & Badges */}
                                            <div className="relative aspect-[16/10] overflow-hidden bg-secondary/30">
                                                <Image
                                                    src={card.src}
                                                    alt={card.title}
                                                    width={640}
                                                    height={400}
                                                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                                                {/* Header Badges on Image */}
                                                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                                                    <div className="w-9 h-9 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white">
                                                        <Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
                                                    </div>

                                                    {tag && (
                                                        <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                                                            {tag}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Details & Deliverables */}
                                            <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                                                <div>
                                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-2">
                                                        {card.title}
                                                    </h3>
                                                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
                                                        {card.description}
                                                    </p>

                                                    {/* Key Deliverable Chips */}
                                                    {deliverables && (
                                                        <div className="flex flex-wrap gap-1.5 mb-2">
                                                            {deliverables.map((deliv) => (
                                                                <span
                                                                    key={deliv}
                                                                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary/60 text-muted-foreground text-[10px] sm:text-[11px] font-medium border border-border/40"
                                                                >
                                                                    <Check className="w-2.5 h-2.5 text-emerald-500 shrink-0" />
                                                                    <span>{deliv}</span>
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Bottom Action Strip with Trailing Button-in-Button */}
                                                <div className="pt-5 mt-5 border-t border-border/40 flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                                                    <span className="font-semibold text-accent">
                                                        {t('servicesExplore')}
                                                    </span>
                                                    <div className="w-8 h-8 rounded-full bg-secondary/80 border border-border/60 flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300">
                                                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
