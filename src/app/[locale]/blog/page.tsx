
import { getCategories, getPostsPage, getCategoryBySlug } from "@/lib/wordpress";
import type { Metadata } from 'next';
import BlogClientPage from "./blog-client-page";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export const revalidate = 3600; // Revalidate this page every hour

/** Posts per page. 12 keeps the 3-column grid at 4 even rows. */
const POSTS_PER_PAGE = 12;

type BlogPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
};

/** `?page=` is user input — anything non-numeric or < 1 falls back to page 1. */
function parsePageParam(raw?: string): number {
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

// Simple decoding function for entities like &amp;
function decodeHtmlEntities(text: string) {
  if (typeof text !== 'string') return text;
  return text.replace(/&amp;/g, '&');
}

export async function generateMetadata({ params, searchParams }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { category, page } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale: locale, namespace: 'BlogPage' });
  const currentPage = parsePageParam(page);

  let title = t('seo.title');
  let description = t('seo.description');

  if (category) {
    let categorySlug: string;
    try {
      categorySlug = decodeURIComponent(category);
    } catch (e) {
      // If decoding fails, we proceed without category-specific metadata
      return { title, description };
    }

    const categoryData = await getCategoryBySlug(categorySlug);
    if (categoryData) {
      const categoryName = decodeHtmlEntities(categoryData.name);
      // Assuming a similar pattern for category-specific translations if they exist
      title = `${categoryName} | ${t('title')}`;
      description = `Explore blog posts in the ${categoryName} category.`;
    }
  }

  // Paginated pages self-canonicalise; page 1 keeps the bare URL.
  const pageSuffix = currentPage > 1 ? `?page=${currentPage}` : '';
  if (currentPage > 1) {
    title = `${title} - ${t('pagination.pageTitle', { page: currentPage })}`;
  }

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/blog${pageSuffix}`,
      languages: {
        'en': `/en/blog${pageSuffix}`,
        'ar': `/ar/blog${pageSuffix}`,
        'x-default': `/en/blog${pageSuffix}`,
      },
    },
    openGraph: {
      title: `${title} | Gazelle SPC`,
      description,
      url: `https://www.gazellespc.com/blog${pageSuffix}`,
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | Gazelle SPC`,
      description,
      images: ['/og-image.png'],
    },
  };
}

export default async function BlogPage({ params, searchParams }: BlogPageProps) {
  const { locale } = await params;
  const { category, page } = await searchParams;
  setRequestLocale(locale);
  let categorySlug: string | undefined;
  if (category) {
    try {
      categorySlug = decodeURIComponent(category);
    } catch (e) {
      notFound();
    }
  }

  const currentPage = parsePageParam(page);
  const { posts, totalPages } = await getPostsPage({
    page: currentPage,
    perPage: POSTS_PER_PAGE,
    categorySlug,
  });

  // WordPress rejects out-of-range pages, which surfaces here as an empty
  // result. 404 instead of silently rendering an empty grid.
  if (currentPage > 1 && posts.length === 0) {
    notFound();
  }

  const categoriesData = await getCategories() || [];

  // Decode category names before passing them to the client
  const categories = categoriesData.map(cat => ({
    ...cat,
    name: decodeHtmlEntities(cat.name)
  }));

  return (
    <BlogClientPage
      posts={posts || []}
      categories={categories}
      activeCategory={categorySlug}
      currentPage={currentPage}
      totalPages={totalPages}
    />
  );
}
