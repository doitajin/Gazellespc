'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { LuArrowRight } from 'react-icons/lu';
import ServiceSubNav, { type SubNavItem } from '@/components/service/service-subnav';
import ServiceSection from '@/components/service/service-section';
import ServiceFaq from '@/components/service/service-faq';
import { Reveal } from '@/components/reveal';
import { Button } from '@/components/ui/button';
import { useQuoteModal } from '@/hooks/use-quote-modal';
import type { IndustryContent } from '@/lib/industry-content';
import IndustryHero from './industry-hero';
import IndustryGlance from './industry-glance';
import IndustryIcon from './industry-icon';
import RelatedIndustries from './related-industries';

type IndustryDetailProps = {
  content: IndustryContent;
  breadcrumb?: ReactNode;
};

/**
 * Single template for every industry page. Sections render only when the
 * message bundle actually contains them — oil & gas has no `hero` or
 * `coreFeatures` but carries five extra requirement groups, while retail has
 * no `techSolutions`. One layout absorbs all fourteen bundles without empty
 * placeholders.
 */
export default function IndustryDetail({ content, breadcrumb }: IndustryDetailProps) {
  const t = useTranslations('IndustryTemplate');
  const { onOpen } = useQuoteModal();

  const navItems: SubNavItem[] = [{ id: 'overview', label: t('nav.overview') }];
  if (content.narrative.length > 0) navItems.push({ id: 'challenge', label: t('nav.challenge') });
  if (content.benefits.items.length > 0) navItems.push({ id: 'benefits', label: t('nav.benefits') });
  if (content.highlights.length > 0) navItems.push({ id: 'sector', label: t('nav.sector') });
  if (content.features) navItems.push({ id: 'capabilities', label: t('nav.capabilities') });
  if (content.tech) navItems.push({ id: 'technology', label: t('nav.technology') });
  if (content.whyUs) navItems.push({ id: 'why-us', label: t('nav.whyUs') });
  if (content.extraGroups.length > 0) navItems.push({ id: 'details', label: t('nav.details') });
  if (content.story) navItems.push({ id: 'story', label: t('nav.story') });
  if (content.faq) navItems.push({ id: 'faq', label: t('nav.faq') });
  navItems.push({ id: 'related', label: t('nav.related') });

  const [firstHighlight, ...otherHighlights] = content.highlights;

  return (
    <>
      <ServiceSubNav items={navItems} />
      <IndustryHero content={content} breadcrumb={breadcrumb} />

      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <IndustryGlance content={content} />

        <div className="space-y-20 pb-20 pt-14 md:space-y-28 md:pb-28 md:pt-20">
          {/* Problem → opportunity, in the glossary rhythm used across the site. */}
          {content.narrative.length > 0 ? (
            <section id="challenge" className="scroll-mt-36 md:scroll-mt-40">
              <div className="divide-y divide-border/60 border-y border-border/60">
                {content.narrative.map((entry, index) => (
                  <Reveal key={entry.title} variant="rise" duration={0.5}>
                    <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-10 md:py-11">
                      <div className="md:col-span-4">
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
                          {index === 0 ? t('theChallenge') : t('theOpportunity')}
                        </p>
                        <h2 className="mt-3 font-headline text-[clamp(1.35rem,2.4vw,1.9rem)] font-light leading-[1.2] tracking-tight text-foreground">
                          {entry.title}
                        </h2>
                      </div>
                      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:col-span-8 md:text-lg">
                        {entry.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          ) : null}

          {/* Sector benefits — numbered editorial grid, not six more cards. */}
          {content.benefits.items.length > 0 ? (
            <ServiceSection
              id="benefits"
              eyebrow={t('benefits')}
              title={content.benefits.title ?? t('benefitsFallbackTitle')}
              subtitle={content.benefits.subtitle}
            >
              <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
                {content.benefits.items.map((item, index) => (
                  <Reveal
                    key={item.title}
                    variant="rise"
                    duration={0.45}
                    delay={Math.min(index, 5) * 0.05}
                  >
                    <div className="border-t border-border/60 pt-5">
                      <span className="font-headline text-xs tabular-nums text-accent-ink">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <h3 className="mt-2 font-headline text-lg font-normal leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </ServiceSection>
          ) : null}

          {/* The sector-specific centrepiece: one image spread + any extra paragraphs. */}
          {firstHighlight ? (
            <section id="sector" className="scroll-mt-36 md:scroll-mt-40">
              <Reveal variant="rise" duration={0.5}>
                <div className="grid items-start gap-8 md:grid-cols-12 md:gap-12">
                  <div className="md:col-span-7">
                    <p className="mb-3 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
                      <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                      {t('sectorDetail')}
                    </p>
                    <h2 className="font-headline text-[clamp(1.6rem,3.2vw,2.6rem)] font-light leading-[1.14] tracking-tight text-foreground">
                      {firstHighlight.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                      {firstHighlight.body}
                    </p>
                  </div>

                  {content.image ? (
                    <div className="md:col-span-5">
                      <Image
                        src={content.image}
                        alt={firstHighlight.title}
                        width={616}
                        height={462}
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="w-full rounded-xl border border-border/60 object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              </Reveal>

              {otherHighlights.length > 0 ? (
                <div className="mt-12 divide-y divide-border/60 border-t border-border/60">
                  {otherHighlights.map((entry) => (
                    <Reveal key={entry.title} variant="rise" duration={0.45}>
                      <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-10">
                        <h3 className="font-headline text-[clamp(1.2rem,2vw,1.55rem)] font-light leading-[1.2] tracking-tight text-foreground md:col-span-4">
                          {entry.title}
                        </h3>
                        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:col-span-8">
                          {entry.body}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </section>
          ) : null}

          {/* Core components — denser three-column grid, hairline topped. */}
          {content.features ? (
            <ServiceSection
              id="capabilities"
              eyebrow={t('capabilities')}
              title={content.features.title ?? t('capabilities')}
              subtitle={content.features.subtitle}
            >
              <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {content.features.items.map((item, index) => (
                  <Reveal
                    key={item.title}
                    variant="rise"
                    duration={0.45}
                    delay={Math.min(index, 5) * 0.05}
                  >
                    <div className="border-t border-border/60 pt-5">
                      <h3 className="font-headline text-base font-normal leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </ServiceSection>
          ) : null}

          {/* Technology — tinted panel so it reads as a different register. */}
          {content.tech ? (
            <ServiceSection
              id="technology"
              eyebrow={t('technology')}
              title={content.tech.title ?? t('technology')}
              subtitle={content.tech.subtitle}
            >
              <Reveal variant="rise" duration={0.5}>
                <div className="rounded-2xl border border-border/60 bg-secondary/20 p-6 md:p-9">
                  <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                    {content.tech.items.map((item, index) => (
                      <div key={item.title}>
                        <span className="font-headline text-xs tabular-nums text-accent-ink">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="mt-2 font-headline text-base font-normal leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </ServiceSection>
          ) : null}

          {/* Why us — icon tiles, two columns. */}
          {content.whyUs ? (
            <ServiceSection
              id="why-us"
              eyebrow={t('whyUs')}
              title={content.whyUs.title ?? t('whyUs')}
              subtitle={content.whyUs.subtitle}
            >
              <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
                {content.whyUs.items.map((item, index) => (
                  <Reveal
                    key={item.title}
                    variant="rise"
                    duration={0.45}
                    delay={Math.min(index, 5) * 0.05}
                  >
                    <div className="flex gap-4">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent-ink">
                        <IndustryIcon name={item.icon} className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-headline text-base font-normal leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </ServiceSection>
          ) : null}

          {/* Extra requirement groups (oil & gas carries five). */}
          {content.extraGroups.length > 0 ? (
            <div id="details" className="scroll-mt-36 space-y-16 md:scroll-mt-40 md:space-y-20">
              {content.extraGroups.map((group, groupIndex) => (
                <ServiceSection
                  key={group.id}
                  id={group.id}
                  eyebrow={groupIndex === 0 ? t('details') : undefined}
                  title={group.title}
                  subtitle={group.subtitle}
                >
                  <div className="grid gap-x-12 gap-y-8 md:grid-cols-2">
                    {group.items.map((item) => (
                      <div key={item.title} className="border-t border-border/60 pt-5">
                        <h3 className="font-headline text-base font-normal leading-snug text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </ServiceSection>
              ))}
            </div>
          ) : null}

          {/* Story — pull-quote treatment. */}
          {content.story ? (
            <section id="story" className="scroll-mt-36 md:scroll-mt-40">
              <Reveal variant="rise" duration={0.5}>
                <div className="border-s-2 border-accent/60 ps-6 md:ps-8">
                  <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
                    {t('story')}
                  </p>
                  <h2 className="mt-3 max-w-3xl font-headline text-[clamp(1.5rem,3vw,2.4rem)] font-light leading-[1.18] tracking-tight text-foreground">
                    {content.story.title}
                  </h2>
                  <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
                    {content.story.paragraph}
                  </p>
                </div>
              </Reveal>
            </section>
          ) : null}

          {/* Mid-page conversion band. The global quote form closes every page,
              so this is deliberately inline rather than a closing CTA. */}
          {content.cta ? (
            <Reveal variant="rise" duration={0.5}>
              <div className="flex flex-col gap-6 rounded-xl border border-border/60 bg-secondary/20 p-8 md:flex-row md:items-center md:justify-between md:p-10">
                <div className="max-w-xl">
                  <h2 className="font-headline text-xl font-light leading-snug tracking-tight text-foreground md:text-2xl">
                    {content.cta.title}
                  </h2>
                  {content.cta.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {content.cta.description}
                    </p>
                  ) : null}
                </div>
                <Button
                  size="lg"
                  onClick={onOpen}
                  className="group h-12 shrink-0 px-6 text-sm font-medium"
                >
                  {content.cta.button || t('cta.primary')}
                  <LuArrowRight
                    aria-hidden="true"
                    className="ms-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                  />
                </Button>
              </div>
            </Reveal>
          ) : null}

          {/* FAQ — the page component emits the matching FAQPage JSON-LD. */}
          {content.faq ? (
            <ServiceSection
              id="faq"
              eyebrow={t('faq')}
              title={content.faq.title ?? t('faqFallbackTitle')}
              subtitle={content.faq.subtitle}
            >
              <ServiceFaq items={content.faq.items} />
            </ServiceSection>
          ) : null}

          {/* Related sectors — internal linking across the industry cluster. */}
          <ServiceSection
            id="related"
            eyebrow={t('related.eyebrow')}
            title={t('related.title')}
            subtitle={t('related.subtitle')}
          >
            <RelatedIndustries slug={content.slug} />
          </ServiceSection>
        </div>
      </div>
    </>
  );
}
