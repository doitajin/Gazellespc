'use client';

import { useLocale, useTranslations } from 'next-intl';
import { LuArrowRight } from 'react-icons/lu';
import { Link } from '@/navigation';
import { Reveal } from '@/components/reveal';
import { industries, type Industry } from '@/lib/industries';
import { INDUSTRY_METADATA } from '@/lib/industry-categories';

/**
 * Same-category sectors first (oil & gas → mining → construction), then the
 * next sectors in declaration order. Deterministic, so the internal-link
 * graph never changes between builds.
 */
function relatedIndustries(slug: string, limit = 3): Industry[] {
  const current = INDUSTRY_METADATA[slug]?.category;
  const others = industries.filter((industry) => industry.slug !== slug);
  const sameCategory = others.filter(
    (industry) => INDUSTRY_METADATA[industry.slug]?.category === current
  );
  const rest = others.filter(
    (industry) => INDUSTRY_METADATA[industry.slug]?.category !== current
  );

  return [...sameCategory, ...rest].slice(0, limit);
}

export default function RelatedIndustries({ slug }: { slug: string }) {
  const t = useTranslations('IndustryTemplate');
  const tIndustries = useTranslations('Industries');
  const locale = useLocale();
  const related = relatedIndustries(slug);

  if (related.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {related.map((industry, index) => {
        const Icon = industry.icon;
        const meta = INDUSTRY_METADATA[industry.slug];
        const tag = locale === 'ar' ? meta?.tagAr : meta?.tagEn;

        return (
          <Reveal key={industry.slug} variant="rise" duration={0.45} delay={index * 0.06}>
            <Link
              href={`/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`}
              className="group flex h-full flex-col justify-between gap-6 rounded-xl border border-border/60 bg-secondary/20 p-6 transition-colors duration-300 hover:border-accent/40 hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <Icon aria-hidden="true" className="h-6 w-6 text-accent-ink" strokeWidth={1.6} />
                  {tag ? (
                    <span className="rounded-full border border-border/60 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {tag}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-4 font-headline text-lg font-normal leading-snug text-foreground">
                  {tIndustries(`${industry.slug}.title`)}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {tIndustries(`${industry.slug}.shortDescription`)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-accent-ink">
                {t('related.view')}
                <LuArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </span>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
