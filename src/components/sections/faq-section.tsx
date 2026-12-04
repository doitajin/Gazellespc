"use client";

import { useTranslations } from "next-intl";

import { faqs } from "@/lib/faq";
import FaqBlock from "@/components/sections/faq-block";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

/**
 * Homepage FAQ. Uses the same `FaqBlock` as the service, industry, industries
 * index and contact pages — the block owns the design, this file only maps the
 * `Faq` message bundle onto it. The `faqs` array supplies the number of
 * questions (and their stable ids); the copy itself lives in the messages.
 */
export default function FaqSection() {
    const t = useTranslations('Faq');

    const items = faqs.map((_, index) => ({
        question: t(`q${index + 1}`),
        answer: t(`a${index + 1}`),
    }));

    return (
        <section className="relative overflow-hidden bg-background w-full py-8 md:py-12 lg:py-16">
            <AmbientRefractiveWash variant="section" />
            <div className="container relative z-10 px-4 md:px-6">
                <FaqBlock
                    id="faq"
                    eyebrow={t('eyebrow')}
                    title={t('title')}
                    subtitle={t('subtitle')}
                    items={items}
                />
            </div>
        </section>
    );
}
