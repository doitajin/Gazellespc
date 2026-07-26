import { wrapUrlset, xmlResponse, buildUrlEntry, buildAlternateLinks, baseUrl } from '@/lib/sitemap-utils';
import { getPosts } from '@/lib/wordpress';
import { locales } from '@/navigation';

export const dynamic = 'force-dynamic';

export async function GET() {
  const posts = await getPosts() ?? [];

  const urls = posts.flatMap((post) =>
    locales.map((locale) => {
      const loc = `${baseUrl}/${locale}/blog/${post.slug}`;
      const lastmod = new Date(post.date).toISOString();
      return buildUrlEntry(loc, lastmod, 'weekly', 0.7, buildAlternateLinks(post.slug, '/blog'));
    })
  );

  return xmlResponse(wrapUrlset(urls));
}
