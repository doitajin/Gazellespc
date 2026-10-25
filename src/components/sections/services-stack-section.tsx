"use client";

import Image from "next/image";
import { services } from "@/lib/services";
import { Link } from "@/navigation";
import { useLocale, useTranslations } from "next-intl";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/reveal";
import ScrollStack from "@/components/ScrollStack";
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

// Service-specific metadata: category, icon, bilingual deliverables and tag.
// Kept local to this section because it is homepage-curation copy, not data
// that any other route needs.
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

export default function ServicesStackSection() {
    const t = useTranslations('HomePage');
    const tServices = useTranslations('Services');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    const cards = services
        .filter(service => allowedSlugs.includes(service.slug))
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

    return (
        <section
            id="services"
            // NOTE: no `overflow-hidden` here. An overflow ancestor becomes the
            // sticky scroll container, which silently breaks the pinned left
            // column (and ScrollStack's slots). Clipping lives on the ambient
            // wrapper below instead.
            className="relative w-full bg-background py-16 md:py-28 lg:py-32"
        >
            {/* Ambient lighting — clipped by its own wrapper, not the section */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-1/4 -start-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
                <div className="absolute bottom-1/4 -end-32 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
            </div>

            <div className="container px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                    {/* ---------- LEFT: sticky editorial content ---------- */}
                    <div className="lg:sticky lg:top-[132px] lg:self-start">
                        <Reveal variant="blur-rise">
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-accent-ink">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>{t('servicesBadge')}</span>
                            </div>
                        </Reveal>

                        <Reveal variant="rise" delay={0.08}>
                            <h2 className="font-headline text-3xl font-light leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                                {t('servicesTitle')}
                            </h2>
                        </Reveal>

                        <Reveal variant="rise" delay={0.16}>
                            <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-muted-foreground md:text-lg">
                                {t('servicesSubtitle')}
                            </p>
                        </Reveal>

                        {/* Numbered index — also the crawlable, crawlable text links
                            for these services on the homepage (the cards below are
                            rich but visually dense). */}
                        <Reveal variant="rise" delay={0.24}>
                            <ol className="mt-8 hidden border-t border-border/60 lg:block">
                                {cards.map((card, index) => (
                                    <li key={card.slug} className="border-b border-border/60">
                                        <Link
                                            href={card.href}
                                            className="group flex items-baseline gap-4 py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                        >
                                            <span className="font-mono text-[11px] tabular-nums text-muted-foreground/60">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <span className="flex-1 font-light">{card.title}</span>
                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 rtl:rotate-90" />
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </Reveal>
                    </div>

                    {/* ---------- RIGHT: scroll-stacked service cards ---------- */}
                    <ScrollStack
                        useWindowScroll
                        smoothScroll={false}
                        snap={false}
                        itemDistance={170}
                        itemStackDistance={20}
                        // Pixels, not a percentage: ScrollStack emits this as a
                        // CSS `top` on a sticky element, and a percentage resolves
                        // against the *parent's* height (several thousand px here),
                        // not the viewport. 118px clears the fixed header + section nav.
                        stackPosition={132}
                        baseScale={0.94}
                        itemScale={0.04}
                        dimAmount={0.42}
                        blurAmount={0}
                        className="lg:-mt-6"
                    >
                        {cards.map(card => {
                            const Icon = card.meta?.icon || Globe;
                            const tag = isRtl ? card.meta?.tagAr : card.meta?.tagEn;
                            const deliverables = isRtl ? card.meta?.deliverablesAr : card.meta?.deliverablesEn;

                            return (
                                <Link
                                    key={card.slug}
                                    href={card.href}
                                    // ScrollStack writes inline transform / filter /
                                    // --scroll-stack-dim onto this element, so it must
                                    // keep origin-top and must not set its own transform.
                                    className="group relative flex min-h-[19rem] w-full origin-top flex-col overflow-hidden rounded-[24px] border border-border/60 bg-card will-change-transform sm:min-h-[20rem] sm:flex-row"
                                >
                                    {/* Media */}
                                    <div className="relative h-36 w-full shrink-0 overflow-hidden bg-secondary/30 sm:h-auto sm:w-[40%]">
                                        <Image
                                            src={card.src}
                                            alt={card.title}
                                            fill
                                            sizes="(max-width: 640px) 100vw, 40vw"
                                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent sm:bg-gradient-to-r sm:from-black/55 sm:via-black/10 sm:to-transparent" />

                                        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                                            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-black/55 text-white backdrop-blur-md">
                                                <Icon className="h-4 w-4 text-accent" strokeWidth={1.75} />
                                            </div>
                                            {tag && (
                                                <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
                                                    {tag}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Body */}
                                    <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-7">
                                        <div>
                                            <h3 className="font-headline text-xl font-light tracking-tight text-foreground transition-colors group-hover:text-accent-ink sm:text-2xl">
                                                {card.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                                {card.description}
                                            </p>

                                            {deliverables && (
                                                <ul className="mt-4 flex flex-wrap gap-1.5">
                                                    {deliverables.map(deliv => (
                                                        <li
                                                            key={deliv}
                                                            className="inline-flex items-center gap-1 rounded-full bg-secondary/60 px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:text-[11px]"
                                                        >
                                                            <Check className="h-2.5 w-2.5 shrink-0 text-emerald-500" />
                                                            <span>{deliv}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
                                            <span className="font-semibold text-accent-ink">
                                                {t('servicesExplore')}
                                            </span>
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary/80 text-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                                                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-90 rtl:group-hover:-translate-x-0.5" />
                                            </span>
                                        </div>
                                    </div>

                                    {/* Depth dim — ScrollStack drives --scroll-stack-dim
                                        on this element as cards settle behind one another. */}
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-black opacity-[var(--scroll-stack-dim,0)]"
                                    />
                                </Link>
                            );
                        })}
                    </ScrollStack>
                </div>
            </div>
        </section>
    );
}
