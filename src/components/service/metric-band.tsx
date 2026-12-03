'use client';

import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';
import type { MetricGroup } from '@/lib/service-content';

type MetricBandProps = {
  groups: MetricGroup[];
};

/**
 * Compact stat band. The old page used `StatGrid` → `MetricCard` with four
 * colour schemes and trend arrows; this keeps the numbers, drops the chrome,
 * and — importantly — renders labels from the message bundle. The generic
 * detail component hardcoded "Success Rate" / "Timeline" in English, so five
 * services showed English labels on the Arabic site.
 */
export default function MetricBand({ groups }: MetricBandProps) {
  return (
    <div className="space-y-10">
      {groups.map((group, groupIndex) => (
        <div key={`${group.title}-${groupIndex}`}>
          {groupIndex > 0 ? (
            <Reveal variant="rise" duration={0.45}>
              <h3 className="mb-6 font-headline text-[clamp(1.1rem,1.9vw,1.4rem)] font-light tracking-tight text-foreground">
                {group.title}
              </h3>
            </Reveal>
          ) : null}

          <Reveal variant="rise" duration={0.5}>
            <div
              className={cn(
                'grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/40',
                group.items.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'
              )}
            >
              {group.items.map((item) => (
                <div key={item.label} className="bg-background px-5 py-7 md:px-6 md:py-8">
                  <p className="font-headline text-[clamp(1.6rem,3vw,2.35rem)] font-light leading-[1.15] rtl:leading-[1.3] tracking-tight text-foreground tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-2.5 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      ))}
    </div>
  );
}
