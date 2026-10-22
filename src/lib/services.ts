import { LuPalette, LuLayoutTemplate, LuMegaphone, LuThumbsUp, LuShoppingCart, LuGauge, LuZap, LuBrainCircuit, LuShieldCheck, LuSmartphone, LuDatabase, LuCpu, LuSearch, LuChartLine } from "react-icons/lu";
import { WordpressIcon } from "@/components/icons";

export interface Service {
  slug: string;
  arabicSlug: string;
  componentKey: string;
  imageId: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  imageUrl: string;
}

export const services: Service[] = [
  {
    slug: "branding-agency-muscat",
    arabicSlug: "وكالة-العلامات-التجارية-مسقط",
    componentKey: "branding",
    imageId: "service-branding",
    icon: LuPalette,
    imageUrl: "/images/services/branding-designs.jpg",
  },
  {
    slug: "web-design-company-muscat",
    arabicSlug: "شركة-تصميم-مواقع-مسقط",
    componentKey: "websiteDesign",
    imageId: "service-web-design",
    icon: LuLayoutTemplate,
    imageUrl: "/images/services/website-design.jpg",
  },
  {
    slug: "digital-marketing-agency-muscat",
    arabicSlug: "وكالة-تسويق-رقمي-مسقط",
    componentKey: "digitalMarketing",
    imageId: "service-marketing",
    icon: LuMegaphone,
    imageUrl: "/images/services/digital-marketing.jpg",
  },
  {
    slug: "social-media-management-muscat",
    arabicSlug: "إدارة-منصات-التواصل-مسقط",
    componentKey: "socialMedia",
    imageId: "service-social",
    icon: LuThumbsUp,
    imageUrl: "/images/services/social-media-optimization.jpg",
  },
  {
    slug: "ecommerce-development-muscat",
    arabicSlug: "تطوير-متجر-إلكتروني-مسقط",
    componentKey: "ecommerce",
    imageId: "service-ecommerce",
    icon: LuShoppingCart,
    imageUrl: "/images/services/ecommerce.jpg",
  },
  {
    slug: "wordpress-development-muscat",
    arabicSlug: "تطوير-ووردبريس-مسقط",
    componentKey: "wordpressDev",
    imageId: "service-wordpress",
    icon: WordpressIcon,
    imageUrl: "/images/services/wordpress.jpg",
  },
  {
    slug: "wordpress-optimization-muscat",
    arabicSlug: "تحسين-ووردبريس-مسقط",
    componentKey: "wordpressOpt",
    imageId: "service-wp-opt",
    icon: LuGauge,
    imageUrl: "/images/services/wp-optimization.jpg",
  },
  {
    slug: "website-speed-optimization-muscat",
    arabicSlug: "تحسين-سرعة-الموقع-مسقط",
    componentKey: "pagespeed",
    imageId: "service-pagespeed",
    icon: LuZap,
    imageUrl: "/images/services/pagespeed.jpg",
  },
  {
    slug: "ai-solutions-muscat",
    arabicSlug: "حلول-ذكاء-اصطناعي-مسقط",
    componentKey: "ai",
    imageId: "service-ai",
    icon: LuBrainCircuit,
    imageUrl: "/images/services/ai-solutions.jpg",
  },
  {
    slug: "cybersecurity-muscat",
    arabicSlug: "أمن-سيبراني-مسقط",
    componentKey: "cybersecurity",
    imageId: "service-cyber",
    icon: LuShieldCheck,
    imageUrl: "/images/services/cybersecurity.jpg",
  },
  {
    slug: "mobile-app-development-muscat",
    arabicSlug: "تطوير-تطبيقات-جوال-مسقط",
    componentKey: "mobileApp",
    imageId: "service-mobile",
    icon: LuSmartphone,
    imageUrl: "/images/services/mobile-dev.jpg",
  },
   {
    slug: "erp-solutions-muscat",
    arabicSlug: "حلول-erp-مسقط",
    componentKey: "erp",
    imageId: "service-erp",
    icon: LuDatabase,
    imageUrl: "/images/services/erp.jpg",
  },
   {
    slug: "seo-company-oman",
    arabicSlug: "شركة-seo-في-عمان",
    componentKey: "seo",
    imageId: "service-marketing-seo",
    icon: LuSearch,
    imageUrl: "/images/services/wp-optimization.jpg",
  },
  {
    slug: "erpnext-oman",
    arabicSlug: "erpnext-في-عمان",
    componentKey: "erpNext",
    imageId: "service-erp",
    icon: LuChartLine,
    imageUrl: "/images/services/erp.jpg",
  },
  {
    slug: "digital-marketing-oman",
    arabicSlug: "التسويق-الرقمي-في-عمان",
    componentKey: "digitalMarketingOman",
    imageId: "service-marketing",
    icon: LuMegaphone,
    imageUrl: "/images/services/digital-marketing.jpg",
  },
  {
    slug: "web-design-company-oman",
    arabicSlug: "شركة-تصميم-مواقع-عمان",
    componentKey: "webDesignOman",
    imageId: "service-web-design-custom",
    icon: LuLayoutTemplate,
    imageUrl: "/images/services/website-design.jpg",
  },
  {
    slug: "medusa-js-ecommerce-oman",
    arabicSlug: "ميدوسا-تجارة-إلكترونية-عمان",
    componentKey: "medusaJs",
    imageId: "service-ecommerce",
    icon: LuShoppingCart,
    imageUrl: "/images/services/ecommerce.jpg",
  }
];

