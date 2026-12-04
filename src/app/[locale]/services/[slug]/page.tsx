
import { services } from "@/lib/services";
import { notFound } from "next/navigation";
import type { Metadata } from 'next';
import BrandingServicesDetail from "./branding-services-detail";
import WebsiteDesignServicesDetail from "./website-design-services-detail";
import DigitalMarketingServicesDetail from "./digital-marketing-services-detail";
import SocialMediaOptimizationDetail from "./social-media-optimization-detail";
import EcommerceDevelopmentDetail from "./ecommerce-development-detail";
import WordpressDevelopmentDetail from "./wordpress-development-detail";
import WordpressOptimizationDetail from "./wordpress-optimization-detail";
import PagespeedOptimizationDetail from "./pagespeed-optimization-detail";
import AiSolutionsDetail from "./ai-solutions-detail";
import CybersecurityDetail from "./cybersecurity-detail";
import MobileAppDevelopmentDetail from "./mobile-app-development-detail";
import ErpSolutionsDetail from "./erp-solutions-detail";
import GenericServiceDetail from "./generic-service-detail";
import Breadcrumbs from "@/components/breadcrumbs";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import ServiceDetail from "@/components/service/service-detail";
import {
  buildServiceContent,
  serviceFacts,
  type ContentLabels,
  type ServiceTranslator,
} from "@/lib/service-content";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/navigation";
//import InformationTechnologyServiceDetail from "./information-technology-service-detail";

/**
 * Services migrated onto the shared `ServiceDetail` template. All 17 are on it
 * now; the bespoke components below remain wired as a fallback so a single slug
 * can be pulled back out of this set if its page needs a different layout.
 */
const TEMPLATE_SLUGS = new Set<string>(services.map((service) => service.slug));

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export function generateStaticParams() {
  const params = locales.flatMap((locale) =>
    services.map((service) => ({
      locale,
      slug: locale === 'ar' ? service.arabicSlug : service.slug,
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

  const service = services.find((s) =>
    locale === 'ar'
      ? s.arabicSlug === slug
      : s.slug === slug
  );

  if (!service) {
    return {
      title: 'Service Not Found'
    };
  }

  const t = await getTranslations({ locale: locale, namespace: `Services.${service.slug}` });
  const canonicalSlug = service.slug;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: t('title'),
    name: t('title'),
    description: t('shortDescription'),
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
      "name": `${t('title')} Services`
    }
  };

  return {
    title: t('seo.title'),
    description: t('seo.description'),
    alternates: {
      canonical: `/${locale}/services/${slug}`,
      languages: {
        'en': `/en/services/${service.slug}`,
        'ar': `/ar/services/${service.arabicSlug}`,
        'x-default': `/en/services/${service.slug}`,
      },
    },
    openGraph: {
      title: t('seo.title'),
      description: t('seo.description'),
      url: `/services/${canonicalSlug}`,
      type: 'article',
      images: [
        {
          url: service.imageUrl,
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
      images: [service.imageUrl],
    },
  };
}


export default async function ServicePage({ params }: Props) {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch (e) {
    notFound();
  }

  const service = services.find((s) =>
    locale === 'ar'
      ? s.arabicSlug === slug
      : s.slug === slug
  );

  if (!service) {
    notFound();
  }

  const t = await getTranslations(`Services.${service.slug}`);
  const title = decodeHtmlEntities(t('title'));
  const shortDescription = decodeHtmlEntities(t('shortDescription'));


  const renderServiceContent = () => {
    switch (service.componentKey) {
      case 'branding':
        return <BrandingServicesDetail />;
      case 'websiteDesign':
        return <WebsiteDesignServicesDetail />;
      case 'digitalMarketing':
        return <DigitalMarketingServicesDetail />;
      case 'socialMedia':
        return <SocialMediaOptimizationDetail />;
      case 'ecommerce':
        return <EcommerceDevelopmentDetail />;
      case 'wordpressDev':
        return <WordpressDevelopmentDetail />;
      case 'wordpressOpt':
        return <WordpressOptimizationDetail />;
      case 'pagespeed':
        return <PagespeedOptimizationDetail />;
      case 'ai':
        return <AiSolutionsDetail />;
      case 'cybersecurity':
        return <CybersecurityDetail />;
      case 'mobileApp':
        return <MobileAppDevelopmentDetail />;
      case 'erp':
        return <ErpSolutionsDetail />;
      case 'seo':
      case 'digitalMarketingOman':
      case 'webDesignOman':
      case 'medusaJs':
        return <GenericServiceDetail slug={service.slug} />;
      default:
        return (
          <div className="prose prose-lg dark:prose-invert max-w-none text-foreground/90">
            <p>{t('longDescription')}</p>
          </div>
        );
    }
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: t('title'),
    name: t('title'),
    description: t('shortDescription'),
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
      "name": `${t('title')} Services`
    }
  };

  const serviceScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
    />
  );

  // Not migrated yet — keep the bespoke layout untouched.
  if (!TEMPLATE_SLUGS.has(service.slug)) {
    return (
      <>
        {serviceScript}
        <div className="bg-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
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
              <div>{renderServiceContent()}</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {serviceScript}
      <TemplateServicePage slug={service.slug} title={title} locale={locale} />
    </>
  );
}

/**
 * Builds the normalised content on the server so `FAQPage` structured data can
 * be emitted as real markup rather than injected from a client component.
 */
async function TemplateServicePage({
  slug,
  title,
  locale,
}: {
  slug: string;
  title: string;
  locale: string;
}) {
  const t = await getTranslations({ locale, namespace: `Services.${slug}` });
  const labelsT = await getTranslations({ locale, namespace: 'ServiceTemplate' });

  const labels: ContentLabels = {
    approachTitle: labelsT('ourApproach'),
    capabilitiesTitle: labelsT('capabilities'),
    metricsTitle: labelsT('results'),
    metricLabels: {
      successRate: labelsT('metricLabels.successRate'),
      timeline: labelsT('metricLabels.timeline'),
      retention: labelsT('metricLabels.retention'),
      roi: labelsT('metricLabels.roi'),
    },
    duration: {
      ongoing: labelsT('duration.ongoing'),
      weeks: labelsT('duration.weeks'),
      months: labelsT('duration.months'),
    },
  };

  const content = buildServiceContent(
    slug,
    t as unknown as ServiceTranslator,
    labels,
    locale
  );
  const facts = serviceFacts(slug, locale, labels.duration);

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

  return (
    <>
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <ServiceDetail
        content={content}
        facts={facts}
        breadcrumb={<Breadcrumbs pageTitle={title} />}
      />
    </>
  );
}
