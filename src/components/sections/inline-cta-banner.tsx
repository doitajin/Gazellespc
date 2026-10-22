"use client";

import { Link } from "@/navigation";
import { useTranslations, useLocale } from 'next-intl';
import { Reveal } from "@/components/reveal";
import {
    Sparkles,
    ShieldCheck,
    Clock,
    MapPin,
    MessageCircle,
    ArrowUpRight,
    PhoneCall
} from "lucide-react";

export default function InlineCtaBanner() {
    const t = useTranslations('HomePage');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    return (
        <section className="w-full py-16 md:py-24 bg-background relative overflow-hidden">
            <div className="container px-4 md:px-6">
                <Reveal variant="rise">
                    <div className="rounded-[2.5rem] p-1.5 bg-gradient-to-r from-accent/30 via-border/60 to-primary/30 shadow-xl">
                        <div className="rounded-[calc(2.5rem-6px)] bg-card/95 backdrop-blur-md p-8 sm:p-12 border border-border/40 flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
                            {/* Ambient internal light */}
                            <div className="absolute top-0 end-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

                            <div className="max-w-2xl text-center lg:text-start relative">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/20">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>{isRtl ? "استشارة مجانية • بدون أي التزام" : "Free Strategic Consultation • Zero Obligation"}</span>
                                </div>

                                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light font-headline tracking-tight text-foreground leading-[1.2]">
                                    {t('ctaTitle')}
                                </h3>

                                <p className="mt-3 text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                                    {t('ctaSubtitle')}
                                </p>

                                {/* Micro assurances with SVG icons */}
                                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-muted-foreground font-medium pt-4 border-t border-border/40">
                                    <div className="flex items-center gap-1.5">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={2} />
                                        <span>{isRtl ? "سرية بيانات تامة" : "100% Confidential"}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4 text-accent shrink-0" strokeWidth={2} />
                                        <span>{isRtl ? "رد وتخطيط خلال 24 ساعة" : "Proposal in 24 Hours"}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4 text-accent shrink-0" strokeWidth={2} />
                                        <span>{isRtl ? "فريق محلي في مسقط" : "Muscat Team Support"}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Dual Action Buttons */}
                            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto relative">
                                <Link
                                    href="/contact"
                                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center justify-center gap-2 group"
                                >
                                    <PhoneCall className="w-4 h-4" />
                                    <span>{t('ctaButton')}</span>
                                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ms-1">
                                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                    </div>
                                </Link>

                                <a
                                    href="https://wa.me/96879223620"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm transition-all shadow-md inline-flex items-center justify-center gap-2 active:scale-95"
                                >
                                    <MessageCircle className="w-4 h-4 fill-white/20" />
                                    <span>{isRtl ? "محادثة واتساب فورية" : "Instant WhatsApp"}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
