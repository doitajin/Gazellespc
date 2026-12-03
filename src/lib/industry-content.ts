/**
 * Normalises the fourteen `Industries.<slug>` message bundles into one shape.
 *
 * The bundles grew organically and each one is slightly different: some have
 * `hero`, some don't; the "middle" section is called `solutions`,
 * `traceability`, `esg`, `booking`, `openHouse`, …; oil & gas carries five extra
 * groups (`expertise`, `ux`, `knowledge`, `collaboration`) plus two single
 * paragraphs (`investorRelations`, `projectShowcase`). The template only ever
 * sees `IndustryContent`, so a new industry can be added to the message file
 * without touching a component.
 */

export interface IndustryItem {
  title: string;
  description: string;
}

export interface IndustrySection {
  title: string | null;
  subtitle: string | null;
  items: IndustryItem[];
}

export interface IndustryWhyItem extends IndustryItem {
  icon: string;
}

export interface IndustryWhySection {
  title: string | null;
  subtitle: string | null;
  items: IndustryWhyItem[];
}

export interface IndustryNarrative {
  title: string;
  body: string;
}

export interface IndustryGroup {
  id: string;
  title: string;
  subtitle: string | null;
  items: IndustryItem[];
}

export interface IndustryFaqItem {
  question: string;
  answer: string;
}

export interface IndustryContent {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  /** Locale-aware sector tag, e.g. "Upstream / Downstream". */
  tag: string;
  image: string | null;
  hero: { title: string | null; subtitle: string | null };
  narrative: IndustryNarrative[];
  benefits: IndustrySection;
  highlights: IndustryNarrative[];
  features: IndustrySection | null;
  tech: IndustrySection | null;
  whyUs: IndustryWhySection | null;
  extraGroups: IndustryGroup[];
  story: { title: string; paragraph: string } | null;
  cta: { title: string; description: string; button: string } | null;
  faq: { title: string | null; subtitle: string | null; items: IndustryFaqItem[] } | null;
}

/**
 * Industry illustration, keyed by slug. All source files are 616×462 (4:3),
 * so the template caps the rendered width at ~520 px rather than upscaling.
 * `retail-and-fb` has no asset yet — its highlight renders text-only.
 */
const INDUSTRY_IMAGES: Record<string, string> = {
  "oil-and-gas-digital-solutions-muscat": "/images/industries/oil-gas/project.jpg",
  "manufacturing-digital-marketing-muscat": "/images/industries/manufacturing/specs.jpg",
  "logistics-digital-marketing-muscat": "/images/industries/logistics/tracking.jpg",
  "agriculture-digital-marketing-muscat": "/images/industries/agriculture/tech.jpg",
  "tourism-digital-marketing-muscat": "/images/industries/tourism/booking.jpg",
  "mining-and-minerals-digital-solutions-oman": "/images/industries/mining/esg.jpg",
  "construction-digital-marketing-muscat": "/images/industries/construction/portfolio.jpg",
  "financial-services-digital-marketing-muscat": "/images/industries/finance/security.jpg",
  "real-estate-digital-marketing-muscat": "/images/industries/real-estate/tour.jpg",
  "it-digital-marketing-muscat": "/images/industries/digital-services/case-study.jpg",
  "healthcare-digital-marketing-muscat": "/images/industries/healthcare/portal.jpg",
  "cleaning-services-digital-marketing-muscat": "/images/industries/cleaning/booking.jpg",
  "education-digital-marketing-muscat": "/images/industries/education/tour.jpg",
};

/** Keys consumed explicitly below — everything else is treated as an extra block. */
const KNOWN_KEYS = new Set([
  "title",
  "shortDescription",
  "longDescription",
  "seo",
  "seoKeywords",
  "serviceOutputName",
  "hero",
  "keyBenefits",
  "coreFeatures",
  "techSolutions",
  "whyGazelle",
  "story",
  "storyEvidence",
  "faq",
  "cta",
  "customerProblem",
  "coreServices",
]);

type Bundle = Record<string, unknown>;

function asRecord(value: unknown): Bundle | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Bundle;
}

function asString(value: unknown): string {
  if (typeof value !== "string") return "";
  // Several bundles carry HTML entities ("Oil &amp; Gas") — decode once here
  // so no section has to think about it.
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function hasStoryEvidence(value: unknown): boolean {
  const evidence = asRecord(value);
  return Boolean(
    evidence &&
      asString(evidence.sourceUrl) &&
      asString(evidence.measurementPeriod) &&
      asString(evidence.baseline) &&
      asString(evidence.method) &&
      asString(evidence.permissionReference)
  );
}

/** Collects `b1..bN`, `f1..fN`, `s1..sN`, `e1..eN`, … into a flat list. */
function numbered(record: Bundle | null, prefix: string, max = 8): IndustryItem[] {
  if (!record) return [];
  const items: IndustryItem[] = [];
  for (let index = 1; index <= max; index += 1) {
    const entry = asRecord(record[`${prefix}${index}`]);
    if (!entry) continue;
    const title = asString(entry.title);
    const description = asString(entry.description);
    if (title || description) items.push({ title, description });
  }
  return items;
}

function section(
  record: Bundle | null,
  prefix: string,
  max = 8
): IndustrySection | null {
  if (!record) return null;
  const items = numbered(record, prefix, max);
  if (items.length === 0) return null;
  return {
    title: asString(record.title) || null,
    subtitle: asString(record.subtitle) || null,
    items,
  };
}

function faqFrom(record: Bundle | null): IndustryContent["faq"] {
  if (!record) return null;
  const items: IndustryFaqItem[] = [];
  for (let index = 1; index <= 10; index += 1) {
    const question = asString(record[`q${index}`]);
    const answer = asString(record[`a${index}`]);
    if (question) items.push({ question, answer });
  }
  if (items.length === 0) return null;
  return {
    title: asString(record.title) || null,
    subtitle: asString(record.subtitle) || null,
    items,
  };
}

/**
 * Any non-known key is either a single narrative paragraph
 * (`investorRelations`) or a group of numbered items (`expertise`, `ux`).
 * Order follows the message bundle so the document reads the same way the
 * copywriter arranged it.
 */
function collectExtras(bundle: Bundle): {
  highlights: IndustryNarrative[];
  groups: IndustryGroup[];
} {
  const highlights: IndustryNarrative[] = [];
  const groups: IndustryGroup[] = [];

  for (const [key, value] of Object.entries(bundle)) {
    if (KNOWN_KEYS.has(key)) continue;
    const record = asRecord(value);
    if (!record) continue;

    const title = asString(record.title);
    const description = asString(record.description);

    if (title && description) {
      highlights.push({ title, body: description });
      continue;
    }

    // Numbered children are keyed like `e1`, `u3`, `c2` — a single letter plus
    // a digit. Sorting by that number keeps the authored order even if the
    // JSON object order is rewritten.
    const numberedKeys = Object.keys(record)
      .filter((childKey) => /^[a-z]\d+$/.test(childKey))
      .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

    if (numberedKeys.length === 0) continue;

    const items: IndustryItem[] = [];
    for (const childKey of numberedKeys) {
      const entry = asRecord(record[childKey]);
      if (!entry) continue;
      const itemTitle = asString(entry.title);
      const itemDescription = asString(entry.description);
      if (itemTitle || itemDescription) {
        items.push({ title: itemTitle, description: itemDescription });
      }
    }

    if (items.length > 0 && title) {
      groups.push({
        id: `extra-${key}`,
        title,
        subtitle: asString(record.subtitle) || null,
        items,
      });
    }
  }

  return { highlights, groups };
}

export function buildIndustryContent(
  slug: string,
  bundle: Bundle,
  options: { tag?: string } = {}
): IndustryContent {
  const hero = asRecord(bundle.hero);
  const problem = asRecord(bundle.customerProblem);
  const story = asRecord(bundle.story);
  const storyEvidence = bundle.storyEvidence;
  const cta = asRecord(bundle.cta);
  const why = asRecord(bundle.whyGazelle);

  const whyItems: IndustryWhyItem[] = asArray(why?.items).flatMap((entry) => {
    const item = asRecord(entry);
    if (!item) return [];
    const title = asString(item.title);
    if (!title) return [];
    return [
      {
        icon: asString(item.icon),
        title,
        description: asString(item.description),
      },
    ];
  });

  const { highlights, groups } = collectExtras(bundle);

  const narrative: IndustryNarrative[] = [];
  const problemTitle = asString(problem?.title);
  const problemBody = asString(problem?.description);
  if (problemTitle && problemBody) {
    narrative.push({ title: problemTitle, body: problemBody });
  }
  const heroTitle = asString(hero?.title);
  const heroSubtitle = asString(hero?.subtitle);
  if (heroTitle && heroSubtitle) {
    narrative.push({ title: heroTitle, body: heroSubtitle });
  }

  const benefitsRecord = asRecord(bundle.keyBenefits);
  const benefits = section(benefitsRecord, "b") ?? {
    title: null,
    subtitle: null,
    items: [],
  };

  return {
    slug,
    title: asString(bundle.title),
    shortDescription: asString(bundle.shortDescription),
    longDescription: asString(bundle.longDescription),
    tag: options.tag ?? "",
    image: INDUSTRY_IMAGES[slug] ?? null,
    hero: { title: heroTitle || null, subtitle: heroSubtitle || null },
    narrative,
    benefits,
    highlights,
    features: section(asRecord(bundle.coreFeatures), "f"),
    tech: section(asRecord(bundle.techSolutions), "s"),
    whyUs:
      why && whyItems.length > 0
        ? {
            title: asString(why.title) || null,
            subtitle: asString(why.subtitle) || null,
            items: whyItems,
          }
        : null,
    extraGroups: groups,
    story:
      story &&
      asString(story.title) &&
      asString(story.paragraph) &&
      hasStoryEvidence(storyEvidence)
        ? {
            title: asString(story.title),
            paragraph: asString(story.paragraph),
          }
        : null,
    cta:
      cta && asString(cta.title)
        ? {
            title: asString(cta.title),
            description: asString(cta.description),
            button: asString(cta.button),
          }
        : null,
    faq: faqFrom(asRecord(bundle.faq)),
  };
}
