"use client";

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';

/**
 * Editorial breath between the metrics band and the services grid.
 *
 * WarpText rasterises its copy onto a canvas and refracts it in WebGL, so the
 * warped words are pixels, not document text. The real, indexable copy lives
 * in the visually-hidden <h2>; the visual layer is aria-hidden so assistive
 * tech announces the heading exactly once.
 *
 * Arabic is supported: the component's rasteriser was patched to draw RTL
 * lines as a single shaped run (see the "PATCHED (Gazelle)" notes in
 * WarpText.tsx). Unpatched, it drew glyph-by-glyph and produced disconnected,
 * unjoined Arabic letters.
 */
const WarpText = dynamic(() => import('@/components/WarpText'), { ssr: false });

export default function StatementBand() {
    const t = useTranslations('HomePage');
    const heading = t('statementHeading');

    return (
        <section
            id="statement"
            aria-labelledby="statement-heading"
            className="relative w-full overflow-hidden bg-background py-14 md:py-20"
        >
            <div className="container px-4 md:px-6">
                <h2 id="statement-heading" className="sr-only">
                    {heading}
                </h2>

                <div aria-hidden="true" className="flex items-center justify-center">
                    <WarpText
                        text={heading}
                        warpStrength={0.08}
                        warpScale={1.7}
                        speed={0.55}
                        lens="bulge"
                        pointerInfluence={0.42}
                        pointerStrength={0.38}
                        refraction={0.018}
                        chromatic={0.35}
                        idleDrift={0.2}
                        ripple
                        clickRipple
                        intro
                        fontSize="clamp(2.5rem, 8.5vw, 6.5rem)"
                        fontWeight={800}
                        fontFamily="inherit"
                        letterSpacing="-0.06em"
                        lineHeight={0.9}
                        className="text-foreground font-headline"
                        style={{ height: 'clamp(240px, 30vh, 320px)' }}
                    />
                </div>
            </div>
        </section>
    );
}
