"use client";

import { useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import { getCaseStudyImage } from "@/lib/wordpress";
import { sanitizeTitle } from "@/lib/sanitize-html";
import HeroCarousel, { type HeroCarouselItem } from "@/components/ui/hero-carousel";

/**
 * Homepage case studies, presented as a full-bleed editorial filmstrip.
 *
 * Replaces the previous 3-up card grid. Data comes from WordPress when the API
 * responds; otherwise the same hardcoded fallbacks the old grid used.
 */

type Study = {
    slug: string;
    title: string;
    category: string;
    excerpt: string;
    image: string;
    impact: string;
    tags: string[];
};

// Fallback featured case studies when the remote WordPress API is unavailable.
const fallbackStudies: Study[] = [
    {
        slug: "quantro-erp",
        title: "Quantro ERP & Digital Portal",
        category: "Enterprise Software",
        excerpt: "Enterprise resource planning and multi-branch management system designed for industrial manufacturing and regional distribution.",
        image: "/images/services/erp.jpg",
        impact: "+180% Process Speed",
        tags: ["Custom ERP", "Multi-Branch", "Next.js", "Muscat"]
    },
    {
        slug: "al-oruba-international",
        title: "Al-Oruba International Logistics",
        category: "Logistics & Transport",
        excerpt: "Bilingual GCC freight portal with real-time cargo visibility, automated customs clearance workflows, and WhatsApp inquiry funnels.",
        image: "/images/services/website-design.jpg",
        impact: "3.4x Faster Inquiries",
        tags: ["Bilingual RTL", "Fleet Tracking", "WhatsApp Desk"]
    },
    {
        slug: "horizon-ats",
        title: "Horizon Talent & Recruitment Hub",
        category: "HR & Recruitment",
        excerpt: "High-performance applicant tracking system and bilingual career portal built for GCC enterprise staffing and executive search.",
        image: "/images/services/digital-marketing.jpg",
        impact: "99.8% Uptime",
        tags: ["Applicant Portal", "Cloud Architecture", "Search Engine"]
    }
];

// Backdrop grades to this hue per slide. Kept inside the brand's azure family,
// then allowed to drift warm/cool so consecutive slides read as distinct.
const ACCENTS = ["#5196fe", "#7b61ff", "#00c8ff", "#ff4114", "#2f7bff", "#ff2f9c"];

/**
 * Breaks a title into two display lines at the most balanced word boundary.
 * The carousel renders titles with `whitespace-pre-line`, and a single long
 * line would push the type block into the filmstrip.
 */
function toDisplayTitle(title: string): string {
    const words = title.trim().split(/\s+/);
    if (words.length < 2) return title;
    if (title.length <= 18) return title;

    let best = 1;
    let bestDelta = Infinity;
    for (let i = 1; i < words.length; i++) {
        const head = words.slice(0, i).join(" ").length;
        const tail = words.slice(i).join(" ").length;
        const delta = Math.abs(head - tail);
        if (delta < bestDelta) {
            bestDelta = delta;
            best = i;
        }
    }
    return `${words.slice(0, best).join(" ")}\n${words.slice(best).join(" ")}`;
}

export default function CaseStudiesCarousel({ caseStudies }: { caseStudies: WpCaseStudy[] }) {
    const t = useTranslations('HomePage');
    const locale = useLocale();

    const items = useMemo<HeroCarouselItem[]>(() => {
        const source: Study[] = caseStudies && caseStudies.length > 0
            ? caseStudies.map(study => {
                const image = getCaseStudyImage(study);
                return {
                    slug: study.slug,
                    title: sanitizeTitle(study.title.rendered),
                    category: "Case Study",
                    excerpt: study.excerpt?.rendered?.replace(/<[^>]+>/g, "").trim() || "",
                    image: image.src,
                    impact: "",
                    tags: []
                };
            })
            : fallbackStudies;

        const categoryLabel = locale === 'ar' ? 'دراسة حالة' : 'Case Study';

        return source.slice(0, 6).map((study, index) => ({
            title: toDisplayTitle(study.title),
            image: study.image,
            // `credit` renders as the small uppercase line under the headline.
            credit: caseStudies && caseStudies.length > 0 ? categoryLabel : study.category,
            // `meta` renders as the dot-separated row beneath that.
            meta: [study.impact, ...study.tags.slice(0, 2)].filter(Boolean),
            accent: ACCENTS[index % ACCENTS.length],
            href: `/portfolio/${study.slug}`
        }));
    }, [caseStudies]);

    if (items.length === 0) return null;

    return (
        <HeroCarousel
            id="case-studies"
            items={items}
            defaultIndex={0}
            brand="Gazelle"
            eyebrow={locale === 'ar' ? 'أعمال مختارة' : 'Selected work'}
            ctaLabel={t('caseStudyView')}
            className="h-[86svh] min-h-[620px]"
        />
    );
}
