
"use client";

import { Calendar, Plane, Award, LineChart, Bot } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Counter from "@/components/counter";
import RippleImage from "@/components/ripple-image";

const stats = [
    { value: 14, suffix: "+", label: "experience", icon: Calendar },
    { value: 20, suffix: "+", label: "countries", icon: Plane },
    { value: 600, suffix: "+", label: "portfolio", icon: Award },
    { value: 300, suffix: "+", label: "optimized", icon: LineChart },
];

export default function QualityExperienceSection() {
    const t = useTranslations('HomePage');
    const tStats = useTranslations('Stats');
    const image = PlaceHolderImages.find(p => p.id === 'home-automation');

    return (
        <section id="quality-experience" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
            <div className="container px-4 md:px-6">
                <div className="text-center">
                    <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl font-headline">
                        {t('qualityTitle')}
                    </h2>
                </div>
                <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 grid-cols-2 lg:grid-cols-4 lg:gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center justify-center space-y-2 text-center">
                            <GlowCard glowColor="purple" customSize={true} className="w-fit">
                                <div className="p-4 bg-background/60 backdrop-blur-sm rounded-full">
                                    <stat.icon className="h-8 w-8 text-accent" strokeWidth={2} />
                                </div>
                            </GlowCard>
                            <div className="text-5xl font-bold font-headline">
                                <Counter from={0} to={stat.value} suffix={stat.suffix} />
                            </div>
                            <p className="text-muted-foreground">{tStats(stat.label)}</p>
                        </div>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-light font-headline text-accent">{t('nizwaTitle')}</h3>
                        <h4 className="text-xl font-bold mt-4">{t('expertiseSubtitle')}</h4>
                        <p className="text-muted-foreground">{t('expertiseDescription')}</p>
                    </div>
                    <GlowCard glowColor="purple" customSize={true} className="w-full rounded-xl">
                        <div className="flex flex-col items-center text-center p-6 rounded-xl bg-background/60 backdrop-blur-sm">
                            <Bot className="h-12 w-12 text-accent mb-4" />
                            <h4 className="text-xl font-light font-headline">{t('automationTitle')}</h4>
                            <p className="text-muted-foreground">{t('automationDescription')}</p>
                            {image && (
                                <div className="w-full aspect-[2/1] rounded-lg mt-4 overflow-hidden">
                                    <RippleImage imageUrl={image.imageUrl} alt={t('automationTitle')} data-ai-hint={image.imageHint} />
                                </div>
                            )}
                        </div>
                    </GlowCard>
                </div>
            </div>
        </section>
    );
}
