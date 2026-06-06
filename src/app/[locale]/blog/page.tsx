
import { getCategories, getPosts, getCategoryBySlug } from "@/lib/wordpress";
import type { Metadata } from 'next';
import BlogClientPage from "./blog-client-page";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export const revalidate = 3600; // Revalidate this page every hour

type BlogPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    category?: string;
  }>;
};

// Simple decoding function for entities like &amp;
function decodeHtmlEntities(text: string) {
  if (typeof text !== 'string') return text;
  return text.replace(/&amp;/g, '&');
}

export async function generateMetadata({ params, searchParams }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale: locale, namespace: 'BlogPage' });

  let title = t('meta.title');
  let description = t('meta.description');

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

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        'en': '/en/blog',
        'ar': '/ar/blog',
        'x-default': '/en/blog',
      },
    },
    openGraph: {
      title: `${title} | Gazelle SPC`,
      description,
      url: 'https://www.gazellespc.com/blog',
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
  const { category } = await searchParams;
  setRequestLocale(locale);
  let categorySlug: string | undefined;
  if (category) {
    try {
      categorySlug = decodeURIComponent(category);
    } catch (e) {
      notFound();
    }
  }

  const posts = await getPosts(undefined, categorySlug);
  const categoriesData = await getCategories() || [];

  // Decode category names before passing them to the client
  const categories = categoriesData.map(cat => ({
    ...cat,
    name: decodeHtmlEntities(cat.name)
  }));

  return <BlogClientPage posts={posts || []} categories={categories} activeCategory={categorySlug} />;
}
