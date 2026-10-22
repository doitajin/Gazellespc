"use client";

import { useState } from "react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import RippleImage from "@/components/ripple-image";
import {
    Compass,
    Palette,
    Rocket,
    Sparkles,
    ArrowUpRight,
    CheckCircle2,
    Check,
    Clock,
    FileCheck
} from "lucide-react";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

const processSteps = [
    {
        step: "01",
        icon: Compass,
        timeframe: "Days 1–7",
        title: "step1Title",
        description: "step1Description",
        details: [
            { title: "step1Detail1Title", description: "step1Detail1Description" },
            { title: "step1Detail2Title", description: "step1Detail2Description" }
        ],
        deliverables: ["Competitor Analysis", "Bilingual User Journey", "Sitemap & Scope"],
        imageId: "home-process-1"
    },
    {
        step: "02",
        icon: Palette,
        timeframe: "Days 8–21",
        title: "step2Title",
        description: "step2Description",
        details: [
            { title: "step2Detail1Title", description: "step2Detail1Description" },
            { title: "step2Detail2Title", description: "step2Detail2Description" }
        ],
        deliverables: ["Figma UI Prototypes", "Next.js Core Architecture", "WhatsApp / CRM Hooks"],
        imageId: "home-process-2"
    },
    {
        step: "03",
        icon: Rocket,
        timeframe: "Days 22–30",
        title: "step3Title",
        description: "step3Description",
        details: [
            { title: "step3Detail1Title", description: "step3Detail1Description" },
            { title: "step3Detail2Title", description: "step3Detail2Description" }
        ],
        deliverables: ["Thawani Payment Live", "Local SEO & Speed 95+", "Staff Handover Training"],
        imageId: "home-process-3"
    },
];

export default function WorkingProcessSection() {
    const t = useTranslations('HomePage');
    const tProcess = useTranslations('ProcessSteps');
    const tStep = useTranslations('Step');

    const [activeTab, setActiveTab] = useState("01");

    return (
        <section id="process" className="w-full py-16 md:py-28 lg:py-36 bg-secondary/15 relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute top-1/3 -start-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14 sm:mb-20">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('processBadge')}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('processTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('processSubtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* Interactive Process Stepper Grid */}
                <div className="space-y-8 lg:space-y-12">
                    {processSteps.map((item, index) => {
                        const image = PlaceHolderImages.find(p => p.id === item.imageId);
                        const Icon = item.icon;
                        const isEven = index % 2 === 1;

                        return (
                            <Reveal
                                key={item.step}
                                variant={isEven ? "drift-end" : "drift-start"}
                                duration={0.6}
                            >
                                <div className="rounded-[2.5rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 hover:from-accent/40 hover:to-border/80 transition-all duration-500 shadow-xs hover:shadow-2xl hover:shadow-accent/5">
                                    <div className="rounded-[calc(2.5rem-6px)] bg-card p-6 sm:p-10 border border-border/40 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                                        
                                        {/* Content Side */}
                                        <div className={`lg:col-span-7 flex flex-col justify-between ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                                            <div>
                                                {/* Step Header */}
                                                <div className="flex items-center justify-between gap-4 mb-4">
                                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                                        <Icon className="w-3.5 h-3.5" />
                                                        <span>{tStep('step')} {item.step}</span>
                                                    </div>

                                                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary/60 px-2.5 py-0.5 rounded-full border border-border/50">
                                                        <Clock className="w-3 h-3 text-accent" />
                                                        <span>{item.timeframe}</span>
                                                    </div>
                                                </div>

                                                <h3 className="text-2xl sm:text-3xl font-light font-headline tracking-tight text-foreground mb-3">
                                                    {tProcess(item.title as any)}
                                                </h3>

                                                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                                                    {tProcess(item.description as any)}
                                                </p>

                                                {/* Key Sub-actions */}
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                                                    {item.details.map((detail) => (
                                                        <div key={detail.title} className="rounded-2xl bg-secondary/30 p-4 border border-border/40">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                                <h4 className="font-semibold text-xs sm:text-sm text-foreground">
                                                                    {tProcess(detail.title as any)}
                                                                </h4>
                                                            </div>
                                                            <p className="text-xs text-muted-foreground leading-relaxed ps-6">
                                                                {tProcess(detail.description as any)}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Deliverable Tags */}
                                                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/40">
                                                    <span className="text-[11px] font-mono text-muted-foreground me-1 flex items-center gap-1">
                                                        <FileCheck className="w-3 h-3 text-accent" />
                                                        Deliverables:
                                                    </span>
                                                    {item.deliverables.map((deliv) => (
                                                        <span
                                                            key={deliv}
                                                            className="px-2.5 py-0.5 rounded-full bg-card text-foreground text-[10px] sm:text-[11px] font-medium border border-border/60 shadow-xs"
                                                        >
                                                            {deliv}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Action Trigger */}
                                            <div className="pt-6 mt-6">
                                                <Link
                                                    href="/contact"
                                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 active:scale-95 transition-all shadow-sm group"
                                                >
                                                    <span>{t('getStartedNow')}</span>
                                                    <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                                                        <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>

                                        {/* Visual Stage Side */}
                                        <div className={`lg:col-span-5 flex items-center justify-center ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                                            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden border border-border/50 shadow-md relative group">
                                                {image && (
                                                    <RippleImage
                                                        imageUrl={image.imageUrl}
                                                        alt={tProcess(item.title as any)}
                                                        data-ai-hint={image.imageHint}
                                                    />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
