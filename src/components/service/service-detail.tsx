'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/reveal';
import ServiceHero from './service-hero';
import ServiceGlance from './service-glance';
import ServiceSubNav, { type SubNavItem } from './service-subnav';
import ServiceSection from './service-section';
import CapabilityGroups from './capability-groups';
import MetricBand from './metric-band';
import ServiceProcess from './service-process';
import ServiceFaq from './service-faq';
import RelatedServices from './related-services';
import type { ServiceContent, ServiceFacts } from '@/lib/service-content';

type ServiceDetailProps = {
  content: ServiceContent;
  facts: ServiceFacts;
  breadcrumb?: ReactNode;
};

/** Industry strings are written as "Construction & Real Estate — project showcases…". */
const DASH = /\s+[—–]\s+/;

function splitIndustry(value: string): { name: string; detail: string | null } {
  const parts = value.split(DASH);
  if (parts.length < 2) return { name: value, detail: null };
  const [name, ...rest] = parts;
  return { name, detail: rest.join(' — ') };
}

/**
 * Single template for every service page. Sections render only when the
 * message bundle actually has content for them, so the five thin services and
 * the twelve rich ones share one layout without empty placeholders.
 */
export default function ServiceDetail({ content, facts, breadcrumb }: ServiceDetailProps) {
  const t = useTranslations('ServiceTemplate');

  const navItems: SubNavItem[] = [{ id: 'overview', label: t('nav.overview') }];
  if (content.capabilityGroups.length > 0) {
    navItems.push({ id: 'capabilities', label: t('nav.capabilities') });
  }
  if (content.metricGroups.length > 0) {
    navItems.push({ id: 'results', label: t('nav.results') });
  }
  if (content.differentiators) navItems.push({ id: 'why-us', label: t('nav.whyUs') });
  if (content.industries) navItems.push({ id: 'industries', label: t('nav.industries') });
  if (content.process) navItems.push({ id: 'process', label: t('nav.process') });
  if (content.story) navItems.push({ id: 'story', label: t('nav.story') });
  if (content.faq) navItems.push({ id: 'faq', label: t('nav.faq') });
  navItems.push({ id: 'related', label: t('nav.related') });

  const narrative = [
    content.problem
      ? {
          eyebrow: t('theChallenge'),
          title: content.problem.title,
          body: content.problem.description,
        }
      : null,
    content.approach
      ? {
          eyebrow: t('ourApproach'),
          title: content.approach.title,
          body: content.approach.body,
        }
      : null,
  ].filter((entry): entry is { eyebrow: string; title: string; body: string } => entry !== null);

  return (
    <>
      <ServiceSubNav items={navItems} />
      <ServiceHero content={content} breadcrumb={breadcrumb} />

      <div className="container mx-auto max-w-6xl px-4 md:px-6">
        <ServiceGlance facts={facts} />

        <div className="space-y-20 pb-20 pt-14 md:space-y-28 md:pb-28 md:pt-20">
          {/* Problem → approach, in the glossary rhythm used on the About page. */}
          {narrative.length > 0 ? (
            <div className="divide-y divide-border/60 border-y border-border/60">
              {narrative.map((entry) => (
                <Reveal key={entry.eyebrow} variant="rise" duration={0.5}>
                  <div className="grid gap-4 py-9 md:grid-cols-12 md:gap-10 md:py-11">
                    <div className="md:col-span-4">
                      {/* When the bundle has no `solution` block the title falls
                          back to the same string as the eyebrow — don't say it twice. */}
                      {entry.eyebrow !== entry.title ? (
                        <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
                          {entry.eyebrow}
                        </p>
                      ) : null}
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
          ) : null}

          {content.capabilityGroups.length > 0 ? (
            <ServiceSection
              id="capabilities"
              eyebrow={t('capabilities')}
              title={content.capabilityGroups[0].title || t('capabilities')}
              subtitle={content.capabilityGroups[0].subtitle}
            >
              <CapabilityGroups groups={content.capabilityGroups} />
            </ServiceSection>
          ) : null}

          {content.metricGroups.length > 0 ? (
            <ServiceSection
              id="results"
              eyebrow={t('results')}
              title={content.metricGroups[0].title || t('results')}
            >
              <MetricBand groups={content.metricGroups} />
            </ServiceSection>
          ) : null}

          {content.differentiators ? (
            <ServiceSection
              id="why-us"
              eyebrow={t('whyUs')}
              title={content.differentiators.title}
              subtitle={content.differentiators.subtitle}
            >
              <ul className="grid gap-x-12 gap-y-7 md:grid-cols-2">
                {content.differentiators.items.map((item, index) => (
                  <li key={item.title} className="border-t border-border/60 pt-5">
                    <Reveal variant="rise" duration={0.4} delay={Math.min(index * 0.03, 0.18)}>
                      <h3 className="font-headline text-base font-normal leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </ServiceSection>
          ) : null}

          {content.industries ? (
            <ServiceSection
              id="industries"
              eyebrow={t('industries')}
              title={content.industries.title}
              subtitle={content.industries.subtitle}
            >
              <ul className="grid gap-x-12 md:grid-cols-2">
                {content.industries.items.map((item) => {
                  const { name, detail } = splitIndustry(item);
                  return (
                    <li key={item} className="border-t border-border/60 py-5">
                      <h3 className="font-headline text-base font-normal leading-snug text-foreground">
                        {name}
                      </h3>
                      {detail ? (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {detail}
                        </p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </ServiceSection>
          ) : null}

          {content.process ? (
            <ServiceSection
              id="process"
              eyebrow={t('process')}
              title={content.process.title}
              subtitle={content.process.subtitle}
            >
              <ServiceProcess steps={content.process.steps} />
            </ServiceSection>
          ) : null}

          {content.story ? (
            <ServiceSection id="story" eyebrow={t('story')} title={content.story.title}>
              <figure className="border-s-2 border-accent/40 ps-6 md:ps-8">
                <blockquote className="max-w-3xl font-headline text-[clamp(1.1rem,2.1vw,1.55rem)] font-light leading-[1.55] text-foreground">
                  {content.story.paragraph}
                </blockquote>
              </figure>
            </ServiceSection>
          ) : null}

          {content.faq ? (
            <ServiceSection
              id="faq"
              eyebrow={t('faq')}
              title={content.faq.title}
              subtitle={content.faq.subtitle}
            >
              <ServiceFaq items={content.faq.items} />
            </ServiceSection>
          ) : null}

          <ServiceSection
            id="related"
            title={t('related.title')}
            subtitle={t('related.subtitle')}
          >
            <RelatedServices slug={content.slug} />
          </ServiceSection>
        </div>
      </div>
    </>
  );
}
