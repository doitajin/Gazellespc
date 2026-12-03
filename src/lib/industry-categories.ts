/**
 * Shared sector categorization for the industries index page and the homepage
 * industries section. Kept in one place so the two never drift apart.
 *
 * Only the category bucket lives here — the visible sector tag is localized and
 * therefore lives in the message bundles under `Industries.tags.<slug>`.
 */

export type IndustryCategoryId =
  | "all"
  | "energy-industry"
  | "commerce-lifestyle"
  | "tech-finance"
  | "health-education";

export interface IndustryCategoryMeta {
  category: Exclude<IndustryCategoryId, "all">;
}

export const INDUSTRY_METADATA: Record<string, IndustryCategoryMeta> = {
  "oil-and-gas-digital-solutions-muscat": { category: "energy-industry" },
  "manufacturing-digital-marketing-muscat": { category: "energy-industry" },
  "logistics-digital-marketing-muscat": { category: "commerce-lifestyle" },
  "agriculture-digital-marketing-muscat": { category: "health-education" },
  "tourism-digital-marketing-muscat": { category: "commerce-lifestyle" },
  "mining-and-minerals-digital-solutions-oman": { category: "energy-industry" },
  "construction-digital-marketing-muscat": { category: "energy-industry" },
  "financial-services-digital-marketing-muscat": { category: "tech-finance" },
  "retail-and-fb-digital-marketing-muscat": { category: "commerce-lifestyle" },
  "real-estate-digital-marketing-muscat": { category: "commerce-lifestyle" },
  "it-digital-marketing-muscat": { category: "tech-finance" },
  "healthcare-digital-marketing-muscat": { category: "health-education" },
  "cleaning-services-digital-marketing-muscat": { category: "tech-finance" },
  "education-digital-marketing-muscat": { category: "health-education" },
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
