import { clients, type Client } from "@/lib/clients";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { sanitizeTitle } from "@/lib/sanitize-html";
import { getCaseStudyImage } from "@/lib/wordpress";
import type { WpCaseStudy } from "@/lib/wordpress-types";

export interface ShowcaseProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  impact: string;
  tags: string[];
  accent: string;
  href: string;
  partnerHint?: string;
}

export interface ShowcasePartnerItem {
  id: string;
  name: string;
  imageId: string;
  imageUrl: string;
}

export interface ShowcaseTestimonialItem {
  id: number;
  name: string;
  role?: string;
  company?: string;
  content: string;
  rating: number;
  highlight?: string;
}

export const SHOWCASE_ACCENTS = [
  "#5196fe",
  "#7b61ff",
  "#00c8ff",
  "#ff6b2c",
  "#2f7bff",
  "#10b981",
] as const;

export const FALLBACK_CASE_STUDIES: Omit<ShowcaseProjectItem, "id" | "accent" | "href">[] = [
  {
    slug: "quantro-erp",
    title: "Quantro ERP & Digital Portal",
    category: "Enterprise Software",
    excerpt:
      "Enterprise resource planning and multi-branch management system designed for industrial manufacturing and regional distribution across Oman.",
    image: "/images/services/erp.jpg",
    impact: "+180% Process Speed",
    tags: ["Custom ERP", "Multi-Branch", "Next.js", "Muscat"],
    partnerHint: "Smart Energy",
  },
  {
    slug: "al-oruba-international",
    title: "Al-Oruba International Logistics",
    category: "Logistics & Transport",
    excerpt:
      "Bilingual GCC freight portal with real-time cargo visibility, automated customs clearance workflows, and WhatsApp inquiry funnels.",
    image: "/images/services/website-design.jpg",
    impact: "3.4x Faster Inquiries",
    tags: ["Bilingual RTL", "Fleet Tracking", "WhatsApp Desk"],
    partnerHint: "Iqbal",
  },
  {
    slug: "horizon-ats",
    title: "Horizon Talent & Recruitment Hub",
    category: "HR & Recruitment",
    excerpt:
      "High-performance applicant tracking system and bilingual career portal built for GCC enterprise staffing and executive search.",
    image: "/images/services/digital-marketing.jpg",
    impact: "99.8% Uptime",
    tags: ["Applicant Portal", "Cloud Architecture", "Search Engine"],
    partnerHint: "Nexura",
  },
  {
    slug: "omani-heritage-commerce",
    title: "Omani Heritage Storefront",
    category: "Bilingual E-Commerce",
    excerpt:
      "Authentic Arabic and English retail platform engineered with native Thawani and OmanNet Debit checkout plus mobile-first speed.",
    image: "/images/services/ecommerce.jpg",
    impact: "+215% Online Revenue",
    tags: ["Thawani Pay", "OmanNet", "RTL UX"],
    partnerHint: "Summit Apparel",
  },
  {
    slug: "nabta-clinic-mobile",
    title: "Nabta Clinic & WhatsApp Booking",
    category: "Healthcare & Apps",
    excerpt:
      "Seamless appointment platform connecting Muscat patients straight to clinic coordinators via automated WhatsApp triage.",
    image: "/images/services/mobile-dev.jpg",
    impact: "2x Clinic Bookings",
    tags: ["WhatsApp Funnel", "Clinic Desk", "Local SEO"],
    partnerHint: "Total Care",
  },
];

const TAU = Math.PI * 2;

export function computeOrbitalSlotAngle(
  index: number,
  count: number,
  isRtl = false,
): number {
  if (count <= 0) return 0;
  const safeIndex = ((index % count) + count) % count;
  const direction = isRtl ? -1 : 1;
  return (safeIndex / count) * TAU * direction;
}

export function computeShortestAngleDelta(
  currentAngle: number,
  targetAngle: number,
): number {
  let delta = ((targetAngle - currentAngle + Math.PI) % TAU);
  if (delta < 0) delta += TAU;
  return delta - Math.PI;
}

export function getTargetRingRotationForIndex(
  index: number,
  count: number,
  currentAngle: number,
  isRtl = false,
): number {
  if (count <= 0) return currentAngle;
  const slotAngle = computeOrbitalSlotAngle(index, count, isRtl);
  const desiredRingAngle = -slotAngle;
  return currentAngle + computeShortestAngleDelta(currentAngle, desiredRingAngle);
}

export function resolveFrontIndexFromAngle(
  ringAngle: number,
  count: number,
  isRtl = false,
): number {
  if (count <= 0) return 0;
  let bestIndex = 0;
  let bestAbsDelta = Infinity;
  for (let i = 0; i < count; i++) {
    const worldAngle = computeOrbitalSlotAngle(i, count, isRtl) + ringAngle;
    const dist = Math.abs(computeShortestAngleDelta(worldAngle, 0));
    if (dist < bestAbsDelta) {
      bestAbsDelta = dist;
      bestIndex = i;
    }
  }
  return bestIndex;
}

export function normalizeShowcaseProjects(
  caseStudies: WpCaseStudy[] | undefined | null,
  categoryLabel = "Case Study",
): ShowcaseProjectItem[] {
  const hasLiveWp = Array.isArray(caseStudies) && caseStudies.length > 0;

  if (hasLiveWp) {
    return caseStudies.slice(0, 6).map((study, index) => {
      const img = getCaseStudyImage(study);
      const cleanTitle = sanitizeTitle(study.title?.rendered || study.slug);
      const rawExcerpt = study.excerpt?.rendered
        ? study.excerpt.rendered.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
        : "";
      const terms = study._embedded?.["wp:term"]?.[0] || [];
      const firstCategory = terms[0]?.name
        ? sanitizeTitle(terms[0].name)
        : categoryLabel;
      const resolvedTags =
        terms.length > 0
          ? terms.slice(0, 3).map((t) => sanitizeTitle(t.name))
          : ["Bilingual UX", "Next.js Architecture", "GCC Ready"];

      const fallbackMeta = FALLBACK_CASE_STUDIES[index % FALLBACK_CASE_STUDIES.length];

      return {
        id: `wp-${study.id ?? study.slug}`,
        slug: study.slug,
        title: cleanTitle,
        category: firstCategory,
        excerpt:
          rawExcerpt ||
          `Custom bilingual platform & high-conversion digital architecture engineered for ${cleanTitle} in the GCC market.`,
        image: img.src,
        impact: fallbackMeta?.impact || "Verified GCC Delivery",
        tags: resolvedTags,
        accent: SHOWCASE_ACCENTS[index % SHOWCASE_ACCENTS.length],
        href: `/portfolio/${study.slug}`,
      };
    });
  }

  return FALLBACK_CASE_STUDIES.map((study, index) => ({
    ...study,
    id: `fallback-${study.slug}`,
    accent: SHOWCASE_ACCENTS[index % SHOWCASE_ACCENTS.length],
    href: "/portfolio",
  }));
}

export function getValidShowcaseClients(
  sourceClients: Client[] = clients,
): ShowcasePartnerItem[] {
  const imageMap = new Map(PlaceHolderImages.map((img) => [img.id, img.imageUrl]));
  const seenImages = new Set<string>();
  const resolved: ShowcasePartnerItem[] = [];

  for (let i = 0; i < sourceClients.length; i++) {
    const client = sourceClients[i];
    const imageUrl = imageMap.get(client.imageId);
    if (!imageUrl || seenImages.has(client.imageId)) continue;
    seenImages.add(client.imageId);
    resolved.push({
      id: client.imageId,
      name: client.name,
      imageId: client.imageId,
      imageUrl,
    });
  }

  return resolved;
}

export const OMAN_COORDINATES = {
  lat: 23.588,
  lon: 58.3829,
} as const;

export interface GlobeUv {
  u: number;
  v: number;
}

export interface GlobeVector3 {
  x: number;
  y: number;
  z: number;
}

export function globeLatLonToUv(latDeg: number, lonDeg: number): GlobeUv {
  const clampedLat = Math.max(-90, Math.min(90, latDeg));
  const wrappedLon = ((((lonDeg + 180) % 360) + 360) % 360) - 180;
  return {
    u: (wrappedLon + 180) / 360,
    v: (clampedLat + 90) / 180,
  };
}

export function latLonToGlobeVector(
  latDeg: number,
  lonDeg: number,
  radius = 1,
): GlobeVector3 {
  const { u, v } = globeLatLonToUv(latDeg, lonDeg);
  const phi = u * TAU;
  const theta = (1 - v) * Math.PI;
  const sinTheta = Math.sin(theta);

  return {
    x: -radius * Math.cos(phi) * sinTheta,
    y: radius * Math.cos(theta),
    z: radius * Math.sin(phi) * sinTheta,
  };
}

export function getGlobeTargetYawForLon(lonDeg: number): number {
  const { u } = globeLatLonToUv(0, lonDeg);
  const phi = u * TAU;
  return computeShortestAngleDelta(0, Math.PI / 2 - phi);
}

