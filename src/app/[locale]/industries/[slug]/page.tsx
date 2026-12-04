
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
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import AgricultureFisheriesIndustryDetail from "./agriculture-fisheries-industry-detail";
import RealEstateIndustryDetail from "./real-estate-industry-detail";
import CleaningIndustryDetail from "./cleaning-industry-detail";
import InformationTechnologyIndustryDetail from "./information-technology-industry-detail";
import RetailFbIndustryDetail from "./retail-fb-industry-detail";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/navigation";
import IndustryDetail from "@/components/industry/industry-detail";
import { buildIndustryContent } from "@/lib/industry-content";

/**
 * Every industry renders through the shared `IndustryDetail` template, fed by
 * the normaliser in `src/lib/industry-content.ts`. The bespoke components
 * below stay wired as a fallback so a single slug can be pulled back out of
 * this set if its page ever needs a different layout — the same pattern the
 * service pages use.
 */
const TEMPLATE_SLUGS = new Set<string>(industries.map((industry) => industry.slug));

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

  const t = await getTranslations({ locale: locale, namespace: `Industries.${industry.slug}` });
  const canonicalSlug = industry.slug;

  return {
    title: t('seo.title'),
    description: t('seo.description'),
    alternates: {
      canonical: `/${locale}/industries/${slug}`,
      languages: {
        'en': `/en/industries/${industry.slug}`,
        'ar': `/ar/industries/${industry.arabicSlug}`,
        'x-default': `/en/industries/${industry.slug}`,
      },
    },
    openGraph: {
      title: t('seo.title'),
      description: t('seo.description'),
      url: `/industries/${canonicalSlug}`,
      type: 'article',
      images: [
        {
          url: `/og-images/industries/${canonicalSlug}.png`,
          width: 1200,
          height: 630,
          alt: t('title'),
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('seo.title'),
      description: t('seo.description'),
      images: [`/og-images/industries/${canonicalSlug}.png`],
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

  const t = await getTranslations(`Industries`);
  const title = decodeHtmlEntities(t(`${industry.slug}.title`));
  const shortDescription = decodeHtmlEntities(t(`${industry.slug}.shortDescription`));

  const messages = await getMessages();
  const bundle =
    ((messages.Industries ?? {}) as Record<string, Record<string, unknown>>)[industry.slug] ?? {};
  const content = buildIndustryContent(industry.slug, bundle, {
    tag: t(`tags.${industry.slug}`),
  });

  const industrySchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    // `serviceType` carries the intent; `name` stays the human-readable page
    // subject so it never reads as "Digital Solutions for the Manufacturing in
    // Muscat, Oman".
    serviceType: `Digital solutions for the ${title} sector`,
    name: title,
    description: shortDescription,
    provider: {
      '@type': 'Organization',
      name: 'Gazelle SPC',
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
      "name": t(`${industry.slug}.serviceOutputName`) || `Digital solutions for the ${title} industry`
    }
  };

  // The FAQ accordion renders from the same normalised content, so the
  // structured data can never drift from what the visitor sees.
  const faqSchema =
    content.faq && content.faq.items.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: content.faq.items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
        }
      : null;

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
      case 'realEstate':
        return <RealEstateIndustryDetail />;
      case 'cleaning':
        return <CleaningIndustryDetail />;
      case 'it':
        return <InformationTechnologyIndustryDetail />;
      case 'retailAndFb':
        return <RetailFbIndustryDetail />;
      default:
        return (
          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground/90">
            <p>{t.rich(`${industry.slug}.longDescription` as any)}</p>
          </div>
        );
    }
  };

  // Not migrated — keep the bespoke layout untouched.
  if (!TEMPLATE_SLUGS.has(industry.slug)) {
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(industrySchema) }}
        />
        <div className="w-full bg-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
          <AmbientRefractiveWash variant="hero" interactivePointer />
          <div className="container px-4 md:px-6 relative z-10">
            <div className="max-w-7xl mx-auto w-full">
              <div className="text-center">
                <p className="inline-flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-accent-ink mb-4">
                  <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                  {t('badge')}
                  <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
                </p>
                <h1 className="text-balance text-4xl font-light tracking-tight sm:text-5xl md:text-6xl font-headline mb-4">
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
          <div className="container px-4 md:px-6 py-6 md:py-12 lg:py-16">
            <div className="max-w-7xl mx-auto">
              <div>{renderIndustryContent()}</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industrySchema) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <IndustryDetail content={content} breadcrumb={<Breadcrumbs pageTitle={title} />} />
    </>
  );
}
