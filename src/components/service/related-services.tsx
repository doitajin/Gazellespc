'use client';

import { useLocale, useTranslations } from 'next-intl';
import { LuArrowRight } from 'react-icons/lu';
import { Link } from '@/navigation';
import { Reveal } from '@/components/reveal';
import { services, type Service } from '@/lib/services';

/**
 * Tokens that appear in almost every slug and therefore say nothing about
 * relevance. Dropping them means "web-design-company-muscat" matches
 * "web-design-company-oman" on `web` + `design` rather than on `company`.
 */
const STOP_TOKENS = new Set([
  'muscat',
  'oman',
  'company',
  'agency',
  'services',
  'solutions',
  'the',
  'and',
  'js',
]);

function tokensOf(slug: string): string[] {
  return slug
    .split('-')
    .filter((token) => token.length > 2 && !STOP_TOKENS.has(token));
}

/**
 * Relevance = shared slug tokens, then circular distance from the current
 * service. The distance tiebreak keeps the fallback deterministic *and*
 * spreads recommendations — a naive `slice(0, 3)` would return the same three
 * services at the bottom of all 17 pages.
 */
function relatedServices(slug: string, limit = 3): Service[] {
  const currentIndex = services.findIndex((service) => service.slug === slug);
  const currentTokens = new Set(tokensOf(slug));

  return services
    .filter((service) => service.slug !== slug)
    .map((service) => {
      const overlap = tokensOf(service.slug).filter((token) => currentTokens.has(token)).length;
      const position = services.indexOf(service);
      const distance =
        currentIndex >= 0
          ? (position - currentIndex + services.length) % services.length
          : position;

      return { service, overlap, distance };
    })
    .sort((a, b) => b.overlap - a.overlap || a.distance - b.distance)
    .slice(0, limit)
    .map((entry) => entry.service);
}

function RelatedCard({ service, index }: { service: Service; index: number }) {
  const t = useTranslations(`Services.${service.slug}`);
  const shell = useTranslations('ServiceTemplate');
  const locale = useLocale();
  const Icon = service.icon;
  const href = `/services/${locale === 'ar' ? service.arabicSlug : service.slug}`;

  return (
    <Reveal variant="rise" duration={0.45} delay={index * 0.06}>
      <Link
        href={href}
        className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border/60 bg-secondary/20 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <div>
          <Icon className="h-6 w-6 text-accent-ink" aria-hidden="true" />
          <h3 className="mt-4 font-headline text-lg font-normal leading-snug text-foreground">
            {t('title')}
          </h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {t('shortDescription')}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent-ink">
          {shell('related.view')}
          <LuArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
          />
        </span>
      </Link>
    </Reveal>
  );
}

type RelatedServicesProps = {
  slug: string;
};

export default function RelatedServices({ slug }: RelatedServicesProps) {
  const t = useTranslations('ServiceTemplate');
  const locale = useLocale();
  const related = relatedServices(slug);

  if (related.length === 0) return null;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((service, index) => (
          <RelatedCard key={service.slug} service={service} index={index} />
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-border/60 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl">{t('cta.nextStep')}</p>
        {/* There is no /services index route in this app, so the previous
            "view all services" link pointed at a 404. Send them to contact. */}
        <Link
          href="/contact"
          locale={locale}
          className="inline-flex items-center gap-1.5 font-medium text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        >
          {t('cta.nextStepAction')}
          <LuArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 rtl:rotate-180"
          />
        </Link>
      </div>
    </div>
  );
}
