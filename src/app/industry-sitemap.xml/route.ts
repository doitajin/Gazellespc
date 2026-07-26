import { wrapUrlset, xmlResponse, buildUrlEntry, baseUrl } from '@/lib/sitemap-utils';
import { industries } from '@/lib/industries';
import { locales } from '@/navigation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date().toISOString();

  const urls = industries.flatMap((industry) =>
    locales.map((locale) => {
      const slug = locale === 'ar' ? industry.arabicSlug : industry.slug;
      const loc = `${baseUrl}/${locale}/industries/${slug}`;
      const altLinks = locales
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${baseUrl}/${l}/industries/${l === 'ar' ? industry.arabicSlug : industry.slug}" />`)
        .join('\n');
      return buildUrlEntry(loc, now, 'monthly', 0.7, altLinks);
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
