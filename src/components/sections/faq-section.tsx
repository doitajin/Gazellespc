
"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useTranslations } from 'next-intl';
import { faqs } from "@/lib/faq";
import { useState, useEffect } from "react";

export default function FaqSection() {
    const t = useTranslations('Faq');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20 dark:bg-black">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                            {t('title')}
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('subtitle')}
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-3xl w-full mt-12">
                    <GlowCard glowColor="blue" customSize={true} className="w-full">
                        <div className="rounded-2xl bg-card/50 backdrop-blur-sm">
                            <Accordion type="single" collapsible className="w-full p-6" suppressHydrationWarning>
                                {faqs.map((faq, index) => (
                                    <AccordionItem key={faq.id} value={faq.id} className="border-border/50">
                                        <AccordionTrigger className="text-left font-headline text-lg hover:no-underline">
                                            {t(`q${index + 1}`)}
                                        </AccordionTrigger>
                                        <AccordionContent className="text-base text-muted-foreground">
                                            {t(`a${index + 1}`)}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>
                    </GlowCard>
                </div>
            </div>
        </section>
    );
}
