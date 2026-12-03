"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/navigation';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BlurText from '@/components/ui/BlurText';
import { Reveal } from '@/components/reveal';

type Stat = {
    value: number | string;
    suffix?: string;
    label: string;
};

type AboutHeroProps = {
    stats: Stat[];
    /** Rendered inside the hero so the breadcrumb belongs to the composition. */
    breadcrumb?: React.ReactNode;
};

/**
 * Editorial hero: type does the work, no cards, one hairline rule.
 * The h1 animates word-by-word with the same thesis motion used sitewide.
 */
export default function AboutHero({ stats, breadcrumb }: AboutHeroProps) {
    const t = useTranslations('AboutPage');

    return (
        <section className="relative bg-background pt-12 pb-10 md:pt-24 md:pb-12">
            {/* Whisper-quiet brand wash — no shader, no layout cost.
                Starts at zero alpha so the section boundary never shows a seam. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,hsl(var(--accent)/0)_0%,hsl(var(--accent)/0.1)_18%,transparent_70%)]"
            />

            <div className="container relative mx-auto px-4 md:px-6">
                {breadcrumb ? <div className="py-12">{breadcrumb}</div> : null}

                <Reveal variant="rise" duration={0.5}>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent-ink">
                        {t('eyebrow')}
                    </p>
                </Reveal>

                <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
                    <div className="lg:col-span-7">
                        <BlurText
                            as="h1"
                            text={t('title')}
                            delay={70}
                            animateBy="words"
                            direction="top"
                            className="!justify-start text-4xl font-light leading-[1.18] md:leading-[1.14] rtl:leading-[1.32] md:rtl:leading-[1.28] tracking-tight text-foreground sm:text-5xl lg:text-6xl font-headline"
                        />
                    </div>

                    <div className="lg:col-span-5 lg:pt-3">
                        <Reveal variant="rise" delay={0.18}>
                            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                                {t('subtitle')}
                            </p>
                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <Button asChild size="lg" variant="shine" className="rounded-full px-6">
                                    <Link href="/contact">
                                        {t('heroCta')}
                                        <ArrowRight className="ms-2 h-4 w-4 rtl:rotate-180" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    size="lg"
                                    variant="ghost"
                                    className="rounded-full px-5 text-foreground hover:bg-secondary/60"
                                >
                                    <Link href="/portfolio">
                                        {t('heroCtaSecondary')}
                                        <ArrowUpRight className="ms-2 h-4 w-4" />
                                    </Link>
                                </Button>
                            </div>
                        </Reveal>
                    </div>
                </div>

                {/* Credibility row — numerals, not cards */}
                <Reveal variant="rise" delay={0.28}>
                    <dl className="mt-8 grid grid-cols-2 gap-y-8 border-t border-border/60 pt-8 md:mt-8 md:grid-cols-4 md:gap-0">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className={
                                    index === 0
                                        ? 'md:pe-8'
                                        : 'md:border-s md:border-border/60 md:px-8'
                                }
                            >
                                <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                                    {stat.label}
                                </dt>
                                <dd className="mt-2 font-headline text-3xl font-light tracking-tight text-foreground md:text-4xl">
                                    {/* Numerals stay LTR even in RTL layouts */}
                                    <span dir="ltr" className="inline-block">
                                        {stat.value}
                                        {stat.suffix ? (
                                            <span className="text-accent-ink">{stat.suffix}</span>
                                        ) : null}
                                    </span>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
            </div>
        </section>
    );
}
