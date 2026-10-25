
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
import { getMessages, setRequestLocale } from 'next-intl/server';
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
  return {
    metadataBase: new URL('https://www.gazellespc.com'),
    title: {
      default: 'Top Digital Agency in Oman | Web Design & Marketing | Gazelle',
      template: '%s | Gazelle SPC',
    },
    description: 'Gazelle is a leading web design and digital marketing agency in Muscat, Oman. We offer expert SEO, branding, and custom software solutions to grow your business.',
    keywords: [
      // English Keywords
      'Web Design Oman', 'Digital Marketing Muscat', 'SEO services Oman', 'Branding company Oman', 'E-commerce development Oman', 'Mobile App Development Oman', 'Next.js developer Oman',
      'Website design company', 'Electronic website design', 'Website design and development', 'Website design services',
      'Professional website design', 'Affordable website design', 'Arabic website design', 'Website design consulting',
      'Responsive website design', 'E-commerce website design', 'Website design companies in Muscat', 'Website design companies in Dubai',
      'E-commerce development', 'Online store design', 'E-commerce solutions', 'Online store programming', 'Create an online store',
      'E-commerce platforms', 'Design a store in Arabic', 'Multilingual e-commerce stores',
      // Arabic Keywords
      'شركة تصميم مواقع', 'تصميم مواقع إلكترونية', 'تصميم وتطوير مواقع', 'خدمات تصميم مواقع',
      'تصميم مواقع احترافية', 'تصميم مواقع بأسعار معقولة', 'تصميم مواقع عربية', 'استشارات تصميم مواقع',
      'تصميم مواقع متجاوبة', 'تصميم مواقع التجارة الإلكترونية', 'شركات تصميم مواقع في مسqط', 'شركات تصميم مواقع في دبي',
      'تطوير المتاجر الإلكترونية', 'تصميم مواقع تسوق', 'حلول التجارة الإلكترونية', 'برمجة متجر إلكتروني', 'إنشاء متجر أونلاين',
      'منصات التجارة الإلكترونية', 'تصميم متجر باللغة العربية', 'متاجر إلكترونية متعددة اللغات'
    ],
    alternates: {
      canonical: `/${locale}`,
      languages: {
        'en': '/en',
        'ar': '/ar',
        'x-default': '/en',
      },
    },
    openGraph: {
      title: 'Gazelle SPC | Leading Digital Agency in Oman',
      description: 'Expert web design, digital marketing, and software solutions in Muscat, Oman.',
      url: 'https://www.gazellespc.com',
      siteName: 'Gazelle SPC',
      images: [
        {
          url: '/og-image.png', // need to check if this exists or generate one
          width: 1200,
          height: 630,
          alt: 'Gazelle SPC - Digital Agency Oman',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Gazelle SPC | Leading Digital Agency in Oman',
      description: 'Expert web design, digital marketing, and software solutions in Muscat, Oman.',
      site: '@gazelleoman',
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
                  <main className="relative flex-1 pb-20">{children}</main>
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
