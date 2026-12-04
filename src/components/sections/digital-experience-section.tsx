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
    ArrowUpRight,
    Zap,
    Check
} from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import { motion, AnimatePresence } from "framer-motion";
import { GlowCard } from "@/components/ui/spotlight-card";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

const differentiators = [
    { icon: Target, key: "d1" },
    { icon: Telescope, key: "d2" },
    { icon: BarChart3, key: "d3" },
    { icon: MapPin, key: "d4" },
    { icon: Settings2, key: "d5" },
    { icon: CheckCircle2, key: "d6" },
];

const paymentMethods = [
    { id: "thawani", nameKey: "methodThawani", badgeKey: "badgeOmanStandard" },
    { id: "debit", nameKey: "methodDebit", badgeKey: "badgeDirectPay" },
    { id: "apple", nameKey: "methodApple", badgeKey: "badgeOneTap" },
    { id: "benefit", nameKey: "methodBenefit", badgeKey: "badgeCrossBorder" }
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
        <section id="digital-experience" className="w-full py-8 md:py-12 lg:py-16 bg-background relative overflow-hidden">
            {/* Subtle Ambient Refractive Glass Wash */}
            <AmbientRefractiveWash variant="section" />

            <div className="container px-4 md:px-6 relative z-10">
                {/* Header & Strategic Narrative */}
                <div className="max-w-3xl mb-6 md:mb-8">
                    <Reveal variant="blur-rise">
                        <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                            <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                            {t('experienceBadge')}
                        </p>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.22] rtl:leading-[1.34]">
                            {t('experienceTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                            {t('experienceSubtitle')}
                        </p>
                    </Reveal>

                    <Reveal variant="rise" delay={0.22}>
                        <div className="mt-5 max-w-2xl text-base md:text-lg text-muted-foreground/90 font-light leading-relaxed">
                            {t.rich('experienceParagraph1', {
                                p: (chunks) => <p>{chunks}</p>
                            })}
                        </div>
                    </Reveal>
                </div>

                {/* Asymmetrical Bento Grid: 4 GCC Core Capabilities */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch mb-10">

                    {/* Card 1: Local Payment Gateways & Compliance (Span 7) */}
                    <Reveal variant="rise" delay={0.1} className="lg:col-span-7 flex">
                        <GlowCard glowColor="blue" customSize className="w-full rounded-xl p-4 sm:p-6 flex flex-col justify-between">
                            <div className="flex flex-col justify-between h-full relative overflow-hidden">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                                            <CreditCard className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.paymentsTag')}</span>
                                        </span>
                                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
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
                                <div className="mt-4 pt-2">
                                    <div className="rounded-lg border border-border/50 bg-secondary/25 p-3">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2.5">
                                            <span className="font-medium">{t('gccCards.mock.checkoutTitle')}</span>
                                            <span className="font-mono tabular-nums text-accent-ink font-semibold">{t('gccCards.mock.checkoutAmount')}</span>
                                        </div>

                                        {/* Gateway selectors */}
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                                            {paymentMethods.map((method) => {
                                                const isSelected = activeMethod === method.id;
                                                return (
                                                    <button
                                                        key={method.id}
                                                        type="button"
                                                        aria-pressed={isSelected}
                                                        onClick={() => {
                                                            setActiveMethod(method.id);
                                                            setPaidSimulated(false);
                                                        }}
                                                        className={`px-3 py-2 rounded-lg border text-xs font-medium transition-all text-start flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${isSelected
                                                            ? "border-accent/55 bg-accent/15 text-foreground shadow-xs"
                                                            : "border-border/45 bg-card/75 text-muted-foreground hover:border-border hover:text-foreground"
                                                            }`}
                                                    >
                                                        <span className="font-semibold truncate">{t(`gccCards.mock.${method.nameKey}`)}</span>
                                                        <span className="text-[11px] text-muted-foreground mt-0.5">{t(`gccCards.mock.${method.badgeKey}`)}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Action Bar */}
                                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-border/40">
                                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                <ShieldCheck className="w-3 h-3 text-emerald-500 shrink-0" />
                                                <span>{t('gccCards.mock.gatewayStandard')}</span>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => setPaidSimulated(true)}
                                                className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 hover:opacity-90 active:scale-95 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                                            >
                                                {paidSimulated ? (
                                                    <>
                                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                                        <span>{t('gccCards.mock.verifiedSettled')}</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>{t('gccCards.mock.testCheckout')}</span>
                                                        <ArrowUpRight className="w-3 h-3" />
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlowCard>
                    </Reveal>

                    {/* Card 2: WhatsApp-First Direct Conversion (Span 5) */}
                    <Reveal variant="rise" delay={0.18} className="lg:col-span-5 flex">
                        <GlowCard glowColor="green" customSize className="w-full rounded-xl p-4 sm:p-6 flex flex-col justify-between">
                            <div className="flex flex-col justify-between h-full relative overflow-hidden">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                                            <MessageCircle className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.whatsappTag')}</span>
                                        </span>
                                        <span className="text-xs font-mono tabular-nums text-muted-foreground">{t('gccCards.mock.funnelLabel')}</span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-light font-headline tracking-tight text-foreground">
                                        {t('gccCards.whatsappTitle')}
                                    </h3>
                                    <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                                        {t('gccCards.whatsappDesc')}
                                    </p>
                                </div>

                                {/* Simulated WhatsApp Flow */}
                                <div className="mt-4 pt-2 space-y-2">
                                    <div className="rounded-lg bg-secondary/40 p-3 space-y-2">
                                        {/* User Bubble */}
                                        <div className="flex justify-end">
                                            <div className="max-w-[85%] rounded-lg rounded-tr-none px-3.5 py-2 bg-accent/15 text-foreground text-xs leading-relaxed border border-accent/20">
                                                <p>{t('gccCards.whatsappUserMsg')}</p>
                                                <div className="flex items-center justify-end gap-1 mt-1 text-xs text-muted-foreground">
                                                    <span>{t('gccCards.mock.timeUser')}</span>
                                                    <Check className="w-3 h-3 text-accent-ink" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Response Bubble */}
                                        <div className="flex justify-start">
                                            <div className="max-w-[85%] rounded-lg rounded-tl-none px-3.5 py-2 bg-card text-foreground text-xs leading-relaxed shadow-xs">
                                                <p className="font-medium text-emerald-700 dark:text-emerald-400 text-xs mb-0.5">{t('gccCards.mock.deskName')}</p>
                                                <p>{t('gccCards.whatsappReplyMsg')}</p>
                                                <div className="flex items-center justify-end gap-1 mt-1 text-xs text-muted-foreground">
                                                    <span>{t('gccCards.mock.timeReply')}</span>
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
                        </GlowCard>
                    </Reveal>

                    {/* Card 3: Bilingual UX & Native Arabic Craft (Span 5) */}
                    <Reveal variant="rise" delay={0.24} className="lg:col-span-5 flex">
                        <GlowCard glowColor="purple" customSize className="w-full rounded-xl p-4 sm:p-6 flex flex-col justify-between">
                            <div className="flex flex-col justify-between h-full relative overflow-hidden">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                                            <Languages className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.bilingualTag')}</span>
                                        </span>
                                        <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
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
                                <div className="mt-4 pt-2 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs text-muted-foreground font-medium">{t('gccCards.mock.sandboxTitle')}</span>
                                        <div className="inline-flex rounded-full p-0.5 bg-secondary border border-border/45">
                                            <button
                                                type="button"
                                                aria-pressed={bilingualView === "ar"}
                                                onClick={() => setBilingualView("ar")}
                                                className={`px-2.5 py-0.5 text-xs rounded-full font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${bilingualView === "ar"
                                                    ? "bg-card text-foreground shadow-xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                                    }`}
                                            >
                                                {t('gccCards.mock.viewAr')}
                                            </button>
                                            <button
                                                type="button"
                                                aria-pressed={bilingualView === "en"}
                                                onClick={() => setBilingualView("en")}
                                                className={`px-2.5 py-0.5 text-xs rounded-full font-medium whitespace-nowrap shrink-0 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${bilingualView === "en"
                                                    ? "bg-card text-foreground shadow-xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                                    }`}
                                            >
                                                {t('gccCards.mock.viewEn')}
                                            </button>
                                        </div>
                                    </div>

                                    <div className="rounded-lg border border-border/50 bg-secondary/25 p-4 min-h-[90px] flex items-center justify-center text-center">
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
                                                    <p className="text-base font-semibold text-foreground font-headline leading-snug">
                                                        {t('gccCards.bilingualArPreview')}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {t('gccCards.mock.arPreviewBody')}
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
                                                    <p className="text-base font-semibold text-foreground font-headline leading-snug">
                                                        {t('gccCards.bilingualEnPreview')}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {t('gccCards.mock.enPreviewBody')}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </GlowCard>
                    </Reveal>

                    {/* Card 4: GCC Seasonal Campaign Engines (Span 7) */}
                    <Reveal variant="rise" delay={0.3} className="lg:col-span-7 flex">
                        <GlowCard glowColor="orange" customSize className="w-full rounded-xl p-4 sm:p-6 flex flex-col justify-between">
                            <div className="flex flex-col justify-between h-full relative overflow-hidden">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-accent-ink">
                                            <CalendarDays className="w-3.5 h-3.5" />
                                            <span>{t('gccCards.seasonalTag')}</span>
                                        </span>
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-accent-ink">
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
                                <div className="mt-4 pt-2">
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="rounded-lg border border-border/50 bg-secondary/25 p-3 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono tabular-nums text-accent-ink font-semibold block mb-1">{t('gccCards.mock.peak1')}</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone1')}
                                                </h4>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">
                                                {t('gccCards.mock.peak1Desc')}
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-border/50 bg-secondary/25 p-3.5 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono tabular-nums text-accent-ink font-semibold block mb-1">{t('gccCards.mock.peak2')}</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone2')}
                                                </h4>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">
                                                {t('gccCards.mock.peak2Desc')}
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-border/50 bg-secondary/25 p-3.5 flex flex-col justify-between">
                                            <div>
                                                <span className="text-xs font-mono tabular-nums text-accent-ink font-semibold block mb-1">{t('gccCards.mock.peak3')}</span>
                                                <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                                                    {t('gccCards.seasonalMilestone3')}
                                                </h4>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">
                                                {t('gccCards.mock.peak3Desc')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlowCard>
                    </Reveal>
                </div>

                {/* Section Header for the 6 Differentiators */}
                <div className="mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-border/45 pt-8 pb-2">
                    <div>
                        <h3 className="text-balance text-2xl sm:text-3xl font-light font-headline tracking-tight text-foreground">
                            {t('gccCards.differentiatorsTitle')}
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground mt-1 max-w-xl">
                            {t('gccCards.differentiatorsSubtitle')}
                        </p>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase">
                        {t('gccCards.mock.pillarsLabel')}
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
                                <GlowCard glowColor="blue" customSize className="group h-full rounded-xl p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-ink transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                                                <Icon className="h-5 w-5" strokeWidth={1.75} />
                                            </div>
                                            <span className="text-xs font-mono tabular-nums text-muted-foreground">
                                                0{index + 1}
                                            </span>
                                        </div>

                                        <h4 className="font-semibold text-sm sm:text-base text-foreground font-headline tracking-tight mb-1">
                                            {tDiff(titleKey)}
                                        </h4>
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {tDiff(descKey)}
                                        </p>
                                    </div>


                                </GlowCard>
                            </div>
                        );
                    })}
                </RevealStaggerGroup>
            </div>
        </section>
    );
}
