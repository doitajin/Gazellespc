'use client';

import type { ReactNode } from 'react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';
import SectionHeading from './section-heading';

export type FaqEntry = {
  question: string;
  answer: string;
};

type FaqBlockProps = {
  /** Section id — also the anchor used by the in-page sub-navigation. */
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  items: FaqEntry[];
  /** Extra content under the accordion, e.g. a "still have questions?" nudge. */
  footer?: ReactNode;
  className?: string;
};

/**
 * The single FAQ design used sitewide — homepage, services, industries,
 * industries index and contact.
 *
 * Two columns: the heading parks in a 4/12 sticky rail so the questions start
 * at the top of the block instead of below a full-width headline (which pushed
 * the first question off-screen on a laptop). The accordion itself is a plain
 * hairline list — no cards, no icons, no glow — so six questions read as one
 * document rather than six competing tiles.
 *
 * Presentation only: every string arrives as a prop, so the same block serves
 * message-bundle content, CMS content and static arrays without knowing which.
 */
export default function FaqBlock({
  id = 'faq',
  eyebrow,
  title,
  subtitle,
  items,
  footer,
  className,
}: FaqBlockProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={cn('scroll-mt-32', className)}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id={headingId}
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            className="lg:sticky lg:top-28"
          />
        </div>

        <Reveal variant="rise" duration={0.5} delay={0.05} className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-border/60">
            {items.map((item, index) => (
              <AccordionItem
                key={`${id}-${index}`}
                value={`${id}-${index}`}
                className="border-b border-border/60"
              >
                <AccordionTrigger className="py-4 text-start font-headline text-base font-normal leading-snug tracking-tight text-foreground hover:no-underline md:text-lg [&>svg]:text-muted-foreground">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-4 pe-6 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {footer ? <div className="mt-6">{footer}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
