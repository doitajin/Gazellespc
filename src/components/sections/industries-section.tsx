
"use client";

import { Link } from "@/navigation";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useLocale, useTranslations } from 'next-intl';
import { industries } from "@/lib/industries";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

const industryTranslationMap: Record<string, string> = {
    "financial-services": "banking-and-finance",
    "healthcare-sector": "healthcare-and-pharmaceuticals",
    "energy-and-mining": "energy-and-mining",
};

export default function IndustriesSection() {
    const t = useTranslations('HomePage');
    const tIndustries = useTranslations('Industries');
    const locale = useLocale();

    return (
        <section id="industries" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-3">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl font-headline">
                            {t('industriesTitle')}
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('industriesSubtitle')}
                        </p>
                    </div>
                </Reveal>
                <RevealStaggerGroup className="mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 py-12">
                    {industries.map((industry) => {
                        const translationKey = industryTranslationMap[industry.slug] || industry.slug;
                        return (
                            <Link href={`/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`} key={industry.slug}>
                                <GlowCard glowColor="orange" customSize={true} className="w-full h-full">
                                    <div className="flex flex-col items-center text-center p-4 h-full rounded-2xl bg-card">
                                        <industry.icon className="h-10 w-10 text-accent mb-3" strokeWidth={1.5} />
                                        <h3 className="font-semibold text-sm mt-auto">{tIndustries(`${translationKey}.title`)}</h3>
                                    </div>
                                </GlowCard>
                            </Link>
                        );
                    })}
                </RevealStaggerGroup>
            </div>
        </section>
    );
}
