import { wrapSitemapIndex, xmlResponse, baseUrl } from '@/lib/sitemap-utils';

export const dynamic = 'force-dynamic';

export async function GET() {
  const xml = wrapSitemapIndex([
    { loc: `${baseUrl}/page-sitemap.xml` },
    { loc: `${baseUrl}/post-sitemap.xml` },
    { loc: `${baseUrl}/portfolio-sitemap.xml` },
    { loc: `${baseUrl}/service-sitemap.xml` },
    { loc: `${baseUrl}/industry-sitemap.xml` },
  ]);

  return xmlResponse(xml);
}
