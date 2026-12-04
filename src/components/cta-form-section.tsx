"use client";

import RequestQuoteWizard from "./request-quote-wizard";
import { useTranslations } from "next-intl";
import { Reveal } from "./reveal";
import AmbientRefractiveWash from "./canvas/ambient-refractive-wash";

export default function CtaFormSection() {
    const t = useTranslations('CtaForm');

    return (
        <section id="contact-us" className="relative overflow-hidden w-full pt-12 md:pt-16 lg:pt-16 pb-6 md:pb-10 lg:pb-16 bg-gradient-to-b from-background via-background to-secondary/30 dark:from-background dark:via-background dark:to-black/50">
            <AmbientRefractiveWash variant="cta" interactivePointer />

            <div className="container relative z-10 px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-4">
                        <h2 className="text-balance text-3xl font-light tracking-tighter sm:text-5xl lg:text-6xl font-headline text-foreground">
                            {t('title')}
                        </h2>
                        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                            {t('subtitle')}
                        </p>
                    </div>
                </Reveal>

                <Reveal variant="rise" delay={0.15} className="mx-auto w-full max-w-3xl">
                    <div className="w-full rounded-2xl border border-border/60 dark:border-white/[0.09] bg-card/95 shadow-[0_1.25rem_3rem_-1.25rem_rgba(4,12,28,0.12)] dark:shadow-[0_1.5rem_3rem_-1.25rem_rgba(0,0,0,0.8)]">
                        <RequestQuoteWizard />
                    </div>
                </Reveal>
            </div>
        </section>
    )
}