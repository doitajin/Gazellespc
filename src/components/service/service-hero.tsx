'use client';

import type { ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { LuArrowRight, LuCheck } from 'react-icons/lu';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/reveal';
import { WhatsappIcon } from '@/components/icons';
import { useQuoteModal } from '@/hooks/use-quote-modal';
import type { ServiceContent } from '@/lib/service-content';

const WHATSAPP_NUMBER = '96879223620';

type ServiceHeroProps = {
  content: ServiceContent;
  breadcrumb?: ReactNode;
};

/**
 * Left-aligned editorial hero. The previous version was centred and ended with
 * a breadcrumb — no action at all above the fold on a 15,000px page. This one
 * puts the primary quote CTA, WhatsApp (the dominant enquiry channel in Oman)
 * and three verifiable trust markers immediately under the headline.
 */
export default function ServiceHero({ content, breadcrumb }: ServiceHeroProps) {
  const t = useTranslations('ServiceTemplate');
  const { onOpen } = useQuoteModal();

  const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    t('cta.whatsappMessage', { service: content.title })
  )}`;

  const proofPoints = [t('proof.since'), t('proof.projects'), t('proof.bilingual')];

  return (
    <section
      id="overview"
      aria-labelledby="overview-heading"
      className="relative scroll-mt-24 overflow-hidden bg-background pb-12 pt-12 md:pb-16 md:pt-24"
    >
      {/* Fades from zero alpha so there is no seam against the header. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[460px] bg-[radial-gradient(65%_100%_at_50%_0%,hsl(var(--accent)/0)_0%,hsl(var(--accent)/0.1)_20%,transparent_72%)]"
      />
      <div className="container relative mx-auto px-4 md:px-6">
        {breadcrumb ? <div className="py-12">{breadcrumb}</div> : null}

        <Reveal variant="blur-rise" duration={0.6}>
          {content.badge ? (
            <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink">
              <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
              {content.badge}
            </p>
          ) : null}

          <h1
            id="overview-heading"
            className="mt-5 max-w-4xl font-headline text-[clamp(2.1rem,5.2vw,3.8rem)] font-light leading-[1.18] md:leading-[1.14] rtl:leading-[1.32] md:rtl:leading-[1.28] tracking-tight text-foreground"
          >
            {content.title}
          </h1>

          {content.shortDescription ? (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {content.shortDescription}
            </p>
          ) : null}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              onClick={onOpen}
              className="group h-12 px-7 text-sm font-medium"
            >
              {t('cta.primary')}
              <LuArrowRight
                aria-hidden="true"
                className="ms-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="h-12 px-6 text-sm font-medium"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon className="me-2 h-4 w-4" />
                {t('cta.secondary')}
              </a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border/60 pt-6">
          {proofPoints.map((point) => (
            <span key={point} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <LuCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-ink" />
              {point}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
