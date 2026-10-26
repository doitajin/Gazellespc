
import dynamic from 'next/dynamic';
import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import CtaFormSection from '@/components/cta-form-section';
import { PT_Sans, Poppins } from 'next/font/google';
import CookieConsent from '@/components/cookie-consent';
import { QuoteModalProvider } from '@/hooks/use-quote-modal';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import BottomActionBar from '@/components/bottom-action-bar';
import { NavigationProvider } from '@/hooks/use-navigation-context';
import WhatsappFloat from '@/components/whatsapp-float';
import { locales } from '@/navigation';
import RequestQuoteModalLazy from '@/components/request-quote-modal-lazy';
import SmoothScroll from '@/components/smooth-scroll';
import ScrollProgress from '@/components/scroll-progress';


const pt_sans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-pt-sans',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-poppins',
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  // Fallback metadata only — every route overrides `title`/`description` from
  // its own `seo` namespace. Localized so an /ar page without its own metadata
  // never falls back to English.
  const t = await getTranslations({ locale, namespace: 'Meta' });
  const keywords = (t.raw('keywords') as string[] | undefined) ?? [];

  return {
    metadataBase: new URL('https://www.gazellespc.com'),
    title: {
      default: t('title'),
      template: '%s | Gazelle SPC',
    },
    description: t('description'),
    keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'en': '/en',
        'ar': '/ar',
        'x-default': '/en',
      },
    },
    openGraph: {
      title: t('ogTitle'),
      description: t('ogDescription'),
      url: 'https://www.gazellespc.com',
      siteName: 'Gazelle SPC',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: t('ogAlt'),
        },
      ],
      locale: locale === 'ar' ? 'ar_OM' : 'en_OM',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: t('ogTitle'),
      description: t('ogDescription'),
      site: '@gazelletecho',
      images: ['/og-image.png'],
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#EBF5FF' },
    { media: '(prefers-color-scheme: dark)', color: '#05000A' },
  ],
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Gazelle SPC',
  url: 'https://www.gazellespc.com',
  logo: 'https://www.gazellespc.com/logo.png',
  image: 'https://www.gazellespc.com/logo.png',
  telephone: '+96879223620',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'South Alghubra',
    addressLocality: 'Bousher',
    addressRegion: 'Muscat',
    addressCountry: 'OM'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '23.5859',
    longitude: '58.3816'
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Sunday'
      ],
      opens: '09:00',
      closes: '18:00'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '14:00'
    }
  ],
  areaServed: [
    { "@type": "Country", "name": "OM" },
    { "@type": "Country", "name": "AE" },
    { "@type": "Country", "name": "SA" },
    { "@type": "Country", "name": "QA" },
    { "@type": "Country", "name": "BH" },
    { "@type": "Country", "name": "KW" }
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+96879223620',
    contactType: 'customer service',
    areaServed: ["OM", "AE", "SA", "QA", "BH", "KW"],
    availableLanguage: ["English", "Arabic"]
  },
  sameAs: [
    'https://www.facebook.com/gazelletech.o',
    'https://www.linkedin.com/company/gazelle-business-solutions',
    'https://www.youtube.com/channel/UCWuWQKVwCF1qmm4UdiDwquA',
    'https://x.com/gazelletecho',
    'https://www.instagram.com/gazelletech.om/'
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Applies the stored/system theme before first paint. Kept in the
            server-rendered head so React never renders a <script> on the client
            (React 19 warns about that); `ThemeProvider` only mirrors this state. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(!s||s==='system')?(d?'dark':'light'):s;var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.style.colorScheme=t}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          pt_sans.variable, poppins.variable
        )}
        suppressHydrationWarning
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <QuoteModalProvider>
              <NavigationProvider>
                <SmoothScroll />
                <ScrollProgress />
                <div id="app-container" className="relative flex flex-col min-h-screen">
                  <Header />
                  <main className="relative flex-1 pb-12">{children}</main>
                  <CtaFormSection />
                  <Footer />
                </div>
                <Toaster />
                <CookieConsent />
                <RequestQuoteModalLazy />
                <WhatsappFloat />
                <BottomActionBar />
              </NavigationProvider>
            </QuoteModalProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
