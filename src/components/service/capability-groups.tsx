'use client';

import GlareHover from '@/components/GlareHover';
import { Reveal } from '@/components/reveal';
import type { CapabilityGroup } from '@/lib/service-content';

// GlareHover's root is `inline-grid place-items-center`, so `display: grid`
// has to come through `style` — a className would lose the specificity fight.
const glareProps = {
  width: '100%',
  borderRadius: '10px',
  borderColor: 'transparent',
  variant: 'sheen' as const,
  glareColor: '#ffffff',
  glareOpacity: 0.16,
  glareSize: 44,
  softness: 0.9,
  transitionDuration: 900,
  blendMode: 'screen' as const,
  rimGlint: false,
  style: { display: 'grid' as const },
};

type CapabilityGroupsProps = {
  groups: CapabilityGroup[];
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <span
            aria-hidden="true"
            className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent/70"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Replaces the 9-canvas `RippleImage` card grid. Every card used to mount its
 * own WebGL renderer — the web-design page ran 9 contexts and 27 spotlight
 * cards at once. The sheen comes from GlareHover, which is CSS-only and
 * rAF-free when idle.
 */
export default function CapabilityGroups({ groups }: CapabilityGroupsProps) {
  return (
    <div className="space-y-16 md:space-y-20">
      {groups.map((group, groupIndex) => {
        // Group 0's title doubles as the section <h2>, so its items sit at h3.
        // Later groups render their own <h3>, pushing their items to h4 —
        // otherwise the outline skips a level (h2 → h4).
        const ItemHeading: 'h3' | 'h4' = groupIndex === 0 ? 'h3' : 'h4';

        return (
          <div key={`${group.title}-${group.variant}`}>
            {groupIndex > 0 ? (
              <Reveal variant="rise" duration={0.45}>
                <h3 className="mb-8 font-headline text-[clamp(1.15rem,2vw,1.5rem)] font-light tracking-tight text-foreground">
                  {group.title}
                </h3>
              </Reveal>
            ) : null}

            {group.variant === 'chips' ? (
              <Reveal variant="rise" duration={0.5}>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-full border border-border/70 bg-secondary/30 px-4 py-2 text-sm text-foreground/90"
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}

            {group.variant === 'cards' ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item, index) => (
                  <Reveal
                    key={item.title}
                    variant="rise"
                    duration={0.45}
                    delay={Math.min(index * 0.04, 0.24)}
                  >
                    <GlareHover {...glareProps}>
                      <article className="flex h-full w-full flex-col rounded-[10px] border border-border/60 bg-secondary/20 p-6">
                        <span
                          aria-hidden="true"
                          className="font-headline text-xs tabular-nums tracking-widest text-accent-ink"
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <ItemHeading className="mt-3 font-headline text-lg font-normal leading-snug text-foreground">
                          {item.title}
                        </ItemHeading>
                        {item.description ? (
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {item.description}
                          </p>
                        ) : null}
                        {item.bullets ? <Bullets items={item.bullets} /> : null}
                      </article>
                    </GlareHover>
                  </Reveal>
                ))}
              </div>
            ) : null}

            {group.variant === 'list' ? (
              <ul className="grid gap-x-12 gap-y-7 md:grid-cols-2">
                {group.items.map((item, index) => (
                  <li key={item.title} className="border-t border-border/60 pt-5">
                    <Reveal variant="rise" duration={0.4} delay={Math.min(index * 0.03, 0.18)}>
                      <ItemHeading className="font-headline text-base font-normal leading-snug text-foreground">
                        {item.title}
                      </ItemHeading>
                      {item.description ? (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      ) : null}
                      {item.bullets ? <Bullets items={item.bullets} /> : null}
                    </Reveal>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
