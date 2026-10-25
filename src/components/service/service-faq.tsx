'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { FaqItem } from '@/lib/service-content';

type ServiceFaqProps = {
  items: FaqItem[];
};

/**
 * Plain accordion on rules instead of the old spotlight card. Every question
 * and answer here is also emitted as `FAQPage` structured data from the page
 * component — none of the 17 service pages had it before, despite all of them
 * carrying a 4–6 question FAQ block.
 */
export default function ServiceFaq({ items }: ServiceFaqProps) {
  return (
    <Accordion type="single" collapsible className="border-t border-border/60">
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`faq-${index}`}
          className="border-b border-border/60"
        >
          <AccordionTrigger className="py-5 text-start font-headline text-base font-normal leading-snug hover:no-underline md:text-lg">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="max-w-3xl pb-6 text-sm leading-relaxed text-muted-foreground md:text-base">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
