"use client";

import RequestQuoteWizard from "./request-quote-wizard";
import { useTranslations } from "next-intl";
import { GlowCard } from "./ui/spotlight-card";
import { Reveal } from "./reveal";

export default function CtaFormSection() {
    const t = useTranslations('CtaForm');

    return (
        <section id="contact-us" className="w-full pt-12 md:pt-16 lg:pt-16 pb-6 md:pb-10 lg:pb-16 bg-gradient-to-b from-background via-background to-secondary/30 dark:from-background dark:via-background dark:to-black/50">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-4">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-5xl lg:text-6xl font-headline text-foreground">
                            {t('title')}
                        </h2>
                        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                            {t('subtitle')}
                        </p>
                    </div>
                </Reveal>

                <Reveal variant="rise" delay={0.15} className="mx-auto w-full max-w-3xl">
                    <GlowCard glowColor="blue" customSize={true} className="w-full">
                        <div className="rounded-2xl bg-card/90 backdrop-blur-sm">
                            <RequestQuoteWizard />
                        </div>
                    </GlowCard>
                </Reveal>
            </div>
        </section>
    )
}