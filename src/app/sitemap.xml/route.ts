import { wrapSitemapIndex, xmlResponse, baseUrl } from '@/lib/sitemap-utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date().toISOString();

  const xml = wrapSitemapIndex([
    { loc: `${baseUrl}/page-sitemap.xml`, lastmod: now },
    { loc: `${baseUrl}/post-sitemap.xml`, lastmod: now },
    { loc: `${baseUrl}/portfolio-sitemap.xml`, lastmod: now },
    { loc: `${baseUrl}/service-sitemap.xml`, lastmod: now },
    { loc: `${baseUrl}/industry-sitemap.xml`, lastmod: now },
  ]);

  return xmlResponse(xml);
}
