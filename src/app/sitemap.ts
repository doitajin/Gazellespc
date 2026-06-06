
import { MetadataRoute } from 'next';
import { services } from '@/lib/services';
import { industries } from '@/lib/industries';
import { getPosts, getCaseStudies } from '@/lib/wordpress';
import { locales } from '@/navigation';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.gazellespc.com';

  // Get all posts
  const posts = await getPosts() ?? [];
  const postUrls = posts.flatMap((post) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      alternates: {
        languages: locales.reduce((acc, l) => {
          acc[l] = `${baseUrl}/${l}/blog/${post.slug}`;
          return acc;
        }, {} as Record<string, string>)
      }
    }))
  );

  // Get all case studies
  const caseStudies = await getCaseStudies() ?? [];
  const caseStudyUrls = caseStudies.flatMap((study) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/portfolio/${study.slug}`,
      lastModified: new Date(study.date),
      alternates: {
        languages: locales.reduce((acc, l) => {
          acc[l] = `${baseUrl}/${l}/portfolio/${study.slug}`;
          return acc;
        }, {} as Record<string, string>)
      }
    }))
  );

  // Get all services
  const serviceUrls = services.flatMap((service) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/services/${locale === 'ar' ? service.arabicSlug : service.slug}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          en: `${baseUrl}/en/services/${service.slug}`,
          ar: `${baseUrl}/ar/services/${service.arabicSlug}`,
        }
      }
    }))
  );

  // Get all industries
  const industryUrls = industries.flatMap((industry) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          en: `${baseUrl}/en/industries/${industry.slug}`,
          ar: `${baseUrl}/ar/industries/${industry.arabicSlug}`,
        }
      }
    }))
  );

  // Static routes
  const staticRoutes = [
    '/',
    '/about',
    '/contact',
    '/portfolio',
    '/blog',
    '/privacy-policy',
    '/terms-of-service',
  ].flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${route === '/' ? '' : route}`,
      lastModified: new Date(),
      alternates: {
        languages: locales.reduce((acc, l) => {
          acc[l] = `${baseUrl}/${l}${route === '/' ? '' : route}`;
          return acc;
        }, {} as Record<string, string>)
      }
    }))
  );

  return [
    ...staticRoutes,
    ...serviceUrls,
    ...industryUrls,
    ...postUrls,
    ...caseStudyUrls,
  ];
}
