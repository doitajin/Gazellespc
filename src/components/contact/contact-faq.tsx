'use client';

import { useTranslations } from 'next-intl';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Reveal } from '@/components/reveal';
import SectionHeading from './section-heading';

const QUESTIONS = [1, 2, 3, 4, 5, 6] as const;

/**
 * Objection-handling block that sits before the global quote wizard. Every
 * answer here is also emitted as FAQPage structured data from `page.tsx` —
 * the visible copy and the schema are read from the same message keys so they
 * cannot drift apart.
 */
export default function ContactFaq() {
  const t = useTranslations('ContactPage');

  return (
    <section id="contact-faq" aria-labelledby="contact-faq-heading" className="scroll-mt-32">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="contact-faq-heading"
            eyebrow={t('faq.eyebrow')}
            title={t('faq.title')}
            className="lg:sticky lg:top-28"
          />
        </div>

        <Reveal variant="rise" duration={0.5} delay={0.05} className="lg:col-span-8">
          <Accordion type="single" collapsible className="border-t border-border/60">
            {QUESTIONS.map((index) => (
              <AccordionItem
                key={index}
                value={`q${index}`}
                className="border-b border-border/60"
              >
                <AccordionTrigger className="py-4 text-start font-headline text-base font-normal leading-snug tracking-tight text-foreground hover:no-underline md:text-lg [&>svg]:text-muted-foreground">
                  {t(`faq.q${index}`)}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-4 pe-6 text-sm leading-relaxed text-muted-foreground md:text-[0.95rem]">
                  {t(`faq.a${index}`)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
