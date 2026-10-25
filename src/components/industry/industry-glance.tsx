'use client';

import { useTranslations } from 'next-intl';
import type { IndustryContent } from '@/lib/industry-content';

/**
 * The three facts a GCC buyer checks before reading further: what slice of
 * the sector we know, whether the site will be bilingual, and where the team
 * sits. Hairline dividers come from a `gap-px` grid over a border-coloured
 * background, which needs no RTL `divide-x` fix.
 */
export default function IndustryGlance({ content }: { content: IndustryContent }) {
  const t = useTranslations('IndustryTemplate');

  const cells = [
    { label: t('glance.sector'), value: content.tag },
    { label: t('glance.languages'), value: t('glance.bilingual') },
    { label: t('glance.base'), value: t('glance.muscat') },
  ].filter((cell) => cell.value);

  return (
    <section aria-label={t('nav.overview')} className="pb-4">
      <dl
        className={`grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40 sm:grid-cols-2 ${
          cells.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
        }`}
      >
        {cells.map((cell) => (
          <div key={cell.label} className="bg-background px-5 py-6 md:px-6 md:py-7">
            <dt className="text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {cell.label}
            </dt>
            <dd className="mt-2 font-headline text-[clamp(1rem,1.7vw,1.3rem)] font-light leading-tight text-foreground">
              {cell.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
