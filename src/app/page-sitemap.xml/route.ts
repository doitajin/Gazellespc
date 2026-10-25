import { wrapUrlset, xmlResponse, buildUrlEntry, buildAlternateLinks, baseUrl } from '@/lib/sitemap-utils';
import { locales } from '@/navigation';

const staticPages = [
  { path: '/', changefreq: 'always', priority: 1.0 },
  { path: '/about', changefreq: 'monthly', priority: 0.8 },
  { path: '/contact', changefreq: 'monthly', priority: 0.8 },
  { path: '/portfolio', changefreq: 'weekly', priority: 0.9 },
  { path: '/blog', changefreq: 'weekly', priority: 0.9 },
  { path: '/industries', changefreq: 'monthly', priority: 0.8 },
  { path: '/privacy-policy', changefreq: 'yearly', priority: 0.3 },
  { path: '/terms-of-service', changefreq: 'yearly', priority: 0.3 },
];

export const dynamic = 'force-dynamic';

export async function GET() {
  const now = new Date().toISOString();

  const urls = staticPages.flatMap((page) =>
    locales.map((locale) => {
      const loc = `${baseUrl}/${locale}${page.path === '/' ? '' : page.path}`;
      return buildUrlEntry(loc, now, page.changefreq, page.priority, buildAlternateLinks(page.path === '/' ? '' : page.path.slice(1), ''));
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
