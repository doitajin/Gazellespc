
import { getCaseStudies } from "@/lib/wordpress";
import type { Metadata } from 'next';
import PortfolioClientPage from "./portfolio-client-page";
import type { WpCategory } from "@/lib/wordpress-types";
import { getTranslations, setRequestLocale } from "next-intl/server";

export const revalidate = 3600; // Revalidate this page every hour

// Simple decoding function for entities like &amp;
function decodeHtmlEntities(text: string) {
  if (typeof text !== 'string') return text;
  return text.replace(/&amp;/g, '&');
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'PortfolioPage' });
  const title = t('meta.title');
  const description = t('meta.description');

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/portfolio`,
      languages: {
        'en': '/en/portfolio',
        'ar': '/ar/portfolio',
        'x-default': '/en/portfolio',
      },
    },
    openGraph: {
      title: `${title} | Gazelle SPC`,
      description,
      url: 'https://www.gazellespc.com/portfolio',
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

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const caseStudies = await getCaseStudies() || [];

  const categoriesMap = new Map<number, WpCategory>();
  caseStudies.forEach(study => {
    const studyCategories = study._embedded?.['wp:term']?.[0] || [];
    studyCategories.forEach(cat => {
      if (!categoriesMap.has(cat.id)) {
        // Decode the name before setting it in the map
        const decodedCat = { ...cat, name: decodeHtmlEntities(cat.name) };
        categoriesMap.set(cat.id, decodedCat);
      }
    });
  });

  const categories = Array.from(categoriesMap.values());

  return <PortfolioClientPage caseStudies={caseStudies} categories={categories} />;
}
