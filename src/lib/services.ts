
import type { LucideIcon } from "lucide-react";
import { Palette, LayoutTemplate, Megaphone, ThumbsUp, ShoppingCart, Gauge, Zap, BrainCircuit, ShieldCheck, Smartphone, Database, Cpu } from "lucide-react";
import { WordpressIcon } from "@/components/icons";

export interface Service {
  slug: string;
  arabicSlug: string;
  componentKey: string;
  imageId: string; // Add imageId to the service interface
  icon: LucideIcon | React.FC<React.SVGProps<SVGSVGElement>>;
  imageUrl: string;
}

export const services: Service[] = [
  {
    slug: "branding-agency-muscat",
    arabicSlug: "وكالة-العلامات-التجارية-مسقط",
    componentKey: "branding",
    imageId: "service-branding",
    icon: Palette,
    imageUrl: "/images/services/branding-designs.jpg",
  },
  {
    slug: "web-design-company-muscat",
    arabicSlug: "شركة-تصميم-مواقع-مسقط",
    componentKey: "websiteDesign",
    imageId: "service-web-design",
    icon: LayoutTemplate,
    imageUrl: "/images/services/website-design.jpg",
  },
  {
    slug: "digital-marketing-agency-muscat",
    arabicSlug: "وكالة-تسويق-رقمي-مسقط",
    componentKey: "digitalMarketing",
    imageId: "service-marketing",
    icon: Megaphone,
    imageUrl: "/images/services/digital-marketing.jpg",
  },
  {
    slug: "social-media-management-muscat",
    arabicSlug: "إدارة-منصات-التواصل-مسقط",
    componentKey: "socialMedia",
    imageId: "service-social",
    icon: ThumbsUp,
    imageUrl: "/images/services/social-media-optimization.jpg",
  },
  {
    slug: "ecommerce-development-muscat",
    arabicSlug: "تطوير-متجر-إلكتروني-مسقط",
    componentKey: "ecommerce",
    imageId: "service-ecommerce",
    icon: ShoppingCart,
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
    icon: Gauge,
    imageUrl: "/images/services/wp-optimization.jpg",
  },
  {
    slug: "website-speed-optimization-muscat",
    arabicSlug: "تحسين-سرعة-الموقع-مسقط",
    componentKey: "pagespeed",
    imageId: "service-pagespeed",
    icon: Zap,
    imageUrl: "/images/services/pagespeed.jpg",
  },
  {
    slug: "ai-solutions-muscat",
    arabicSlug: "حلول-ذكاء-اصطناعي-مسقط",
    componentKey: "ai",
    imageId: "service-ai",
    icon: BrainCircuit,
    imageUrl: "/images/services/ai-solutions.jpg",
  },
  {
    slug: "cybersecurity-muscat",
    arabicSlug: "أمن-سيبراني-مسقط",
    componentKey: "cybersecurity",
    imageId: "service-cyber",
    icon: ShieldCheck,
    imageUrl: "/images/services/cybersecurity.jpg",
  },
  {
    slug: "mobile-app-development-muscat",
    arabicSlug: "تطوير-تطبيقات-جوال-مسقط",
    componentKey: "mobileApp",
    imageId: "service-mobile",
    icon: Smartphone,
    imageUrl: "/images/services/mobile-dev.jpg",
  },
  {
    slug: "erp-solutions-muscat",
    arabicSlug: "حلول-erp-مسقط",
    componentKey: "erp",
    imageId: "service-erp",
    icon: Database,
    imageUrl: "/images/services/erp.jpg",
  }
];

