
import type { WpPost, WpCategory, WpCaseStudy } from './wordpress-types';

function normalizeWpApiUrl(rawUrl?: string): string {
    const fallback = 'https://www.gazelletech.om/wp-json/wp/v2';
    const trimmed = (rawUrl || '').trim().replace(/\/+$/, '');
    if (!trimmed) return fallback;
    if (trimmed.endsWith('/wp-json/wp')) return `${trimmed}/v2`;
    if (trimmed.endsWith('/wp-json')) return `${trimmed}/wp/v2`;
    return trimmed;
}

const WP_API_URL = normalizeWpApiUrl(process.env.NEXT_PUBLIC_WP_API_URL);

async function fetchWpApi(endpoint: string, options: RequestInit = {}) {
    try {
        const response = await fetch(`${WP_API_URL}${endpoint}`, {
            ...options,
            next: { revalidate: 3600 } // Revalidate data every hour
        });
        if (!response.ok) {
            // Log the error but allow the function to return null gracefully
            console.error(`WordPress API error: ${response.status} ${response.statusText} on ${endpoint}`);
            return null;
        }
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch from WordPress API:", error);
        return null;
    }
}

export async function getPosts(limit?: number, categorySlug?: string): Promise<WpPost[] | null> {
    let endpoint = `/posts?_embed`;
    if (limit) {
        endpoint += `&per_page=${limit}`;
    }
    if (categorySlug) {
        const category = await getCategoryBySlug(categorySlug);
        if (category) {
            endpoint += `&categories=${category.id}`;
        } else {
            return []; // Return no posts if category doesn't exist
        }
    }
    return await fetchWpApi(endpoint);
}

/** WordPress caps `per_page` at 100. */
const WP_MAX_PER_PAGE = 100;

/**
 * Fetches a WordPress collection together with its pagination metadata
 * (`X-WP-Total` / `X-WP-TotalPages`).
 *
 * WordPress answers **400 `rest_post_invalid_page_number`** when `page` is past
 * the last page, so that case is reported as `outOfRange` rather than an error.
 */
async function fetchWpPaginated<T>(endpoint: string): Promise<{
    data: T[];
    total: number;
    totalPages: number;
    outOfRange: boolean;
} | null> {
    try {
        const response = await fetch(`${WP_API_URL}${endpoint}`, {
            next: { revalidate: 3600 },
        });

        if (!response.ok) {
            if (response.status === 400) {
                return { data: [], total: 0, totalPages: 0, outOfRange: true };
            }
            console.error(`WordPress API error: ${response.status} ${response.statusText} on ${endpoint}`);
            return null;
        }

        return {
            data: (await response.json()) as T[],
            total: Number(response.headers.get('x-wp-total') ?? 0),
            totalPages: Number(response.headers.get('x-wp-totalpages') ?? 0),
            outOfRange: false,
        };
    } catch (error) {
        console.error("Failed to fetch from WordPress API:", error);
        return null;
    }
}

export type PostsPage = {
    posts: WpPost[];
    /** Total number of posts matching the current filter. */
    total: number;
    /** Total number of pages for the current filter. */
    totalPages: number;
};

/**
 * Paginated post listing used by `/blog`. `totalPages` is what the pagination
 * UI is built from, so it must always reflect the active category filter.
 */
export async function getPostsPage({
    page = 1,
    perPage = 12,
    categorySlug,
}: {
    page?: number;
    perPage?: number;
    categorySlug?: string;
} = {}): Promise<PostsPage> {
    const safePage = Math.max(1, Math.trunc(page) || 1);
    const safePerPage = Math.min(WP_MAX_PER_PAGE, Math.max(1, Math.trunc(perPage) || 12));

    let endpoint = `/posts?_embed&per_page=${safePerPage}&page=${safePage}`;

    if (categorySlug) {
        const category = await getCategoryBySlug(categorySlug);
        if (!category) {
            return { posts: [], total: 0, totalPages: 0 };
        }
        endpoint += `&categories=${category.id}`;
    }

    const result = await fetchWpPaginated<WpPost>(endpoint);
    if (!result) {
        return { posts: [], total: 0, totalPages: 0 };
    }

    return { posts: result.data, total: result.total, totalPages: result.totalPages };
}

/**
 * Every published post slug + date, across all pages. Used by the XML sitemap —
 * `getPosts()` without a limit returns only WordPress' default 10.
 */
export async function getAllPostSlugs(): Promise<{ slug: string; date: string }[]> {
    const fields = '_fields=slug,date';
    const first = await fetchWpPaginated<{ slug: string; date: string }>(
        `/posts?per_page=${WP_MAX_PER_PAGE}&page=1&${fields}`
    );
    if (!first) {
        return [];
    }

    const all = [...first.data];
    // Guard against an absurd page count turning this into an unbounded crawl.
    const lastPage = Math.min(first.totalPages, 50);

    for (let p = 2; p <= lastPage; p++) {
        const next = await fetchWpPaginated<{ slug: string; date: string }>(
            `/posts?per_page=${WP_MAX_PER_PAGE}&page=${p}&${fields}`
        );
        if (!next || next.outOfRange || next.data.length === 0) {
            break;
        }
        all.push(...next.data);
    }

    return all;
}

export async function getPostBySlug(slug: string): Promise<WpPost | null> {
    const posts: WpPost[] | null = await fetchWpApi(`/posts?slug=${slug}&_embed`);
    if (!posts || posts.length === 0) {
        return null;
    }
    return posts[0];
}

export async function getCategories(): Promise<WpCategory[] | null> {
    return await fetchWpApi('/categories?per_page=100');
}

export async function getCategoryBySlug(slug: string): Promise<WpCategory | null> {
    const categories: WpCategory[] | null = await fetchWpApi(`/categories?slug=${slug}`);
    if (!categories || categories.length === 0) {
        return null;
    }
    return categories[0];
}


export function getPostImage(post: WpPost): { src: string, alt: string } {
    const media = post._embedded?.['wp:featuredmedia']?.[0];
    const decodedTitle = (post.title?.rendered || '').replace(/&amp;/g, '&');
    return {
        src: media?.source_url || '/images/blog/placeholder.jpg',
        alt: media?.alt_text || decodedTitle || 'Blog post image',
    };
}

export async function getCaseStudies(limit?: number): Promise<WpCaseStudy[] | null> {
    const endpoint = `/case_studies?_embed${limit ? `&per_page=${limit}` : '&per_page=100'}`;
    return await fetchWpApi(endpoint);
}

export async function getCaseStudyBySlug(slug: string): Promise<WpCaseStudy | null> {
    const studies: WpCaseStudy[] | null = await fetchWpApi(`/case_studies?slug=${slug}&_embed`);
    if (!studies || studies.length === 0) {
        return null;
    }
    return studies[0];
}

export function getCaseStudyImage(study: WpCaseStudy): { src: string, alt: string } {
    const media = study._embedded?.['wp:featuredmedia']?.[0];
    const decodedTitle = (study.title?.rendered || '').replace(/&amp;/g, '&');
    return {
        src: media?.source_url || '/images/portfolio/placeholder.jpg',
        alt: media?.alt_text || decodedTitle || 'Case study image',
    };
}

