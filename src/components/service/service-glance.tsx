'use client';

import { useTranslations } from 'next-intl';
import { LuArrowUpRight } from 'react-icons/lu';
import { useQuoteModal } from '@/hooks/use-quote-modal';
import type { ServiceFacts } from '@/lib/service-content';

type ServiceGlanceProps = {
  facts: ServiceFacts;
};

/**
 * The "how long / how much" band. Oman B2B buyers open with those two
 * questions and the old page answered neither — the timeline was buried in a
 * stats block and price appeared nowhere.
 *
 * Labels are deliberately plain: "How long it takes", "What it costs",
 * "Languages". An earlier version read "Typical timeline / Service lines /
 * Investment", which is agency vocabulary, and "Service lines" counted items
 * already visible further down the page — a number that proved nothing.
 *
 * Hairline dividers come from a `gap-px` grid over a border-coloured
 * background, which is direction-agnostic and needs no `divide-x` RTL fix.
 */
export default function ServiceGlance({ facts }: ServiceGlanceProps) {
  const t = useTranslations('ServiceTemplate');
  const { onOpen } = useQuoteModal();

  const cells: Array<{ label: string; value: string; interactive?: boolean }> = [
    {
      label: t('glance.timeline'),
      value: facts.timeline ?? t('glance.customTimeline'),
    },
    {
      label: t('glance.investment'),
      value: t('glance.customQuote'),
      interactive: true,
    },
    {
      label: t('glance.languages'),
      value: t('glance.bilingual'),
    },
  ];

  return (
    <section aria-label={t('nav.overview')} className="pb-4">
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40 md:grid-cols-3">
        {cells.map((cell) => (
          <div
            key={cell.label}
            className="bg-background px-5 py-6 last:col-span-2 md:px-6 md:py-7 md:last:col-span-1"
          >
            <dt className="text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {cell.label}
            </dt>
            <dd className="mt-2 font-headline text-[clamp(1rem,1.7vw,1.3rem)] font-light leading-tight text-foreground">
              {cell.interactive ? (
                <button
                  type="button"
                  onClick={onOpen}
                  className="group inline-flex items-center gap-1 text-start underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent/60"
                >
                  {cell.value}
                  <LuArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                  />
                </button>
              ) : (
                cell.value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
