
"use client";

import { services } from "@/lib/services";
import FocusCardsDemo from "@/components/focus-cards-demo";
import { useLocale, useTranslations } from 'next-intl';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Reveal } from "@/components/reveal";

export default function ServicesSection() {
    const t = useTranslations('HomePage');
    const tServices = useTranslations('Services');
    const locale = useLocale();

    const allowedSlugs = [
        'web-design-company-muscat',
        'digital-marketing-agency-muscat',
        'social-media-management-muscat',
        'ecommerce-development-muscat',
        'ai-solutions-muscat',
        'seo-company-oman'
    ];

    const cards = services
        .filter(service => allowedSlugs.includes(service.slug))
        .map(service => {
            const image = PlaceHolderImages.find(p => p.id === service.imageId);
            if (!image || !image.imageUrl) {
                return null;
            }
            return {
                title: tServices(`${service.slug}.title`),
                src: image.imageUrl,
                description: tServices(`${service.slug}.shortDescription`),
                href: `/services/${locale === 'ar' ? service.arabicSlug : service.slug}`
            };
        })
        .filter((card): card is NonNullable<typeof card> => card !== null);

    return (
        <section id="services" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                            {t('servicesTitle')}
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('servicesSubtitle')}
                        </p>
                    </div>
                </Reveal>
                <div className="py-10">
                    <FocusCardsDemo cards={cards} />
                </div>
            </div>
        </section>
    );
}
