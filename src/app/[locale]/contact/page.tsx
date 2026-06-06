
import type { Metadata } from 'next';
import ContactClientPage from './contact-client-page';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'ContactPage' });

  const title = t('metaTitle');
  const description = t('metaDescription');

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        'en': '/en/contact',
        'ar': '/ar/contact',
        'x-default': '/en/contact',
      },
    },
    openGraph: {
      title: `${title} | Gazelle SPC`,
      description,
      url: 'https://www.gazellespc.com/contact',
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
      title: `${title} | Gazelle SPC`,
      description,
      images: ['/og-image.png'],
    },
  };
}

const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Gazelle SPC',
  description: "Get in touch with Gazelle SPC. We're here to answer your questions and help you get started on your next project.",
  url: 'https://www.gazellespc.com/contact',
  mainEntity: {
    '@type': 'Organization',
    name: 'Gazelle SPC',
    url: 'https://www.gazellespc.com'
  },
};

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactClientPage />
    </>
  );
}
