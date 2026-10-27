"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";

/**
 * Editorial breath between the metrics band and the services grid.
 *
 * The heading is real document text — selectable, indexable, and shaped by the
 * browser — so Arabic joins correctly without the glyph-rasteriser patches the
 * previous WebGL treatment required. The shader layer behind it is purely
 * decorative and loads client-side only, keeping `three` off the critical path.
 */
const StatementField = dynamic(() => import("@/components/gl/statement-field"), {
    ssr: false,
});

export default function StatementBand() {
    const t = useTranslations('HomePage');
    const heading = t('statementHeading');

    return (
        <section
            id="statement"
            aria-labelledby="statement-heading"
            className="relative w-full overflow-hidden bg-background py-6 md:py-10"
        >
            {/* Decorative hairline field. Sits above the section's own background
                (a child paints over its parent's bg) but below the heading. */}
            <div className="pointer-events-none absolute inset-0 z-0">
                <StatementField />
            </div>

            <div className="container relative z-10 px-4 md:px-6">
                <div className="flex min-h-[clamp(180px,24vh,260px)] items-center justify-center">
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
