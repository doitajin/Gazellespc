"use client";

import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { Reveal } from "@/components/reveal";
import {
    ShieldCheck,
    Clock,
    MapPin,
    MessageCircle,
    ArrowUpRight,
    PhoneCall
} from "lucide-react";
import { GlowCard } from "@/components/ui/spotlight-card";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

export default function InlineCtaBanner() {
    const t = useTranslations('HomePage');

    return (
        <section className="w-full py-8 md:py-12 bg-background relative overflow-hidden">
            <div className="container px-4 md:px-6">
                <Reveal variant="rise">
                    <GlowCard glowColor="blue" customSize className="rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
                        {/* Interactive ambient refractive light bend */}
                        <AmbientRefractiveWash variant="banner" interactivePointer seamTopFade={false} />

                            <div className="max-w-2xl text-center lg:text-start relative z-10">
                                <p className="mb-3 inline-flex items-center justify-center lg:justify-start gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                                    <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                                    <span>{t('ctaBannerBadge')}</span>
                                </p>

                                <h3 className="text-balance text-2xl sm:text-3xl lg:text-4xl font-light font-headline tracking-tight text-foreground leading-[1.28] rtl:leading-[1.36]">
                                    {t('ctaTitle')}
                                </h3>

                                <p className="mt-3 text-sm sm:text-base text-muted-foreground font-light leading-relaxed">
                                    {t('ctaSubtitle')}
                                </p>

                                {/* Micro assurances with SVG icons */}
                                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-xs text-muted-foreground font-medium pt-2">
                                    <div className="flex items-center gap-1.5">
                                        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" strokeWidth={2} />
                                        <span>{t('ctaBannerConfidential')}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Clock className="w-4 h-4 text-accent-ink shrink-0" strokeWidth={2} aria-hidden="true" />
                                        <span>{t('ctaBannerProposal')}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4 text-accent-ink shrink-0" strokeWidth={2} aria-hidden="true" />
                                        <span>{t('ctaBannerLocalTeam')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Dual Action Buttons */}
                            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto relative z-10">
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
                                    <span>{t('ctaBannerWhatsapp')}</span>
                                </a>
                            </div>
                    </GlowCard>
                </Reveal>
            </div>
        </section>
    );
}
