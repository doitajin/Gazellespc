'use client';

import { Reveal } from '@/components/reveal';
import type { ProcessStep } from '@/lib/service-content';

type ServiceProcessProps = {
  steps: ProcessStep[];
};

/**
 * Numbered editorial rows. The old version used 7xl outlined numerals in a
 * centred column, which read as decoration rather than sequence; this keeps the
 * outlined numeral but aligns it in a 12-column grid with the title and body so
 * the eye can run straight down the steps.
 */
export default function ServiceProcess({ steps }: ServiceProcessProps) {
  return (
    <ol className="border-t border-border/60">
      {steps.map((step, index) => (
        <li key={step.index}>
          <Reveal variant="rise" duration={0.45} delay={Math.min(index * 0.05, 0.2)}>
            <div className="grid gap-2 border-b border-border/60 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
              <div className="md:col-span-2">
                <span
                  aria-hidden="true"
                  className="font-headline text-[2.1rem] font-light leading-none text-transparent tabular-nums"
                  style={{ WebkitTextStroke: '1px hsl(var(--accent) / 0.55)' }}
                >
                  {step.index}
                </span>
              </div>
              <h3 className="font-headline text-lg font-normal leading-snug text-foreground md:col-span-4 md:text-xl">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-6 md:text-base">
                {step.description}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
