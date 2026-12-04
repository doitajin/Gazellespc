
import { getCaseStudyBySlug, getCaseStudies, getCaseStudyImage } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import Image from "next/image";
import NextLink from "next/link";
import { Link } from "@/navigation";
import { ArrowLeft, Clock, Calendar, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';
import Breadcrumbs from "@/components/breadcrumbs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/navigation";
import { GlowCard } from "@/components/ui/spotlight-card";
import { sanitizeHtml, sanitizeTitle } from "@/lib/sanitize-html";

type Props = {
  params: Promise<{ slug: string, locale: string }>;
};

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  if (!studies) return [];
  return locales.flatMap((locale) =>
    studies.map((study) => ({
      locale,
      slug: study.slug,
    }))
  );
}

// Use sanitizeTitle from the sanitize-html lib for decoding entities
// (The imported sanitizeTitle handles this more robustly)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch (e) {
    return { title: 'Case Study Not Found' };
  }
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    return { title: 'Case Study Not Found' };
  }

  const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';
  const image = getCaseStudyImage(study);
  const t = await getTranslations({ locale, namespace: 'PortfolioPostPage' });
  const description = locale === 'ar' ? t('arabicNarrativeUnavailable') : excerpt;

  return {
    title: sanitizeTitle(study.title.rendered),
    description,
    alternates: {
      canonical: `/${locale}/portfolio/${study.slug}`,
      languages: locales.reduce((acc, l) => {
        acc[l] = `/${l}/portfolio/${study.slug}`;
        return acc;
      }, {
        'x-default': `/en/portfolio/${study.slug}`,
      } as Record<string, string>),
    },
    openGraph: {
      title: sanitizeTitle(study.title.rendered),
      description,
      images: [
        {
          url: image.src,
          width: 1200,
          height: 630,
          alt: image.alt,
        },
      ],
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: sanitizeTitle(study.title.rendered),
      description,
      images: [image.src],
    },
  };
}


async function Sidebar({ currentSlug }: { currentSlug: string }) {
  const t = await getTranslations('PortfolioPostPage');
  const recentStudiesData = await getCaseStudies(4);
  const recentStudies = recentStudiesData ? recentStudiesData.filter(p => p.slug !== currentSlug).slice(0, 3) : [];

  return (
    <aside className="w-full lg:w-1/4 space-y-8 sticky top-24 self-start">
      <GlowCard glowColor="blue" customSize={true} className="w-full">
        <Card className="border-0 bg-transparent shadow-none">
          <CardHeader>
            <CardTitle className="font-headline text-xl">{t('otherProjects')}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {recentStudies.map(study => {
                const image = getCaseStudyImage(study);
                return (
                  <li key={study.id}>
                    <Link href={`/portfolio/${study.slug}`} className="flex items-start gap-4 group">
                      <Image src={image.src} alt={image.alt} width={80} height={80} className="w-20 h-20 flex-shrink-0 object-cover rounded-md" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold group-hover:text-accent transition-colors line-clamp-2" dangerouslySetInnerHTML={{ __html: sanitizeTitle(study.title.rendered) }} />
                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(study.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </GlowCard>
    </aside>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { locale, slug: rawSlug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('PortfolioPostPage');
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch (e) {
    notFound();
  }
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const image = getCaseStudyImage(study);
  const categories = study._embedded?.['wp:term']?.[0];
  const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';
  const decodedTitle = sanitizeTitle(study.title.rendered);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/${locale}/portfolio/${study.slug}`,
    },
    headline: decodedTitle,
    description: excerpt,
    image: image.src,
    author: {
      '@type': 'Organization',
      name: 'Gazelle Business Solutions',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Gazelle Business Solutions',
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/logo.png`,
      },
    },
    datePublished: new Date(study.date).toISOString(),
    dateModified: new Date(study.date).toISOString(),
  };

  return (
    <article>
      {locale === 'en' ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      ) : null}
      <div className="bg-background pt-32 pb-32 relative overflow-hidden">
        <AmbientRefractiveWash variant="hero" interactivePointer />
        <div className="container px-4 md:px-6 relative z-10">
          <header className="mb-8 text-center max-w-4xl mx-auto">
            <h1 className="text-balance text-4xl font-light tracking-tight sm:text-5xl font-headline mb-4">{decodedTitle}</h1>
            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(study.date).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              {categories && categories.length > 0 && (
                <div className="flex items-center gap-2">
                  <Folder className="h-4 w-4" />
                  {categories.map(cat => (
                    <Link key={cat.id} href={`/portfolio?category=${cat.slug}`} className="hover:underline">{sanitizeTitle(cat.name)}</Link>
                  ))}
                </div>
              )}
            </div>
          </header>
          <div className="mt-4 flex justify-center">
            <Breadcrumbs pageTitle={decodedTitle} />
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 -mt-24 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="w-full aspect-video rounded-lg shadow-lg overflow-hidden relative border-4 border-background text-transparent">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              data-ai-hint="case study feature image"
              priority
            />
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-6 md:py-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          <main className="w-full lg:w-3/4">
            <GlowCard glowColor="blue" customSize={true} className="w-full">
              <Card className="border-0 bg-transparent shadow-none">
                <CardHeader>
                  <div className="flex justify-start">
                    <Button variant="ghost" asChild>
                      <Link href="/portfolio">
                        <ArrowLeft className="h-4 w-4 me-2 rtl:rotate-180" />
                        {t('backToPortfolio')}
                      </Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {locale === 'ar' ? (
                    <div lang="ar" dir="rtl" className="space-y-4 border-t pt-8 text-right">
                      <p className="text-base leading-relaxed text-muted-foreground">
                        {t('arabicNarrativeUnavailable')}
                      </p>
                      <NextLink
                        href={`/en/portfolio/${study.slug}`}
                        className="inline-flex text-sm font-medium text-accent-ink underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
                      >
                        {t('viewEnglishCaseStudy')}
                      </NextLink>
                    </div>
                  ) : (
                    <div
                      className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 prose-headings:font-headline border-t pt-8"
                      dangerouslySetInnerHTML={{ __html: sanitizeHtml(study.content?.rendered || '') }}
                    />
                  )}
                </CardContent>
              </Card>
            </GlowCard>
          </main>
          <Sidebar currentSlug={slug} />
        </div>
      </div>
    </article>
  );
}
