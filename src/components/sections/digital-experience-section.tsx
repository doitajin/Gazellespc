
"use client";

import { Target, Telescope, BarChart, MapPin, Settings, CheckCircle } from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useTranslations } from 'next-intl';
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

const differentiators = [
    { icon: Target, title: "d1" },
    { icon: Telescope, title: "d2" },
    { icon: BarChart, title: "d3" },
    { icon: MapPin, title: "d4" },
    { icon: Settings, title: "d5" },
    { icon: CheckCircle, title: "d6" },
];

export default function DigitalExperienceSection() {
    const t = useTranslations('HomePage');
    const tDiff = useTranslations('Differentiators');

    return (
        <section id="digital-experience" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <Reveal variant="drift-start" className="space-y-6">
                        <div className="space-y-3">
                            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">
                                {t('experienceTitle')}
                            </h2>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                {t('experienceSubtitle')}
                            </p>
                        </div>
                        <div className="text-muted-foreground text-lg">
                            {t.rich('experienceParagraph1', {
                                p: (chunks) => <p>{chunks}</p>
                            })}
                        </div>
                    </Reveal>
                    <Reveal variant="drift-end" delay={0.1} className="space-y-6">
                        <h3 className="text-2xl font-light font-headline">{t('experienceSubheading')}</h3>
                        <p className="text-muted-foreground">{t('experienceParagraph2')}</p>
                        <p className="text-muted-foreground">{t('experienceParagraph3')}</p>
                    </Reveal>
                </div>
                <RevealStaggerGroup className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 mt-16">
                    {differentiators.map((item) => (
                        <div key={item.title}>
                            <GlowCard glowColor="green" customSize={true} className="w-full h-full">
                                <div className="flex flex-col items-center text-center p-4 h-full rounded-2xl bg-card">
                                    <item.icon className="h-8 w-8 text-accent mb-2" />
                                    <h4 className="font-semibold text-sm mt-auto">{tDiff(item.title)}</h4>
                                </div>
                            </GlowCard>
                        </div>
                    ))}
                </RevealStaggerGroup>
            </div>
        </section>
    );
}
