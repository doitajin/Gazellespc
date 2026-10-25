"use client";

import { useTranslations } from 'next-intl';
import ScrollVelocity from '@/components/ScrollVelocity';

/**
 * Quiet trust marquee between hero and story — one row, muted colour,
 * speed reacts to scroll velocity (shared sitewide signature).
 */
export default function AboutMarquee() {
    const t = useTranslations('VelocityBand');

    return (
        <section
            aria-label={t('ariaLabel')}
            className="w-full border-y border-border/50 bg-background py-6 select-none overflow-hidden"
        >
            <ScrollVelocity
                texts={[t('row2')]}
                velocity={45}
                numCopies={5}
                gap={40}
                fadeEdges
                fontSize="clamp(0.95rem, 1.6vw, 1.15rem)"
                fontWeight={400}
                className="font-body uppercase tracking-[0.18em] text-muted-foreground"
            />
        </section>
    );
}
