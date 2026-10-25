import HomePageClient from './home-page-client';
import { getCaseStudies, getPosts } from "@/lib/wordpress";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Metadata } from "next";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Index' });

  return {
    title: t('seo.title'),
    description: t('seo.description'),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'en': '/en',
        'ar': '/ar',
        'x-default': '/en',
      },
    },
    openGraph: {
      title: t('seo.title'),
      description: t('seo.description'),
      url: 'https://www.gazellespc.com',
      siteName: 'Gazelle SPC',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: t('seo.title'),
        },
      ],
      locale: locale === 'ar' ? 'ar_OM' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('seo.title'),
      description: t('seo.description'),
      images: ['/og-image.png'],
    },
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  // The homepage case-studies filmstrip needs more than 3 slides to read as a
  // strip; the component caps itself at 6.
  const recentCaseStudies = (await getCaseStudies(8)) || [];
  const recentPosts = (await getPosts(3)) || [];

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Gazelle SPC',
    url: 'https://www.gazellespc.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://www.gazellespc.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HomePageClient recentCaseStudies={recentCaseStudies} recentPosts={recentPosts} />
    </>
  );
}
