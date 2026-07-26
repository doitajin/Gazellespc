import { wrapUrlset, xmlResponse, buildUrlEntry, buildAlternateLinks, baseUrl } from '@/lib/sitemap-utils';
import { getCaseStudies } from '@/lib/wordpress';
import { locales } from '@/navigation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const caseStudies = await getCaseStudies() ?? [];

  const urls = caseStudies.flatMap((study) =>
    locales.map((locale) => {
      const loc = `${baseUrl}/${locale}/portfolio/${study.slug}`;
      const lastmod = new Date(study.date).toISOString();
      return buildUrlEntry(loc, lastmod, 'monthly', 0.7, buildAlternateLinks(study.slug, '/portfolio'));
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
