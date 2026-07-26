import { wrapUrlset, xmlResponse, buildUrlEntry, buildAlternateLinks, baseUrl } from '@/lib/sitemap-utils';
import { services } from '@/lib/services';
import { locales } from '@/navigation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date().toISOString();

  const urls = services.flatMap((service) =>
    locales.map((locale) => {
      const slug = locale === 'ar' ? service.arabicSlug : service.slug;
      const loc = `${baseUrl}/${locale}/services/${slug}`;
      const altLinks = locales
        .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${baseUrl}/l/services/${l === 'ar' ? service.arabicSlug : service.slug}" />`)
        .join('\n');
      return buildUrlEntry(loc, now, 'monthly', 0.7, altLinks);
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
