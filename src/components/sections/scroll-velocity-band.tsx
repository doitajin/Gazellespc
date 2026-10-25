"use client";

import { useTranslations } from 'next-intl';
import ScrollVelocity from '@/components/ScrollVelocity';

/**
 * Signature scroll moment: a keyword marquee whose speed and skew react to
 * the reader's scroll velocity — the "speedometer" pattern from 2026 guided
 * scrolling. Pure framer-motion springs, no layout thrash, paused for
 * reduced-motion users inside the component.
 */
export default function ScrollVelocityBand() {
    const t = useTranslations('VelocityBand');

    return (
        <section
            aria-label={t('ariaLabel')}
            className="w-full py-10 md:py-14 bg-background overflow-hidden select-none"
        >
            <ScrollVelocity
                texts={[t('row1'), t('row2')]}
                velocity={70}
                numCopies={4}
                skewWithVelocity={2.5}
                outlineAlternate
                fadeEdges
                gap={48}
                fontSize="clamp(1.5rem, 4vw, 3rem)"
                fontWeight={600}
                className="font-headline tracking-tight"
            />
        </section>
    );
}
