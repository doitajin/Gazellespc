
import type { WpPost, WpCategory, WpCaseStudy } from './wordpress-types';

const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL || 'https://gazellespc.com/wp-json/wp/v2';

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

