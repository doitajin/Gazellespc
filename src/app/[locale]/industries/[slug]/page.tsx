
import { industries } from "@/lib/industries";
import { notFound } from "next/navigation";
import type { Metadata } from 'next';
import OilGasIndustryDetail from "./oil-gas-industry-detail";
import TransportationLogisticsIndustryDetail from "./transportation-logistics-industry-detail";
import TourismIndustryDetail from "./tourism-industry-detail";
import MiningMineralsIndustryDetail from "./mining-minerals-industry-detail";
import ConstructionIndustryDetail from "./construction-industry-detail";
import ManufacturingIndustryDetail from "./manufacturing-industry-detail";
import FinancialServicesIndustryDetail from "./financial-services-industry-detail";
import EducationSectorIndustryDetail from "./education-sector-industry-detail";
import HealthcareSectorIndustryDetail from "./healthcare-sector-industry-detail";
import Breadcrumbs from "@/components/breadcrumbs";
import { Spotlight } from "@/components/ui/spotlight";
import AgricultureFisheriesIndustryDetail from "./agriculture-fisheries-industry-detail";
import TelecommunicationsIndustryDetail from "./telecommunications-industry-detail";
import RealEstateIndustryDetail from "./real-estate-industry-detail";
import CleaningIndustryDetail from "./cleaning-industry-detail";
import InformationTechnologyIndustryDetail from "./information-technology-industry-detail";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { locales } from "@/navigation";

type Props = {
  params: Promise<{ slug: string, locale: string }>;
};

export function generateStaticParams() {
  const params = locales.flatMap((locale) =>
    industries.map((industry) => ({
      locale,
      slug: locale === 'ar' ? industry.arabicSlug : industry.slug,
    }))
  );
  return params;
}


// Simple decoding function for entities like &amp;
function decodeHtmlEntities(text: string) {
  if (typeof text !== 'string') return text;
  return text.replace(/&amp;/g, '&');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch (e) {
    notFound();
  }

  const industry = industries.find((i) =>
    locale === 'ar'
      ? i.arabicSlug === slug
      : i.slug === slug
  );

  if (!industry) {
    return {
      title: 'Industry Not Found'
    };
  }

  // Define a mapping for slugs that have different translation keys
  const translationKeyMap: { [key: string]: string } = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining',
  };
  const translationSlug = translationKeyMap[industry.slug] || industry.slug;

  const t = await getTranslations({ locale: locale, namespace: `Industries.${translationSlug}` });
  const canonicalSlug = industry.slug;

  return {
    title: t('seoTitle'),
    description: t('seoDescription'),
    alternates: {
      canonical: `/${locale}/industries/${slug}`,
      languages: {
        'en': `/en/industries/${industry.slug}`,
        'ar': `/ar/industries/${industry.arabicSlug}`,
        'x-default': `/en/industries/${industry.slug}`,
      },
    },
    openGraph: {
      title: t('seoTitle'),
      description: t('seoDescription'),
      url: `/industries/${canonicalSlug}`,
      type: 'article',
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
      title: t('seoTitle'),
      description: t('seoDescription'),
      images: ['/og-image.png'],
    },
  };
}


export default async function IndustryPage({ params }: Props) {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch (e) {
    notFound();
  }

  const industry = industries.find((i) =>
    locale === 'ar'
      ? i.arabicSlug === slug
      : i.slug === slug
  );

  if (!industry) {
    notFound();
  }

  // Define a mapping for slugs that have different translation keys
  const translationKeyMap: { [key: string]: string } = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining',
  };
  const translationSlug = translationKeyMap[industry.slug] || industry.slug;

  const t = await getTranslations(`Industries`);
  const title = decodeHtmlEntities(t(`${translationSlug}.title`));
  const shortDescription = decodeHtmlEntities(t(`${translationSlug}.shortDescription`));

  const industrySchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: title,
    name: `Digital Solutions for the ${title}`,
    description: shortDescription,
    provider: {
      '@type': 'Organization',
      name: 'Gazelle Business Solutions',
    },
    areaServed: [
      { "@type": "Country", "name": "OM" },
      { "@type": "Country", "name": "AE" },
      { "@type": "Country", "name": "SA" },
      { "@type": "Country", "name": "QA" },
      { "@type": "Country", "name": "BH" },
      { "@type": "Country", "name": "KW" }
    ],
    serviceOutput: {
      "@type": "WebContent",
      "name": `Custom websites and digital marketing for the ${title} industry`
    },
    offers: {
      "@type": "Offer",
      "priceCurrency": "OMR",
      "price": "500",
      "url": `https://www.gazellespc.com/industries/${industry.slug}`
    }
  };

  const renderIndustryContent = () => {
    switch (industry.componentKey) {
      case 'oilAndGas':
        return <OilGasIndustryDetail />;
      case 'transportation':
        return <TransportationLogisticsIndustryDetail />;
      case 'tourism':
        return <TourismIndustryDetail />;
      case 'mining':
        return <MiningMineralsIndustryDetail />;
      case 'construction':
        return <ConstructionIndustryDetail />;
      case 'manufacturing':
        return <ManufacturingIndustryDetail />;
      case 'finance':
        return <FinancialServicesIndustryDetail />;
      case 'education':
        return <EducationSectorIndustryDetail />;
      case 'healthcare':
        return <HealthcareSectorIndustryDetail />;
      case 'agriculture':
        return <AgricultureFisheriesIndustryDetail />;
      case 'telecom':
        return <TelecommunicationsIndustryDetail />;
      case 'realEstate':
        return <RealEstateIndustryDetail />;
      case 'cleaning':
        return <CleaningIndustryDetail />;
      case 'it':
        return <InformationTechnologyIndustryDetail />;
      default:
        return (
          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground/90">
            <p>{t.rich(`${translationSlug}.longDescription` as any)}</p>
          </div>
        );
    }
  };


  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industrySchema) }}
      />
      <div className="w-full bg-gradient-to-br from-secondary/30 via-background to-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
        <Spotlight />
        <div className="container px-4 md:px-6 relative z-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center">
              <Badge variant="outline" className="py-1 px-3 mb-4 text-accent bg-accent/10 border-accent/30">
                Industries We Serve
              </Badge>
              <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl font-headline mb-4">
                {title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {shortDescription}
              </p>
              <div className="mt-6 flex justify-center">
                <Breadcrumbs pageTitle={title} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full">
        <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              {renderIndustryContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
