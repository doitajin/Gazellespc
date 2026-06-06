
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
    slug: "branding-designs-oman",
    arabicSlug: "تصميم-العلامة-التجارية-عمان",
    componentKey: "branding",
    imageId: "service-branding",
    icon: Palette,
    imageUrl: "/images/services/branding-designs.jpg",
  },
  {
    slug: "website-design-muscat",
    arabicSlug: "تصميم-المواقع-مسقط",
    componentKey: "websiteDesign",
    imageId: "service-web-design",
    icon: LayoutTemplate,
    imageUrl: "/images/services/website-design.jpg",
  },
  {
    slug: "digital-marketing-oman",
    arabicSlug: "التسويق-الرقمي-عمان",
    componentKey: "digitalMarketing",
    imageId: "service-marketing",
    icon: Megaphone,
    imageUrl: "/images/services/digital-marketing.jpg",
  },
  {
    slug: "social-media-optimization-oman",
    arabicSlug: "تحسين-وسائل-التواصل-الاجتماعي-عمان",
    componentKey: "socialMedia",
    imageId: "service-social",
    icon: ThumbsUp,
    imageUrl: "/images/services/social-media-optimization.jpg",
  },
  {
    slug: "ecommerce-development-oman",
    arabicSlug: "تطوير-التجارة-الإلكترونية-عمان",
    componentKey: "ecommerce",
    imageId: "service-ecommerce",
    icon: ShoppingCart,
    imageUrl: "/images/services/ecommerce.jpg",
  },
  {
    slug: "wordpress-development-oman",
    arabicSlug: "تطوير-ووردبريس-عمان",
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
    slug: "website-speed-optimization-oman",
    arabicSlug: "تحسين-سرعة-الموقع-عمان",
    componentKey: "pagespeed",
    imageId: "service-pagespeed",
    icon: Zap,
    imageUrl: "/images/services/pagespeed.jpg",
  },
  {
    slug: "ai-solutions-oman",
    arabicSlug: "الذكاء-الاصطناعي-عمان",
    componentKey: "ai",
    imageId: "service-ai",
    icon: BrainCircuit,
    imageUrl: "/images/services/ai-solutions.jpg",
  },
  {
    slug: "cybersecurity",
    arabicSlug: "خدمات-الأمن-السيبراني-عمان",
    componentKey: "cybersecurity",
    imageId: "service-cyber",
    icon: ShieldCheck,
    imageUrl: "/images/services/cybersecurity.jpg",
  },
  {
    slug: "mobile-app-development-oman",
    arabicSlug: "تطوير-تطبيقات-الجوال-عمان",
    componentKey: "mobileApp",
    imageId: "service-mobile",
    icon: Smartphone,
    imageUrl: "/images/services/mobile-dev.jpg",
  },
  {
    slug: "erp-solutions-oman",
    arabicSlug: "حلول-تخطيط-الموارد-عمان",
    componentKey: "erp",
    imageId: "service-erp",
    icon: Database,
    imageUrl: "/images/services/erp.jpg",
  }
];

