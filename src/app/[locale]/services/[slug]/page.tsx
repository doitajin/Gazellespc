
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
import { Spotlight } from "@/components/ui/spotlight";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { locales } from "@/navigation";
//import InformationTechnologyServiceDetail from "./information-technology-service-detail";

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
       case 'erpNext':
       case 'digitalMarketingOman':
       case 'webDesignOman':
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
        <Spotlight />
        <div className="container px-4 md:px-6 relative z-10">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center">
              <Badge variant="outline" className="py-1 px-3 mb-4 text-accent bg-accent/10 border-accent/30">
                {t('badge')}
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
            <div>
              {renderServiceContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
