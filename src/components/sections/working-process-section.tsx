
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import RippleImage from "@/components/ripple-image";
import { Search, Layers, Rocket } from "lucide-react";
import { Reveal } from "@/components/reveal";

const processSteps = [
    { step: "01", icon: Search, title: "step1Title", description: "step1Description", details: [{ title: "step1Detail1Title", description: "step1Detail1Description" }, { title: "step1Detail2Title", description: "step1Detail2Description" }], imageId: "home-process-1" },
    { step: "02", icon: Layers, title: "step2Title", description: "step2Description", details: [{ title: "step2Detail1Title", description: "step2Detail1Description" }, { title: "step2Detail2Title", description: "step2Detail2Description" }], imageId: "home-process-2" },
    { step: "03", icon: Rocket, title: "step3Title", description: "step3Description", details: [{ title: "step3Detail1Title", description: "step3Detail1Description" }, { title: "step3Detail2Title", description: "step3Detail2Description" }], imageId: "home-process-3" },
];

export default function WorkingProcessSection() {
    const t = useTranslations('HomePage');
    const tProcess = useTranslations('ProcessSteps');
    const tStep = useTranslations('Step');

    return (
        <section id="process" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
                    <Badge variant="outline" className="py-1 px-3 text-accent bg-accent/10 border-accent/30">
                        {t('processBadge')}
                    </Badge>
                    <h2 className="text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                        {t('processTitle')}
                    </h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        {t('processSubtitle')}
                    </p>
                </Reveal>
                <div className="relative">
                    {/* Timeline */}
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" aria-hidden="true"></div>

                    <div className="space-y-16">
                        {processSteps.map((item, index) => {
                            const image = PlaceHolderImages.find(p => p.id === item.imageId);
                            const isEven = index % 2 === 0;
                            return (
                                <Reveal
                                    key={item.step}
                                    variant={isEven ? "drift-end" : "drift-start"}
                                    duration={0.7}
                                >
                                <div className="relative group">
                                    <div className="md:grid md:grid-cols-2 md:gap-12 md:items-center">
                                        <div className={`flex items-center justify-center ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                                            <div className="w-full aspect-[3/2] rounded-lg shadow-lg overflow-hidden">
                                                {image && (
                                                    <RippleImage
                                                        imageUrl={image.imageUrl}
                                                        alt={tProcess(item.title as any)}
                                                        data-ai-hint={image.imageHint}
                                                    />
                                                )}
                                            </div>
                                        </div>
                                        <div className={`space-y-4 mt-8 md:mt-0 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                                            <div>
                                                <GlowCard glowColor="red" customSize={true} className="w-full">
                                                    <div className="rounded-2xl bg-card">
                                                        <CardContent className="p-6 space-y-4">
                                                            <div className="flex items-center gap-3">
                                                                <div className="p-2.5 rounded-full bg-accent/10">
                                                                    <item.icon className="h-5 w-5 text-accent" strokeWidth={2} />
                                                                </div>
                                                                <Badge variant="secondary">{tStep('step')} {item.step}</Badge>
                                                            </div>
                                                            <h3 className="text-2xl font-light font-headline">{tProcess(item.title as any)}</h3>
                                                            <p className="text-muted-foreground">{tProcess(item.description as any)}</p>
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                                                                {item.details.map(detail => (
                                                                    <div key={detail.title}>
                                                                        <h4 className="font-semibold">{tProcess(detail.title as any)}</h4>
                                                                        <p className="text-sm text-muted-foreground">{tProcess(detail.description as any)}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                            <Button asChild className="mt-4" variant="shine">
                                                                <Link href="/contact">{t('getStartedNow')}</Link>
                                                            </Button>
                                                        </CardContent>
                                                    </div>
                                                </GlowCard>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-background border-2 border-accent absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10">
                                        <div className="w-3 h-3 bg-accent rounded-full"></div>
                                    </div>
                                </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
