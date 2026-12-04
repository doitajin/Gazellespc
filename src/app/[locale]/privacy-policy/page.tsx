
import type { Metadata } from 'next';
import Breadcrumbs from "@/components/breadcrumbs";
import AmbientRefractiveWash from '@/components/canvas/ambient-refractive-wash';
import { getTranslations, setRequestLocale } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'PrivacyPolicyPage' });
  return {
    title: t('seo.title'),
    description: t('seo.description'),
    robots: {
      index: false,
      follow: false,
    }
  };
}


export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('PrivacyPolicyPage');
  return (
    <div className="bg-background">
      <div className="bg-background pt-16 pb-12 relative overflow-hidden">
        <AmbientRefractiveWash variant="hero" interactivePointer />
        <div className="container px-4 md:px-6 flex flex-col items-center justify-center relative z-10">
          <div className="space-y-4 text-center max-w-4xl mx-auto">
            <div className="space-y-2">
              <h1 className="text-balance text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                {t('title')}
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed mx-auto">
                {t('lastUpdated', { date: new Date() })}
              </p>
            </div>
            <div className="mt-4 flex justify-center">
              <Breadcrumbs pageTitle={t('title')} />
            </div>
          </div>
        </div>
      </div>
      <div className="container px-4 md:px-6 py-6 md:py-12 lg:py-16">
        <div className="prose prose-lg dark:prose-invert max-w-7xl mx-auto text-foreground/90 prose-headings:font-headline">
          <p>{t('p1')}</p>
          <h2>{t('h2_1')}</h2>
          <p>{t('p2')}</p>
          <ul>
            <li><strong>{t('li1_strong')}</strong> {t('li1_text')}</li>
            <li><strong>{t('li2_strong')}</strong> {t('li2_text')}</li>
          </ul>

          <h2>{t('h2_2')}</h2>
          <p>{t('p3')}</p>
          <ul>
            <li>{t('li3_1')}</li>
            <li>{t('li3_2')}</li>
            <li>{t('li3_3')}</li>
            <li>{t('li3_4')}</li>
            <li>{t('li3_5')}</li>
          </ul>

          <h2>{t('h2_3')}</h2>
          <p>{t('p4')}</p>

          <h2>{t('h2_4')}</h2>
          <p>{t('p5')}</p>
          <h2>{t('p6_1')}</h2>
          <p>
            {t('p6_2')}
          </p>
        </div>
      </div>
    </div>
  );
}
