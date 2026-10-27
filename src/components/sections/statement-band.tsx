"use client";

import { useTranslations } from "next-intl";

/**
 * Editorial breath between the metrics band and the services grid.
 *
 * The heading is real document text — selectable, indexable, and shaped by the
 * browser — so Arabic joins correctly without the glyph-rasteriser patches the
 * previous WebGL treatment required. There is no decorative layer behind it:
 * the band is type and space, nothing else.
 */
export default function StatementBand() {
    const t = useTranslations('HomePage');
    const heading = t('statementHeading');

    return (
        <section
            id="statement"
            aria-labelledby="statement-heading"
            className="relative w-full overflow-hidden bg-background py-6 md:py-10"
        >
            <div className="container relative z-10 px-4 md:px-6">
                <div className="flex min-h-[clamp(240px,30vh,320px)] items-center justify-center">
                    <h2
                        id="statement-heading"
                        className="text-balance text-center font-headline font-extrabold leading-[0.9] tracking-[-0.06em] text-foreground"
                        style={{ fontSize: 'clamp(2.5rem, 8.5vw, 6.5rem)' }}
                    >
                        {heading}
                    </h2>
                </div>
            </div>
        </section>
    );
}
