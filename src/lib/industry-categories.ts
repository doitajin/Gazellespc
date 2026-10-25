/**
 * Shared sector categorization for the industries index page and the homepage
 * industries section. Kept in one place so the two never drift apart.
 */

export type IndustryCategoryId =
  | "all"
  | "energy-industry"
  | "commerce-lifestyle"
  | "tech-finance"
  | "health-education";

export interface IndustryCategoryMeta {
  category: Exclude<IndustryCategoryId, "all">;
  tagEn: string;
  tagAr: string;
}

export const INDUSTRY_METADATA: Record<string, IndustryCategoryMeta> = {
  "oil-and-gas-digital-solutions-muscat": {
    category: "energy-industry",
    tagEn: "Upstream / Downstream",
    tagAr: "التنقيب والإنتاج",
  },
  "manufacturing-digital-marketing-muscat": {
    category: "energy-industry",
    tagEn: "Industry 4.0 & ERP",
    tagAr: "المصانع والأنظمة الذكية",
  },
  "logistics-digital-marketing-muscat": {
    category: "commerce-lifestyle",
    tagEn: "Supply Chain & Tracking",
    tagAr: "سلاسل الإمداد والتتبع",
  },
  "agriculture-digital-marketing-muscat": {
    category: "health-education",
    tagEn: "AgriTech & Cold Chain",
    tagAr: "التقنيات الزراعية",
  },
  "tourism-digital-marketing-muscat": {
    category: "commerce-lifestyle",
    tagEn: "Experiential & Booking",
    tagAr: "حجوزات وتجارب سياحية",
  },
  "energy-digital-marketing-muscat": {
    category: "energy-industry",
    tagEn: "Mining & Natural Assets",
    tagAr: "التعدين والموارد الطبيعية",
  },
  "construction-digital-marketing-muscat": {
    category: "energy-industry",
    tagEn: "Tenders & Infrastructure",
    tagAr: "المناقصات والبنية التحتية",
  },
  "financial-services-digital-marketing-muscat": {
    category: "tech-finance",
    tagEn: "FinTech & Banking UX",
    tagAr: "التقنية المالية والمصرفية",
  },
  "retail-and-fb-digital-marketing-muscat": {
    category: "commerce-lifestyle",
    tagEn: "Omnichannel & WhatsApp",
    tagAr: "متاجر وقنوات بيع متعددة",
  },
  "real-estate-digital-marketing-muscat": {
    category: "commerce-lifestyle",
    tagEn: "Virtual Portals & Leads",
    tagAr: "بوابات عقارية وجولات افتراضية",
  },
  "it-digital-marketing-muscat": {
    category: "tech-finance",
    tagEn: "B2B SaaS & Telecom",
    tagAr: "البرمجيات والاتصالات",
  },
  "healthcare-digital-marketing-muscat": {
    category: "health-education",
    tagEn: "Patient Care & Compliance",
    tagAr: "الرعاية الصحية والامتثال",
  },
  "cleaning-services-digital-marketing-muscat": {
    category: "tech-finance",
    tagEn: "Booking Engines & Dispatch",
    tagAr: "محركات الحجز والجدولة",
  },
  "education-digital-marketing-muscat": {
    category: "health-education",
    tagEn: "E-Learning & Portals",
    tagAr: "التعليم الرقمي والمنصات",
  },
};

export const INDUSTRY_CATEGORY_IDS: IndustryCategoryId[] = [
  "all",
  "energy-industry",
  "commerce-lifestyle",
  "tech-finance",
  "health-education",
];

export function isIndustryCategoryId(value: string | null): value is IndustryCategoryId {
  return value !== null && (INDUSTRY_CATEGORY_IDS as string[]).includes(value);
}
