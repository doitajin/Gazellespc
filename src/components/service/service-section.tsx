import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '@/components/reveal';

type ServiceSectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string | null;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Shared section shell for service pages. Every block uses the same
 * eyebrow → heading → lede rhythm so a 7-section page reads as one document
 * instead of seven unrelated cards. Headings are `<h2>` and each section is
 * labelled by its own heading for screen readers.
 */
export default function ServiceSection({
  id,
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  className,
}: ServiceSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('scroll-mt-36 md:scroll-mt-40', className)}
    >
      <Reveal variant="rise" duration={0.5}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-3xl">
            {eyebrow ? (
              <p className="mb-3 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
                <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                {eyebrow}
              </p>
            ) : null}
            <h2
              id={headingId}
              className="font-headline text-[clamp(1.6rem,3.2vw,2.6rem)] font-light leading-[1.22] rtl:leading-[1.34] tracking-tight text-foreground"
            >
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {subtitle}
              </p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      </Reveal>
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  );
}
