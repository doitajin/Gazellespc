import { wrapUrlset, xmlResponse, buildUrlEntry, buildAlternateLinks, baseUrl } from '@/lib/sitemap-utils';
import { getAllPostSlugs } from '@/lib/wordpress';
import { locales } from '@/navigation';

export const dynamic = 'force-dynamic';

export async function GET() {
  // `getPosts()` with no limit only returns WordPress' default 10 — the site has
  // 100+, so walk every page instead.
  const posts = await getAllPostSlugs();

  const urls = posts.flatMap((post) =>
    locales.map((locale) => {
      const loc = `${baseUrl}/${locale}/blog/${post.slug}`;
      const lastmod = new Date(post.date).toISOString();
      return buildUrlEntry(loc, lastmod, 'weekly', 0.7, buildAlternateLinks(post.slug, '/blog'));
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
