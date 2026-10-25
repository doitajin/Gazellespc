import type { Metadata } from 'next';
import ContactClientPage from './contact-client-page';
import { getTranslations, setRequestLocale } from 'next-intl/server';

const SITE = 'https://www.gazellespc.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ContactPage' });

  const title = t('seo.title');
  const description = t('seo.description');
  const url = `${SITE}/${locale}/contact`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: '/en/contact',
        ar: '/ar/contact',
        'x-default': '/en/contact',
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Gazelle SPC',
      locale: locale === 'ar' ? 'ar_OM' : 'en_OM',
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: t('title'),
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

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ContactPage' });

  /**
   * Structured data is generated from the same message keys the page renders,
   * so the schema can never describe copy that isn't visible on the page.
   * A BreadcrumbList is deliberately not emitted here — `Breadcrumbs` already
   * injects one, and two would be a duplicate.
   */
  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${SITE}/${locale}/contact#contactpage`,
    url: `${SITE}/${locale}/contact`,
    name: t('seo.title'),
    description: t('seo.description'),
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      name: 'Gazelle SPC',
      url: SITE,
    },
    mainEntity: {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'Gazelle SPC',
      url: SITE,
      telephone: '+96879223620',
      email: 'Info@gazellespc.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'South Alghubra',
        addressLocality: 'Bousher',
        addressRegion: 'Muscat',
        addressCountry: 'OM',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+96879223620',
          contactType: 'sales',
          areaServed: ['OM', 'AE', 'SA', 'QA', 'BH', 'KW'],
          availableLanguage: ['English', 'Arabic'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+918122017770',
          contactType: 'technical support',
          areaServed: ['IN'],
          availableLanguage: ['English'],
        },
      ],
      sameAs: [
        'https://www.facebook.com/gazelletech.o',
        'https://www.linkedin.com/company/gazelle-business-solutions',
        'https://www.youtube.com/channel/UCWuWQKVwCF1qmm4UdiDwquA',
        'https://x.com/gazelletechom',
        'https://www.instagram.com/gazelletech.om/',
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [1, 2, 3, 4, 5, 6].map((index) => ({
      '@type': 'Question',
      name: t(`faq.q${index}`),
      acceptedAnswer: {
        '@type': 'Answer',
        text: t(`faq.a${index}`),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ContactClientPage />
    </>
  );
}
