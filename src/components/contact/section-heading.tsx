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
 * Same eyebrow → heading → lede rhythm the service and industry templates use,
 * so the contact page reads as part of the same document rather than a
 * standalone form page. Duplicated here rather than imported from
 * `components/service` to keep the contact route free of service-page coupling.
 */
export default function SectionHeading({ id, eyebrow, title, subtitle, className }: SectionHeadingProps) {
  return (
    <Reveal variant="rise" duration={0.5} className={className}>
      {eyebrow ? (
        <p className="mb-3 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-accent-ink">
          <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-headline text-[clamp(1.6rem,3.2vw,2.6rem)] font-light leading-[1.14] tracking-tight text-foreground"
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
