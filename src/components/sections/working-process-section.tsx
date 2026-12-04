"use client";

import Image from "next/image";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
    Compass,
    Palette,
    Rocket,
    ArrowUpRight,
    CheckCircle2,
    Clock,
    FileCheck
} from "lucide-react";
import { Reveal } from "@/components/reveal";
import { GlowCard } from "@/components/ui/spotlight-card";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

const processSteps = [
    {
        step: "01",
        icon: Compass,
        timeframeKey: "step1Timeframe",
        title: "step1Title",
        description: "step1Description",
        details: [
            { title: "step1Detail1Title", description: "step1Detail1Description" },
            { title: "step1Detail2Title", description: "step1Detail2Description" }
        ],
        deliverableKeys: ["step1Deliverable1", "step1Deliverable2", "step1Deliverable3"],
        imageId: "home-process-1"
    },
    {
        step: "02",
        icon: Palette,
        timeframeKey: "step2Timeframe",
        title: "step2Title",
        description: "step2Description",
        details: [
            { title: "step2Detail1Title", description: "step2Detail1Description" },
            { title: "step2Detail2Title", description: "step2Detail2Description" }
        ],
        deliverableKeys: ["step2Deliverable1", "step2Deliverable2", "step2Deliverable3"],
        imageId: "home-process-2"
    },
    {
        step: "03",
        icon: Rocket,
        timeframeKey: "step3Timeframe",
        title: "step3Title",
        description: "step3Description",
        details: [
            { title: "step3Detail1Title", description: "step3Detail1Description" },
            { title: "step3Detail2Title", description: "step3Detail2Description" }
        ],
        deliverableKeys: ["step3Deliverable1", "step3Deliverable2", "step3Deliverable3"],
        imageId: "home-process-3"
    },
];

export default function WorkingProcessSection() {
    const t = useTranslations('HomePage');
    const tProcess = useTranslations('ProcessSteps');
    const tStep = useTranslations('Step');

    return (
        <section id="process" className="w-full py-8 md:py-12 lg:py-16 bg-secondary/15 relative overflow-hidden">
            <AmbientRefractiveWash variant="section" />
            <div className="container px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-10">
                    <Reveal variant="blur-rise">
                        <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                            <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                            {t('processBadge')}
                        </p>
                    </Reveal>

                    <h2 className="my-5 max-w-3xl">
                        <span className="inline-block text-balance text-start text-[clamp(1.875rem,4vw,3rem)] font-light tracking-tight font-headline text-foreground leading-[1.22] rtl:leading-[1.34]">
                            {t('processTitle')}
                        </span>
                    </h2>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('processSubtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* Interactive Process Stepper Grid */}
                <div className="space-y-4 lg:space-y-6">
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
                                <GlowCard glowColor={index === 1 ? "orange" : "blue"} customSize className="rounded-xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
                                    {/* Content Side */}
                                    <div className={`lg:col-span-7 flex flex-col justify-between ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                                        <div>
                                            {/* Step Header */}
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-b border-border/45 pb-3">
                                                <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.16em] text-accent-ink">
                                                    <Icon className="w-3.5 h-3.5" />
                                                    <span className="tabular-nums">{tStep('step')} {item.step}</span>
                                                </div>

                                                <div className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-muted-foreground">
                                                    <Clock className="w-3 h-3 text-accent-ink" />
                                                    <span>{tProcess(item.timeframeKey as any)}</span>
                                                </div>
                                            </div>

                                            <h3 className="text-2xl sm:text-3xl font-light font-headline leading-snug tracking-tight text-foreground mb-2">
                                                {tProcess(item.title as any)}
                                            </h3>

                                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
                                                {tProcess(item.description as any)}
                                            </p>

                                            {/* Key Sub-actions (flattened architectural rows) */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-border/45 pt-4 mb-5">
                                                {item.details.map((detail) => (
                                                    <div key={detail.title}>
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                                            <h4 className="font-semibold text-xs sm:text-sm text-foreground">
                                                                {tProcess(detail.title as any)}
                                                            </h4>
                                                        </div>
                                                        <p className="text-sm text-muted-foreground leading-relaxed ps-6">
                                                            {tProcess(detail.description as any)}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Deliverable metadata (unboxed scannable row) */}
                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-2 border-t border-border/45 text-xs">
                                                <span className="font-mono text-muted-foreground flex items-center gap-1.5">
                                                    <FileCheck className="w-3.5 h-3.5 text-accent-ink" />
                                                    {t('processDeliverables')}
                                                </span>
                                                {item.deliverableKeys.map((delivKey, dIdx) => (
                                                    <span
                                                        key={delivKey}
                                                        className="inline-flex items-center gap-3 font-medium text-foreground/90"
                                                    >
                                                        {dIdx > 0 ? <span aria-hidden="true" className="text-muted-foreground/50">·</span> : null}
                                                        <span>{tProcess(delivKey as any)}</span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Trigger */}
                                        <div className="pt-4 mt-4">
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
                                        <div className="w-full aspect-[4/3] rounded-xl overflow-hidden shadow-md relative group">
                                            {image && (
                                                <Image
                                                    src={image.imageUrl}
                                                    alt={tProcess(item.title as any)}
                                                    fill
                                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                                    className="object-cover"
                                                />
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                                        </div>
                                    </div>
                                </GlowCard>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
