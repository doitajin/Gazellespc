"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { useTranslations, useLocale } from 'next-intl';
import { faqs } from "@/lib/faq";
import { Reveal } from "@/components/reveal";
import {
    Sparkles,
    HelpCircle,
    Languages,
    CreditCard,
    MessageCircle,
    ShieldCheck,
    Clock,
    PhoneCall,
    ArrowUpRight
} from "lucide-react";
import { Link } from "@/navigation";

const questionIcons = [
    Languages,
    CreditCard,
    MessageCircle,
    ShieldCheck,
    Clock
];

export default function FaqSection() {
    const t = useTranslations('Faq');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    return (
        <section id="faq" className="w-full py-16 md:py-28 lg:py-36 bg-secondary/15 relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute top-1/4 -start-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{isRtl ? "إجابات شفافة ومباشرة" : "Transparent GCC Answers"}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('title')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('subtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* FAQ Accordion Double-Bezel Deck */}
                <Reveal variant="rise" delay={0.2} className="mx-auto max-w-3xl w-full">
                    <div className="rounded-[2.25rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 shadow-lg">
                        <div className="rounded-[calc(2.25rem-6px)] bg-card/95 backdrop-blur-md p-6 sm:p-10 border border-border/40">
                            <Accordion type="single" collapsible className="w-full space-y-4" suppressHydrationWarning>
                                {faqs.map((faq, index) => {
                                    const Icon = questionIcons[index % questionIcons.length];
                                    return (
                                        <AccordionItem
                                            key={faq.id}
                                            value={faq.id}
                                            className="border border-border/50 rounded-2xl px-5 py-1 bg-secondary/20 data-[state=open]:bg-secondary/40 transition-colors"
                                        >
                                            <AccordionTrigger className="text-start font-headline text-base sm:text-lg font-light tracking-tight hover:no-underline py-4 flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                                                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                                                </div>
                                                <span className="flex-1 text-foreground">
                                                    {t(`q${index + 1}`)}
                                                </span>
                                            </AccordionTrigger>
                                            <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed ps-11 pe-2 pb-4">
                                                {t(`a${index + 1}`)}
                                            </AccordionContent>
                                        </AccordionItem>
                                    );
                                })}
                            </Accordion>

                            {/* Still have questions? Help strip */}
                            <div className="mt-8 pt-6 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground">
                                        {isRtl ? "هل لديك استفسار آخر حول مشروعك؟" : "Have a specific question about your project?"}
                                    </h4>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {isRtl ? "فريقنا في مسقط جاهز للإجابة مباشرة عبر واتساب" : "Our Muscat team is available for immediate consultation"}
                                    </p>
                                </div>

                                <a
                                    href="https://wa.me/96879223620"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium transition-all shadow-sm inline-flex items-center gap-2 active:scale-95 shrink-0"
                                >
                                    <MessageCircle className="w-4 h-4 fill-white/20" />
                                    <span>{isRtl ? "تواصل معنا عبر واتساب" : "WhatsApp Inquiry"}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
