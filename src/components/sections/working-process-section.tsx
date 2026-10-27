"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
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
import ScrollFloat from "@/components/ScrollFloat";
import { GlowCard } from "@/components/ui/spotlight-card";

/**
 * One decorative WebGL spine for the whole section — previously each of the
 * three image slots mounted its own renderer. Loaded client-side only so
 * `three` stays off the critical path.
 */
const ProcessField = dynamic(() => import("@/components/gl/process-field"), {
    ssr: false,
});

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
            {/* Decorative vertical hairline spine — reads through the translucent
                cards and carries the empty header column. */}
            <div className="pointer-events-none absolute inset-0 z-0">
                <ProcessField />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col items-start max-w-3xl mb-8 sm:mb-10">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{t('processBadge')}</span>
                        </div>
                    </Reveal>

                    {/* Scroll-driven heading: words float up as the section
                        enters the viewport (GSAP ScrollTrigger, scrubbed) */}
                    <ScrollFloat
                        effect="float"
                        splitBy="words"
                        direction="up"
                        order="start"
                        distance={12}
                        stagger={0.05}
                        animationDuration={0.9}
                        ease="power3.out"
                        scrollStart="top 90%"
                        scrollEnd="top 45%"
                        containerClassName="max-w-3xl relative"
                        textClassName="!text-[clamp(1.875rem,4vw,3rem)] font-light tracking-tight font-headline text-foreground leading-[1.15]"
                    >
                        {t('processTitle')}
                    </ScrollFloat>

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
                                            <div className="flex items-center justify-between gap-4 mb-4">
                                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                                                    <Icon className="w-3.5 h-3.5" />
                                                    <span>{tStep('step')} {item.step}</span>
                                                </div>

                                                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground bg-secondary/60 px-2.5 py-0.5 rounded-full">
                                                    <Clock className="w-3 h-3 text-accent" />
                                                    <span>{tProcess(item.timeframeKey as any)}</span>
                                                </div>
                                            </div>

                                            <h3 className="text-2xl sm:text-3xl font-light font-headline tracking-tight text-foreground mb-2">
                                                {tProcess(item.title as any)}
                                            </h3>

                                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4">
                                                {tProcess(item.description as any)}
                                            </p>

                                            {/* Key Sub-actions */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                                                {item.details.map((detail) => (
                                                    <div key={detail.title} className="rounded-lg bg-secondary/30 p-4">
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

                                            {/* Deliverable Tags */}
                                            <div className="flex flex-wrap items-center gap-2 pt-1">
                                                <span className="text-[11px] font-mono text-muted-foreground me-1 flex items-center gap-1">
                                                    <FileCheck className="w-3 h-3 text-accent" />
                                                    {t('processDeliverables')}
                                                </span>
                                                {item.deliverableKeys.map((delivKey) => (
                                                    <span
                                                        key={delivKey}
                                                        className="px-2.5 py-0.5 rounded-full bg-card text-foreground text-[10px] sm:text-[11px] font-medium shadow-xs"
                                                    >
                                                        {tProcess(delivKey as any)}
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
