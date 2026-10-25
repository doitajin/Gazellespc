
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { locales } from '@/navigation';
import { industries } from '@/lib/industries';
import IndustriesPageClient, { type IndustriesFaqItem } from './industries-page-client';

const SITE_URL = 'https://www.gazellespc.com';

type Props = {
  params: Promise<{ locale: string }>;
};

/**
 * Industries hub page. The sector detail pages live under `/industries/[slug]`;
 * this index is the crawlable entry point that ties them together —
 * CollectionPage + ItemList + BreadcrumbList + FAQPage structured data,
 * hreflang alternates, and a full server-rendered grid of sector links.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'IndustriesPage' });
  const title = t('seo.title');
  const description = t('seo.description');

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/industries`,
      languages: {
        'en': '/en/industries',
        'ar': '/ar/industries',
        'x-default': '/en/industries',
      },
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/industries`,
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'IndustriesPage' });
  const tIndustries = await getTranslations({ locale, namespace: 'Industries' });
  const tHeader = await getTranslations({ locale, namespace: 'Header' });

  const faqItems = t.raw('faq.items') as IndustriesFaqItem[];

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t('seo.title'),
    description: t('seo.description'),
    url: `${SITE_URL}/${locale}/industries`,
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Gazelle SPC',
      url: SITE_URL,
    },
    provider: {
      '@type': 'Organization',
      name: 'Gazelle SPC',
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: industries.length,
      itemListElement: industries.map((industry, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: tIndustries(`${industry.slug}.title`),
        url: `${SITE_URL}/${locale}/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`,
      })),
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: tHeader('home'),
        item: `${SITE_URL}/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: tHeader('industries'),
        item: `${SITE_URL}/${locale}/industries`,
      },
    ],
  };

  const faqSchema =
    faqItems.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <IndustriesPageClient faqItems={faqItems} />
    </>
  );
}
