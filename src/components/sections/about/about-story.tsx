"use client";

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/reveal';
import ScrollFloat from '@/components/ScrollFloat';

/**
 * Chapter 01 — the story, told as an editorial spread:
 * one large pull-quote that floats up on scroll, then two columns of body copy
 * beside a single image. No cards, no gradients.
 */
export default function AboutStory() {
    const t = useTranslations('AboutPage');

    return (
        <section className="bg-background py-20 md:py-28">
            <div className="container mx-auto max-w-6xl px-4 md:px-6">
                <Reveal variant="rise" duration={0.5}>
                    <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                        <span className="font-mono text-xs text-accent">01</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {t('storyLabel')}
                        </span>
                    </div>
                </Reveal>

                <ScrollFloat
                    effect="float"
                    splitBy="words"
                    direction="up"
                    distance={10}
                    stagger={0.04}
                    animationDuration={0.8}
                    ease="power3.out"
                    scrollStart="top 92%"
                    scrollEnd="top 55%"
                    containerClassName="mt-10 max-w-4xl relative"
                    textClassName="!text-[clamp(1.5rem,3.4vw,2.6rem)] font-light leading-[1.2] tracking-tight font-headline text-foreground"
                >
                    {t('storyQuote')}
                </ScrollFloat>

                <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <Reveal variant="rise" className="lg:col-span-6">
                        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                            {t('approachDescription')}
                        </p>
                        <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                            {t('promiseDescription')}
                        </p>
                    </Reveal>

                    <Reveal variant="rise" delay={0.12} className="lg:col-span-6">
                        <figure>
                            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-secondary/40">
                                <Image
                                    src="/images/about/teamwork.jpg"
                                    alt={t('heroImageAlt')}
                                    fill
                                    priority
                                    sizes="(min-width: 1024px) 46vw, 100vw"
                                    className="object-cover"
                                />
                            </div>
                            <figcaption className="mt-3 text-xs text-muted-foreground">
                                {t('heroImageCaption')}
                            </figcaption>
                        </figure>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
