import { Reveal } from '@/components/reveal';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  /** Rendered as the `<h2>` id so the section can be labelled by it. */
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

/**
 * The eyebrow → heading → lede rhythm used by every content section on the
 * site. Shared so service, industry, contact and FAQ blocks can't drift apart.
 * `ServiceSection` keeps its own copy because it also supports a trailing
 * action slot; this one is the plain variant.
 */
export default function SectionHeading({ id, eyebrow, title, subtitle, className }: SectionHeadingProps) {
  return (
    <Reveal variant="rise" duration={0.5} className={className}>
      {eyebrow ? (
        <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
          <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="text-balance font-headline text-[clamp(1.6rem,3.2vw,2.6rem)] font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={cn('mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg')}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
