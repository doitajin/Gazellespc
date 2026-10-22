"use client";

import { useState } from "react";
import {
    Target,
    Telescope,
    BarChart3,
    MapPin,
    Settings2,
    CheckCircle2,
    CreditCard,
    MessageCircle,
    Languages,
    CalendarDays,
    ShieldCheck,
    TrendingUp,
    Sparkles,
    ArrowUpRight,
    Zap,
    Check
} from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import { motion, AnimatePresence } from "framer-motion";

const differentiators = [
    { icon: Target, key: "d1" },
    { icon: Telescope, key: "d2" },
    { icon: BarChart3, key: "d3" },
    { icon: MapPin, key: "d4" },
    { icon: Settings2, key: "d5" },
    { icon: CheckCircle2, key: "d6" },
];

const paymentMethods = [
    { id: "thawani", name: "Thawani", badge: "Oman Standard" },
    { id: "debit", name: "Debit / OmanNet", badge: "Direct Pay" },
    { id: "apple", name: "Apple Pay", badge: "1-Tap" },
    { id: "benefit", name: "Benefit / GCC", badge: "Cross-Border" }
];

export default function DigitalExperienceSection() {
    const t = useTranslations('HomePage');
    const tDiff = useTranslations('Differentiators');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    const [activeMethod, setActiveMethod] = useState("thawani");
    const [bilingualView, setBilingualView] = useState<"ar" | "en">(isRtl ? "ar" : "en");
    const [paidSimulated, setPaidSimulated] = useState(false);

    return (
        <section id="digital-experience" className="w-full py-16 md:py-28 lg:py-36 bg-background relative overflow-hidden">
            {/* Ambient Background Lighting */}
            <div className="absolute top-1/4 -start-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Header & Strategic Narrative */}
                <div className="max-w-3xl mb-14 md:mb-20">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('experienceBadge')}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('experienceTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                            {t('experienceSubtitle')}
                        </p>
                    </Reveal>

                    <Reveal variant="rise" delay={0.22}>
                        <div className="mt-6 text-base md:text-lg text-muted-foreground/90 font-light leading-relaxed border-s-2 border-accent/40 ps-4">
                            {t.rich('experienceParagraph1', {
                                p: (chunks) => <p>{chunks}</p>
                            })}
                        </div>
                    </Reveal>
                </div>

                {/* Asymmetrical Bento Grid: 4 GCC Core Capabilities */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-20">
                    
                    {/* Card 1: Local Payment Gateways & Compliance (Span 7) */}
                    <Reveal variant="rise" delay={0.1} className="lg:col-span-7 flex">
                        <div className="w-full rounded-[2rem] p-1.5 bg-gradient-to-b from-border/80 via-border/40 to-border/60 hover:from-accent/40 hover:to-border/60 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-accent/5">
                            <div className="rounded-[calc(2rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between h-full border border-border/50 relative overflow-hidden">
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                            <CreditCard className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.paymentsTag')}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-medium">
                                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                                            <span>{t('gccCards.paymentsVerified')}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                                        {t('gccCards.paymentsTitle')}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                                        {t('gccCards.paymentsDesc')}
                                    </p>
                                </div>

                                {/* Interactive Mini Payment Sandbox */}
                                <div className="mt-6 pt-6 border-t border-border/60">
                                    <div className="rounded-2xl bg-secondary/30 p-4 border border-border/40">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                                            <span className="font-medium">Oman Local Checkout Simulation</span>
                                            <span className="font-mono text-accent font-semibold">OMR 450.000</span>
                                        </div>

                                        {/* Gateway pills */}
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                                            {paymentMethods.map((method) => {
                                                const isSelected = activeMethod === method.id;
                                                return (
                                                    <button
                                                        key={method.id}
                                                        type="button"
                                                        onClick={() => {
                                                            setActiveMethod(method.id);
                                                            setPaidSimulated(false);
                                                        }}
                                                        className={`px-3 py-2 rounded-xl text-xs font-medium transition-all text-start flex flex-col justify-between border ${
                                                            isSelected
                                                                ? "bg-accent/15 border-accent text-foreground shadow-sm"
                                                                : "bg-card/60 border-border/50 text-muted-foreground hover:bg-card hover:text-foreground"
                                                        }`}
                                                    >
                                                        <span className="font-semibold truncate">{method.name}</span>
                                                        <span className="text-[10px] text-muted-foreground mt-0.5">{method.badge}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Action Bar */}
                                        <div className="flex items-center justify-between gap-3 pt-2">
                                            <div className="text-[11px] text-muted-foreground flex items-center gap-1">
                                                <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                                                <span>Central Bank of Oman Gateway Standard</span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => setPaidSimulated(true)}
                                                className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all shadow-sm"
                                            >
                                                {paidSimulated ? (
                                                    <>
                                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                                        <span>Verified & Settled</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>Test Checkout</span>
                                                        <ArrowUpRight className="w-3 h-3" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Card 2: WhatsApp-First Direct Conversion (Span 5) */}
                    <Reveal variant="rise" delay={0.18} className="lg:col-span-5 flex">
                        <div className="w-full rounded-[2rem] p-1.5 bg-gradient-to-b from-border/80 via-border/40 to-border/60 hover:from-emerald-500/30 hover:to-border/60 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-emerald-500/5">
                            <div className="rounded-[calc(2rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between h-full border border-border/50 relative overflow-hidden">
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                            <MessageCircle className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.whatsappTag')}</span>
                                        </div>
                                        <span className="text-[11px] font-mono text-muted-foreground">Oman / GCC Funnel</span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                                        {t('gccCards.whatsappTitle')}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                                        {t('gccCards.whatsappDesc')}
                                    </p>
                                </div>

                                {/* Simulated WhatsApp Flow */}
                                <div className="mt-6 pt-6 border-t border-border/60 space-y-3">
                                    <div className="rounded-2xl bg-secondary/40 p-4 border border-border/40 space-y-3">
                                        {/* User Bubble */}
                                        <div className="flex justify-end">
                                            <div className="max-w-[85%] rounded-2xl rounded-tr-none px-3.5 py-2 bg-accent/15 text-foreground text-xs leading-relaxed border border-accent/20">
                                                <p>{t('gccCards.whatsappUserMsg')}</p>
                                                <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-muted-foreground">
                                                    <span>11:42 AM</span>
                                                    <Check className="w-2.5 h-2.5 text-accent" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Response Bubble */}
                                        <div className="flex justify-start">
                                            <div className="max-w-[85%] rounded-2xl rounded-tl-none px-3.5 py-2 bg-card text-foreground text-xs leading-relaxed border border-border/60 shadow-xs">
                                                <p className="font-medium text-emerald-600 dark:text-emerald-400 text-[10px] mb-0.5">Gazelle Direct Desk</p>
                                                <p>{t('gccCards.whatsappReplyMsg')}</p>
                                                <div className="flex items-center justify-end gap-1 mt-1 text-[9px] text-muted-foreground">
                                                    <span>11:43 AM</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                                        <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
                                            <Zap className="w-3 h-3" />
                                            {t('gccCards.whatsappStat')}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Card 3: Bilingual UX & Native Arabic Craft (Span 5) */}
                    <Reveal variant="rise" delay={0.24} className="lg:col-span-5 flex">
                        <div className="w-full rounded-[2rem] p-1.5 bg-gradient-to-b from-border/80 via-border/40 to-border/60 hover:from-accent/40 hover:to-border/60 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-accent/5">
                            <div className="rounded-[calc(2rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between h-full border border-border/50 relative overflow-hidden">
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                            <Languages className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.bilingualTag')}</span>
                                        </div>
                                        <span className="text-[11px] text-emerald-500 font-semibold flex items-center gap-1">
                                            <CheckCircle2 className="w-3 h-3" />
                                            {t('gccCards.bilingualStatus')}
                                        </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                                        {t('gccCards.bilingualTitle')}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                                        {t('gccCards.bilingualDesc')}
                                    </p>
                                </div>

                                {/* Typography and RTL Switcher Showcase */}
                                <div className="mt-6 pt-6 border-t border-border/60 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-muted-foreground font-medium">Bilingual Typography Sandbox</span>
                                        <div className="inline-flex rounded-full p-0.5 bg-secondary border border-border/60">
                                            <button
                                                type="button"
                                                onClick={() => setBilingualView("ar")}
                                                className={`px-2.5 py-0.5 text-xs rounded-full font-medium transition-all ${
                                                    bilingualView === "ar"
                                                        ? "bg-card text-foreground shadow-xs"
                                                        : "text-muted-foreground hover:text-foreground"
                                                }`}
                                            >
                                                العربية
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setBilingualView("en")}
                                                className={`px-2.5 py-0.5 text-xs rounded-full font-medium transition-all ${
                                                    bilingualView === "en"
                                                        ? "bg-card text-foreground shadow-xs"
                                                        : "text-muted-foreground hover:text-foreground"
                                                }`}
                                            >
                                                English
                                            </button>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl bg-secondary/30 p-4 border border-border/40 min-h-[90px] flex items-center justify-center text-center">
                                        <AnimatePresence mode="wait">
                                            {bilingualView === "ar" ? (
                                                <motion.div
                                                    key="ar"
                                                    initial={{ opacity: 0, y: 6 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -6 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="space-y-1"
                                                >
                                                    <p className="text-base font-semibold text-foreground font-headline">
                                                        {t('gccCards.bilingualArPreview')}
                                                    </p>
                                                    <p className="text-[11px] text-muted-foreground">
                                                        طباعة وتصميم يدعم اليمين إلى اليسار بهوية محلية
                                                    </p>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="en"
                                                    initial={{ opacity: 0, y: 6 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -6 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="space-y-1"
                                                >
                                                    <p className="text-base font-semibold text-foreground font-headline">
                                                        {t('gccCards.bilingualEnPreview')}
                                                    </p>
                                                    <p className="text-[11px] text-muted-foreground">
                                                        High-converting digital architecture tailored for GCC
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Card 4: GCC Seasonal Campaign Engines (Span 7) */}
                    <Reveal variant="rise" delay={0.3} className="lg:col-span-7 flex">
                        <div className="w-full rounded-[2rem] p-1.5 bg-gradient-to-b from-border/80 via-border/40 to-border/60 hover:from-accent/40 hover:to-border/60 transition-all duration-500 shadow-sm hover:shadow-xl hover:shadow-accent/5">
                            <div className="rounded-[calc(2rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between h-full border border-border/50 relative overflow-hidden">
                                <div>
                                    <div className="flex items-center justify-between gap-4 mb-4">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                            <CalendarDays className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.seasonalTag')}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                                            <TrendingUp className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.seasonalStat')}</span>
                                        </div>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                                        {t('gccCards.seasonalTitle')}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                                        {t('gccCards.seasonalDesc')}
                                    </p>
                                </div>

                                {/* Seasonal Peak Milestones */}
                                <div className="mt-6 pt-6 border-t border-border/60">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="rounded-2xl bg-secondary/30 p-3.5 border border-border/40 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono text-accent font-semibold block mb-1">Peak 01</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone1')}
                                                </h4>
                                            </div>
                                            <p className="text-[11px] text-muted-foreground mt-2">
                                                Late night 10 PM - 2 AM conversion optimization
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-secondary/30 p-3.5 border border-border/40 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono text-accent font-semibold block mb-1">Peak 02</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone2')}
                                                </h4>
                                            </div>
                                            <p className="text-[11px] text-muted-foreground mt-2">
                                                Instant gifting funnels & flash promotional checkouts
                                            </p>
                                        </div>

                                        <div className="rounded-2xl bg-secondary/30 p-3.5 border border-border/40 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono text-accent font-semibold block mb-1">Peak 03</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone3')}
                                                </h4>
                                            </div>
                                            <p className="text-[11px] text-muted-foreground mt-2">
                                                National pride campaigns & localized high-intent SEO
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                {/* Section Header for the 6 Differentiators */}
                <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border/60 pb-6">
                    <div>
                        <h3 className="text-2xl sm:text-3xl font-light font-headline tracking-tight text-foreground">
                            {t('gccCards.differentiatorsTitle')}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground mt-1 max-w-xl">
                            {t('gccCards.differentiatorsSubtitle')}
                        </p>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/80 tracking-wider uppercase">
                        6 Pillars of Execution
                    </span>
                </div>

                {/* Refined 6 Differentiators Matrix */}
                <RevealStaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
                    {differentiators.map((item, index) => {
                        const Icon = item.icon;
                        const titleKey = item.key;
                        const descKey = `${item.key}Desc`;

                        return (
                            <div key={item.key} className="h-full">
                                <div className="group h-full rounded-2xl p-1 bg-gradient-to-b from-border/70 via-border/30 to-border/50 hover:from-accent/40 hover:to-border/60 transition-all duration-300 shadow-xs hover:shadow-md">
                                    <div className="h-full rounded-[calc(1rem-2px)] bg-card p-5 flex flex-col justify-between border border-border/40 transition-colors group-hover:border-accent/30">
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform duration-300">
                                                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                                                </div>
                                                <span className="text-[10px] font-mono text-muted-foreground/70">
                                                    0{index + 1}
                                                </span>
                                            </div>

                                            <h4 className="font-semibold text-sm sm:text-base text-foreground font-headline tracking-tight mb-2">
                                                {tDiff(titleKey)}
                                            </h4>
                                            <p className="text-xs text-muted-foreground leading-relaxed">
                                                {tDiff(descKey)}
                                            </p>
                                        </div>

                                        <div className="pt-4 mt-4 border-t border-border/30 flex items-center justify-between text-[11px] text-accent/80 group-hover:text-accent font-medium">
                                            <span>Learn standard</span>
                                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </RevealStaggerGroup>
            </div>
        </section>
    );
}
