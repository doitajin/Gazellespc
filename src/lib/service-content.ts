import serviceMetrics from './metrics/serviceMetrics.json';

/**
 * Normalises the two (actually six) i18n shapes used across
 * `Services.<slug>` into a single `ServiceContent` contract, so one template
 * can render every service page.
 *
 * Shapes in the wild:
 *   1. `coreServices` / `designServices`  -> { sN: { title, description | items } }
 *   2. `keyFeatures` / `keyBenefits`      -> { fN: "flat string" }
 *   3. `modules`                          -> { mN: { title, description } }
 *   4. `benefits`                         -> { bN: { value, label } }   (metrics, not features)
 *   5. branding groups                    -> { title, description, items }
 *   6. generic five                       -> { items: [{ title, description }] }
 *
 * Nothing here invents copy: every string comes from the message bundle.
 */

export type Capability = {
  title: string;
  description?: string;
  bullets?: string[];
};

export type CapabilityGroup = {
  title: string;
  subtitle?: string;
  items: Capability[];
  /** `cards` = detailed grid, `list` = compact two-column rows, `chips` = pill row. */
  variant: 'cards' | 'list' | 'chips';
};

export type MetricGroup = {
  title: string;
  items: { value: string; label: string }[];
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export type FaqItem = { question: string; answer: string };
export type Differentiator = { title: string; description: string };

export type ServiceContent = {
  slug: string;
  title: string;
  badge: string;
  shortDescription: string;
  problem: { title: string; description: string } | null;
  approach: { title: string; body: string } | null;
  capabilityGroups: CapabilityGroup[];
  metricGroups: MetricGroup[];
  story: { title: string; paragraph: string } | null;
  differentiators: { title: string; subtitle: string | null; items: Differentiator[] } | null;
  industries: { title: string; subtitle: string | null; items: string[] } | null;
  process: { title: string; subtitle: string | null; steps: ProcessStep[] } | null;
  faq: { title: string; subtitle: string | null; items: FaqItem[] } | null;
};

/** The slice of next-intl's translator this module needs. */
export type ServiceTranslator = {
  (key: string): string;
  has: (key: string) => boolean;
  raw: (key: string) => unknown;
};

/** Unit words used to localise the English-only timelines in `serviceMetrics.json`. */
export type DurationLabels = {
  ongoing: string;
  weeks: string;
  months: string;
};

/** Generic strings the normaliser needs when the bundle has no heading of its own. */
export type ContentLabels = {
  approachTitle: string;
  capabilitiesTitle: string;
  metricsTitle: string;
  metricLabels: {
    successRate: string;
    timeline: string;
    retention: string;
    roi: string;
  };
  duration: DurationLabels;
};

/**
 * Group keys in render order. Richer, bulleted groups come first so they win
 * the dedupe pass and land in the card grid; flat label lists come last and
 * get merged into a single chip row.
 */
const GROUP_KEYS = [
  'designServices',
  'marketingServices',
  'coreServices',
  'modules',
  'keyBenefits',
  'logo',
  'graphicDesign',
  'strategy',
  'collateral',
  'styleGuide',
  'otherServices',
  'keyFeatures',
] as const;

/**
 * `&amp;` survives in a few message strings (e.g. "Construction &amp; Real
 * Estate"); the previous page decoded it ad hoc for the title only.
 */
const decodeEntities = (value: string) => value.replace(/&amp;/g, '&');

const asString = (value: unknown): string | undefined => {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? decodeEntities(trimmed) : undefined;
};

const asRecord = (value: unknown): Record<string, unknown> | undefined =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : undefined;

/** Result data is displayable only with a source, period, baseline and method. */
function hasMeasurementEvidence(value: unknown): boolean {
  const evidence = asRecord(value);
  return Boolean(
    asString(evidence?.sourceUrl) &&
    asString(evidence?.measurementPeriod) &&
    asString(evidence?.baseline) &&
    asString(evidence?.method)
  );
}

/** Case stories also need an explicit reference confirming publication permission. */
function hasStoryEvidence(value: unknown): boolean {
  const evidence = asRecord(value);
  return hasMeasurementEvidence(value) && Boolean(asString(evidence?.permissionReference));
}

/** `t.raw` throws (or warns loudly) on a missing key; probe with `has` first. */
function read(t: ServiceTranslator, key: string): unknown {
  try {
    if (typeof t.has === 'function' && !t.has(key)) return undefined;
    return t.raw(key);
  } catch {
    return undefined;
  }
}

/**
 * Pull `s1..s12`, `b1..b6`, `step1..step6`, `q1..q5` … out of a record in
 * numeric order (so `s10` sorts after `s9`, which a plain key sort gets wrong).
 */
function numberedEntries(record: Record<string, unknown>): unknown[] {
  return Object.entries(record)
    .filter(([key]) => /^[a-z]+\d+$/i.test(key))
    .sort(([a], [b]) => {
      const na = Number.parseInt(a.replace(/\D/g, ''), 10);
      const nb = Number.parseInt(b.replace(/\D/g, ''), 10);
      return na - nb;
    })
    .map(([, value]) => value);
}

function toCapability(value: unknown): Capability | null {
  const flat = asString(value);
  if (flat) return { title: flat };

  const record = asRecord(value);
  if (!record) return null;

  const title = asString(record.title);
  if (!title) return null;

  const bulletsRecord = asRecord(record.items);
  const bullets = bulletsRecord
    ? numberedEntries(bulletsRecord)
        .map(asString)
        .filter((item): item is string => Boolean(item))
    : [];

  return {
    title,
    description: asString(record.description),
    bullets: bullets.length > 0 ? bullets : undefined,
  };
}

function buildCapabilityGroups(
  t: ServiceTranslator,
  labels: ContentLabels
): CapabilityGroup[] {
  const seenTitles = new Set<string>();
  const groups: CapabilityGroup[] = [];

  for (const key of GROUP_KEYS) {
    const record = asRecord(read(t, key));
    if (!record) continue;

    const source = Array.isArray(record.items) ? record.items : numberedEntries(record);
    const items: Capability[] = [];

    for (const raw of source) {
      const capability = toCapability(raw);
      if (!capability) continue;
      // Several services repeat the same service line across two groups
      // (digital-marketing lists SEO under both marketingServices and
      // coreServices). Keep the first — richest — occurrence only.
      const fingerprint = capability.title.toLowerCase();
      if (seenTitles.has(fingerprint)) continue;
      seenTitles.add(fingerprint);
      items.push(capability);
    }

    if (items.length === 0) continue;

    const detailed = items.some((item) => item.description || item.bullets);
    const variant: CapabilityGroup['variant'] = !detailed
      ? 'chips'
      : items.length <= 9
        ? 'cards'
        : 'list';

    groups.push({
      title: asString(record.title) ?? labels.capabilitiesTitle,
      subtitle: asString(record.subtitle),
      items,
      variant,
    });
  }

  // Only the first detailed group keeps the card treatment; later ones drop to
  // compact rows so a 3-group service doesn't turn into three card walls.
  let cardGroupSeen = false;
  for (const group of groups) {
    if (group.variant === 'cards') {
      if (cardGroupSeen) group.variant = 'list';
      else cardGroupSeen = true;
    }
  }

  // Merge every chip group into a single pill row at the end.
  const chipGroups = groups.filter((group) => group.variant === 'chips');
  if (chipGroups.length > 1) {
    const merged: CapabilityGroup = {
      title: chipGroups[0].title,
      subtitle: chipGroups[0].subtitle,
      items: chipGroups.flatMap((group) => group.items),
      variant: 'chips',
    };
    const rest = groups.filter((group) => group.variant !== 'chips');
    return [...rest, merged];
  }

  return groups;
}

/** Only append a unit when the value is bare — `3.1x` must not become `3.1xx`. */
function formatMetricValue(value: unknown, unit: string): string {
  if (value === null || value === undefined) return '';
  const text = String(value);
  if (!unit) return text;
  return /^\d+(?:\.\d+)?$/.test(text) ? `${text}${unit}` : text;
}

/**
 * `serviceMetrics.json` stores timelines in English only ("6-8 weeks",
 * "Ongoing"). Every value in that field follows one of three patterns, so the
 * unit words are swapped for the `ServiceTemplate.duration.*` messages at
 * render time instead of duplicating the dataset per locale.
 *
 * The unit words are passed in as `DurationLabels` rather than resolved from a
 * translator: the `Services.<slug>` bundle carries no `duration` block, so a
 * translator scoped to it throws MISSING_MESSAGE on every Arabic service page.
 */
export function localizeDuration(
  value: string,
  locale: string,
  duration: DurationLabels
): string {
  if (!locale.startsWith('ar')) return value;
  if (/^ongoing$/i.test(value.trim())) return duration.ongoing;

  const range = value.match(/^(\d+)\s*[-–]\s*(\d+)\s*(weeks?|months?)$/i);
  if (range) {
    const [, from, to, unit] = range;
    return `${from}–${to} ${/^w/i.test(unit) ? duration.weeks : duration.months}`;
  }

  const single = value.match(/^(\d+)\s*(weeks?|months?)$/i);
  if (single) {
    const [, count, unit] = single;
    return `${count} ${/^w/i.test(unit) ? duration.weeks : duration.months}`;
  }

  return value;
}

function buildMetricGroups(
  slug: string,
  t: ServiceTranslator,
  labels: ContentLabels,
  locale: string
): MetricGroup[] {
  const groups: MetricGroup[] = [];

  const metricsBlock = asRecord(read(t, 'metrics'));
  const data = (serviceMetrics as Record<string, Record<string, unknown>>)[slug];

  if (data && hasMeasurementEvidence(data.evidence)) {
    // Labels are derived from what each value actually *is*, not from the
    // `metrics.label1..4` strings. Those read "Projects Delivered / Happy
    // Clients / Client Retention / Team Members" on every service, while the
    // values are success rate, project timeline, retention and ROI — so the
    // old page announced "91% Projects Delivered" and "3.1x Team Members".
    const specs: Array<[unknown, string, string]> = [
      [data.successRate, '%', labels.metricLabels.successRate],
      [
        typeof data.avgProjectTimeline === 'string'
          ? localizeDuration(data.avgProjectTimeline, locale, labels.duration)
          : data.avgProjectTimeline,
        '',
        labels.metricLabels.timeline,
      ],
      [data.clientRetention, '%', labels.metricLabels.retention],
      [data.roiImprovement, '', labels.metricLabels.roi],
    ];

    // `roiImprovement` only exists for 10 of 17 services; without this guard
    // the other 7 rendered an empty "undefined" tile.
    const items = specs
      .map(([value, unit, label]) => ({
        value: formatMetricValue(value, unit),
        label,
      }))
      .filter((item) => item.value.length > 0);

    if (items.length > 0) {
      groups.push({
        title: asString(metricsBlock?.title) ?? labels.metricsTitle,
        items,
      });
    }
  }

  // `benefits` (website-speed-optimization) carries hard outcome stats of its
  // own — value/label pairs rather than service lines.
  const benefits = asRecord(read(t, 'benefits'));
  if (benefits && hasMeasurementEvidence(read(t, 'benefitsEvidence'))) {
    const items = numberedEntries(benefits)
      .map(asRecord)
      .filter((entry): entry is Record<string, unknown> => Boolean(entry))
      .map((entry) => ({
        value: asString(entry.value) ?? '',
        label: asString(entry.label) ?? '',
      }))
      .filter((item) => item.value.length > 0 && item.label.length > 0);

    if (items.length > 0) {
      groups.push({
        title: asString(benefits.title) ?? labels.metricsTitle,
        items,
      });
    }
  }

  return groups;
}

function buildDifferentiators(
  t: ServiceTranslator
): { title: string; subtitle: string | null; items: Differentiator[] } | null {
  for (const key of ['whyUs', 'whyGazelle'] as const) {
    const record = asRecord(read(t, key));
    if (!record) continue;

    const source = Array.isArray(record.items) ? record.items : numberedEntries(record);
    const items = source
      .map((raw) => {
        const entry = asRecord(raw);
        if (!entry) return null;
        const title = asString(entry.title);
        const description = asString(entry.description);
        if (!title || !description) return null;
        return { title, description };
      })
      .filter((item): item is Differentiator => item !== null);

    if (items.length > 0) {
      return {
        title: asString(record.title) ?? '',
        subtitle: asString(record.subtitle) ?? null,
        items,
      };
    }
  }

  return null;
}

export function buildServiceContent(
  slug: string,
  t: ServiceTranslator,
  labels: ContentLabels,
  locale: string
): ServiceContent {
  const problemRecord = asRecord(read(t, 'customerProblem'));
  const problemTitle = asString(problemRecord?.title);
  const problemDescription = asString(problemRecord?.description);

  const solutionRecord = asRecord(read(t, 'solution'));
  const solutionTitle = asString(solutionRecord?.title);
  const solutionDescription = asString(solutionRecord?.description);
  const longDescription = asString(read(t, 'longDescription'));

  // `longDescription` was orphaned on the 12 bespoke pages — nothing rendered
  // it. It becomes the "approach" body where there's no dedicated `solution`.
  const approach = solutionTitle && solutionDescription
    ? { title: solutionTitle, body: solutionDescription }
    : longDescription
      ? { title: labels.approachTitle, body: longDescription }
      : null;

  const storyRecord = asRecord(read(t, 'story'));
  const storyTitle = asString(storyRecord?.title);
  const storyParagraph = asString(storyRecord?.paragraph);
  const storyEvidence = read(t, 'storyEvidence');

  const industriesRecord = asRecord(read(t, 'industries'));
  const industryItems = Array.isArray(industriesRecord?.items)
    ? industriesRecord.items
        .map(asString)
        .filter((item): item is string => Boolean(item))
    : [];

  const processRecord = asRecord(read(t, 'process'));
  const steps = processRecord
    ? numberedEntries(processRecord)
        .map((raw, index) => {
          const entry = asRecord(raw);
          const title = asString(entry?.title);
          const description = asString(entry?.description);
          if (!title || !description) return null;
          return {
            index: String(index + 1).padStart(2, '0'),
            title,
            description,
          };
        })
        .filter((step): step is ProcessStep => step !== null)
    : [];

  const faqRecord = asRecord(read(t, 'faq'));
  const faqItems = faqRecord
    ? numberedEntries(faqRecord)
        .map((raw) => {
          const entry = asRecord(raw);
          const question = asString(entry?.question);
          const answer = asString(entry?.answer);
          if (!question || !answer) return null;
          return { question, answer };
        })
        .filter((item): item is FaqItem => item !== null)
    : [];

  return {
    slug,
    title: asString(read(t, 'title')) ?? '',
    badge: asString(read(t, 'badge')) ?? '',
    shortDescription: asString(read(t, 'shortDescription')) ?? '',
    problem:
      problemTitle && problemDescription
        ? { title: problemTitle, description: problemDescription }
        : null,
    approach,
    capabilityGroups: buildCapabilityGroups(t, labels),
    metricGroups: buildMetricGroups(slug, t, labels, locale),
    story:
      storyTitle && storyParagraph && hasStoryEvidence(storyEvidence)
        ? { title: storyTitle, paragraph: storyParagraph }
        : null,
    differentiators: buildDifferentiators(t),
    industries:
      industryItems.length > 0
        ? {
            title: asString(industriesRecord?.title) ?? '',
            subtitle: asString(industriesRecord?.subtitle) ?? null,
            items: industryItems,
          }
        : null,
    process:
      steps.length > 0
        ? {
            title: asString(processRecord?.title) ?? '',
            subtitle: asString(processRecord?.subtitle) ?? null,
            steps,
          }
        : null,
    faq:
      faqItems.length > 0
        ? {
            title: asString(faqRecord?.title) ?? '',
            subtitle: asString(faqRecord?.subtitle) ?? null,
            items: faqItems,
          }
        : null,
  };
}

export type ServiceFacts = {
  /** Shown only when the metrics bundle includes verifiable measurement context. */
  timeline: string | null;
};

export function serviceFacts(
  slug: string,
  locale: string,
  duration: DurationLabels
): ServiceFacts {
  const data = (serviceMetrics as Record<string, Record<string, unknown>>)[slug];
  const timelineRaw = data?.avgProjectTimeline;

  return {
    timeline:
      hasMeasurementEvidence(data?.evidence) && typeof timelineRaw === 'string'
        ? localizeDuration(timelineRaw, locale, duration)
        : null,
  };
}
