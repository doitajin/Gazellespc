
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import createNextIntlPlugin from 'next-intl/plugin';

const __dirname = dirname(fileURLToPath(import.meta.url));

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  allowedDevOrigins: [
    'ais-dev-g2lc5gls3easb5rbobqg4o-1027603041069.europe-west2.run.app',
    '*.europe-west2.run.app',
    '*.run.app',
    'localhost',
    '127.0.0.1',
  ],
  turbopack: {
    root: __dirname,
  },

  // Tree-shake icon libraries and other barrels: only imported icons ship.
  experimental: {
    optimizePackageImports: ['lucide-react', 'react-icons/lu', 'react-icons/fi', 'react-icons/si', 'date-fns'],
  },
  
  async redirects() {
    return [
      { source: '/:locale/services/branding-designs-oman', destination: '/:locale/services/branding-agency-muscat', permanent: true },
      { source: '/:locale/services/website-design-muscat', destination: '/:locale/services/web-design-company-muscat', permanent: true },
      { source: '/en/services/digital-marketing-agency-muscat', destination: '/en/services/digital-marketing-oman', permanent: true },
      { source: '/ar/services/%D9%88%D9%83%D8%A7%D9%84%D8%A9-%D8%AA%D8%B3%D9%88%D9%8A%D9%82-%D8%B1%D9%82%D9%85%D9%8A-%D9%85%D8%B3%D9%82%D8%B7', destination: '/ar/services/%D8%A7%D9%84%D8%AA%D8%B3%D9%88%D9%8A%D9%82-%D8%A7%D9%84%D8%B1%D9%82%D9%85%D9%8A-%D9%81%D9%8A-%D8%B9%D9%85%D8%A7%D9%86', permanent: true },
      { source: '/:locale/services/social-media-optimization-oman', destination: '/:locale/services/social-media-management-muscat', permanent: true },
      { source: '/:locale/services/ecommerce-development-oman', destination: '/:locale/services/ecommerce-development-muscat', permanent: true },
      { source: '/:locale/services/wordpress-development-oman', destination: '/:locale/services/wordpress-development-muscat', permanent: true },
      { source: '/:locale/services/website-speed-optimization-oman', destination: '/:locale/services/website-speed-optimization-muscat', permanent: true },
      { source: '/:locale/services/ai-solutions-oman', destination: '/:locale/services/ai-solutions-muscat', permanent: true },
      { source: '/:locale/services/cybersecurity', destination: '/:locale/services/cybersecurity-muscat', permanent: true },
      { source: '/:locale/services/mobile-app-development-oman', destination: '/:locale/services/mobile-app-development-muscat', permanent: true },
      { source: '/:locale/services/erp-solutions-oman', destination: '/:locale/services/erp-solutions-muscat', permanent: true },
      { source: '/:locale/industries/oil-and-gas', destination: '/:locale/industries/oil-and-gas-digital-solutions-muscat', permanent: true },
      { source: '/:locale/industries/manufacturing', destination: '/:locale/industries/manufacturing-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/transportation-and-logistics', destination: '/:locale/industries/logistics-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/agriculture-and-fisheries', destination: '/:locale/industries/agriculture-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/tourism', destination: '/:locale/industries/tourism-digital-marketing-muscat', permanent: true },
      { source: '/en/industries/energy-and-mining', destination: '/en/industries/mining-and-minerals-digital-solutions-oman', permanent: true },
      { source: '/ar/industries/energy-and-mining', destination: '/ar/industries/%D8%AD%D9%84%D9%88%D9%84-%D8%B1%D9%82%D9%85%D9%8A%D8%A9-%D9%84%D9%84%D8%AA%D8%B9%D8%AF%D9%8A%D9%86-%D9%88%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%AF%D9%86-%D8%B9%D9%85%D8%A7%D9%86', permanent: true },
      { source: '/en/industries/energy-digital-marketing-muscat', destination: '/en/industries/mining-and-minerals-digital-solutions-oman', permanent: true },
      { source: '/ar/industries/%D8%AA%D8%B3%D9%88%D9%8A%D9%82-%D8%B1%D9%82%D9%85%D9%8A-%D8%B7%D8%A7%D9%82%D8%A9-%D9%85%D8%B3%D9%82%D8%B7', destination: '/ar/industries/%D8%AD%D9%84%D9%88%D9%84-%D8%B1%D9%82%D9%85%D9%8A%D8%A9-%D9%84%D9%84%D8%AA%D8%B9%D8%AF%D9%8A%D9%86-%D9%88%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D8%AF%D9%86-%D8%B9%D9%85%D8%A7%D9%86', permanent: true },
      { source: '/:locale/industries/construction', destination: '/:locale/industries/construction-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/financial-services', destination: '/:locale/industries/financial-services-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/telecommunications', destination: '/:locale/industries/it-digital-marketing-muscat', permanent: true },
      { source: '/en/industries/telecommunications-digital-marketing-muscat', destination: '/en/industries/it-digital-marketing-muscat', permanent: true },
      { source: '/ar/industries/%D8%AA%D8%B3%D9%88%D9%8A%D9%82-%D8%B1%D9%82%D9%85%D9%8A-%D8%A7%D8%AA%D8%B5%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B3%D9%82%D8%B7', destination: '/ar/industries/%D8%AA%D8%B3%D9%88%D9%8A%D9%82-%D8%B1%D9%82%D9%85%D9%8A-%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7-%D9%85%D8%B3%D9%82%D8%B7', permanent: true },
      { source: '/:locale/industries/real-estate', destination: '/:locale/industries/real-estate-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/information-technology', destination: '/:locale/industries/it-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/healthcare-sector', destination: '/:locale/industries/healthcare-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/cleaning', destination: '/:locale/industries/cleaning-services-digital-marketing-muscat', permanent: true },
      { source: '/:locale/industries/education-sector', destination: '/:locale/industries/education-digital-marketing-muscat', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Permissions-Policy',
            value: 'clipboard-write=(self)',
          },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: false,
  },

  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; frame-src 'none'; object-src 'none';",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.gazellespc.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.gazelletech.om',
        port: '',
        pathname: '/**',
      }
    ],
  },
};

export default withNextIntl(nextConfig);
