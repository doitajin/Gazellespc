/**
 * Shared service categorization for the desktop mega menu and categorized
 * mobile navigation drawer. Kept in one place so item groupings and counts
 * remain synchronized with `src/lib/services.ts`.
 */

export type ServiceCategoryId =
  | "all"
  | "platforms-commerce"
  | "growth-brand"
  | "ai-enterprise-speed";

export interface ServiceCategoryMeta {
  category: Exclude<ServiceCategoryId, "all">;
}

export const SERVICE_METADATA: Record<string, ServiceCategoryMeta> = {
  "branding-agency-muscat": { category: "growth-brand" },
  "web-design-company-muscat": { category: "platforms-commerce" },
  "social-media-management-muscat": { category: "growth-brand" },
  "ecommerce-development-muscat": { category: "platforms-commerce" },
  "wordpress-development-muscat": { category: "platforms-commerce" },
  "wordpress-optimization-muscat": { category: "ai-enterprise-speed" },
  "website-speed-optimization-muscat": { category: "ai-enterprise-speed" },
  "ai-solutions-muscat": { category: "ai-enterprise-speed" },
  "cybersecurity-muscat": { category: "ai-enterprise-speed" },
  "mobile-app-development-muscat": { category: "platforms-commerce" },
  "erp-solutions-muscat": { category: "ai-enterprise-speed" },
  "seo-company-oman": { category: "growth-brand" },
  "erpnext-oman": { category: "ai-enterprise-speed" },
  "digital-marketing-oman": { category: "growth-brand" },
  "web-design-company-oman": { category: "platforms-commerce" },
  "medusa-js-ecommerce-oman": { category: "platforms-commerce" },
};

export const SERVICE_CATEGORY_IDS: ServiceCategoryId[] = [
  "all",
  "platforms-commerce",
  "growth-brand",
  "ai-enterprise-speed",
];

export function isServiceCategoryId(value: string | null): value is ServiceCategoryId {
  return value !== null && (SERVICE_CATEGORY_IDS as string[]).includes(value);
}
