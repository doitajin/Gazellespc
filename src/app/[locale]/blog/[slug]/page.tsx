
import { getPostBySlug, getPosts, getCategories, getPostImage } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Link } from "@/navigation";
import { LuCalendar, LuUser, LuArrowLeft, LuClock, LuArrowRight } from 'react-icons/lu';
import { Button } from "@/components/ui/button";
import type { Metadata } from 'next';
import Breadcrumbs from "@/components/breadcrumbs";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import type { WpPost, WpCategory } from "@/lib/wordpress-types";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";
import { cn } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/navigation";
import { GlowCard } from "@/components/ui/spotlight-card";
import { sanitizeHtml, sanitizeTitle } from "@/lib/sanitize-html";

type Props = {
    params: Promise<{ slug: string, locale: string }>;
};

export async function generateStaticParams() {
    const posts = await getPosts();
    if (!posts) return [];

    return locales.flatMap((locale) =>
        posts.map((post) => ({
            locale,
            slug: post.slug,
        }))
    );
}

// Use sanitizeTitle from the sanitize-html lib for decoding entities
// (The imported sanitizeTitle handles this more robustly)

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale, slug: rawSlug } = await params;
    setRequestLocale(locale);
    let slug: string;
    try {
        slug = decodeURIComponent(rawSlug);
    } catch (e) {
        return { title: 'Post Not Found' };
    }
    const post = await getPostBySlug(slug);

    if (!post) {
        return { title: 'Post Not Found' };
    }

    const seoTitle = sanitizeTitle(post.title.rendered);
    const seoDescription = post.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';

    const image = getPostImage(post);
    const author = post._embedded?.author?.[0];

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/${locale}/blog/${post.slug}`,
        },
        headline: seoTitle,
        description: seoDescription,
        image: image.src,
        author: {
            '@type': 'Person',
            name: author?.name || 'Gazelle Business Solutions',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Gazelle Business Solutions',
            logo: {
                '@type': 'ImageObject',
                url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/logo.png`,
            },
        },
        datePublished: new Date(post.date).toISOString(),
        dateModified: new Date(post.date).toISOString(),
    };

    return {
        title: seoTitle,
        description: seoDescription,
        alternates: {
            canonical: `/${locale}/blog/${post.slug}`,
            languages: locales.reduce((acc, l) => {
                acc[l] = `/${l}/blog/${post.slug}`;
                return acc;
            }, {
                'x-default': `/en/blog/${post.slug}`,
            } as Record<string, string>),
        },
        openGraph: {
            title: seoTitle,
            description: seoDescription,
            images: [
                {
                    url: image.src,
                    width: 1200,
                    height: 630,
                    alt: image.alt,
                },
            ],
            type: 'article',
            authors: author ? [author.name] : [],
            publishedTime: new Date(post.date).toISOString(),
        },
        twitter: {
            card: 'summary_large_image',
            title: seoTitle,
            description: seoDescription,
            images: [image.src],
        },
    };
}


async function Sidebar({ activeCategorySlug }: { activeCategorySlug?: string }) {
    const t = await getTranslations('BlogPostPage');
    const recentPostsData = await getPosts(4);
    const recentPosts = recentPostsData ? recentPostsData.slice(0, 3) : [];
    const allCategoriesData = await getCategories() || [];
    const allCategories = allCategoriesData.map(cat => ({ ...cat, name: sanitizeTitle(cat.name) }));

    return (
        <aside className="w-full lg:w-1/3 space-y-8 sticky top-24 self-start">
            <GlowCard glowColor="blue" customSize={true} className="w-full">
                <Card className="border-0 bg-transparent shadow-none">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{t('sidebar.recentPosts')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-4">
                            {recentPosts.map(post => {
                                const image = getPostImage(post);
                                return (
                                    <li key={post.id}>
                                        <Link href={`/blog/${post.slug}`} className="flex items-start gap-4 group" aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}>
                                            <div className="w-20 h-20 flex-shrink-0">
                                                <Image src={image.src} alt={image.alt} width={80} height={80} className="w-full h-full object-cover rounded-md" data-ai-hint="blog post image" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-semibold group-hover:text-accent transition-colors line-clamp-2" dangerouslySetInnerHTML={{ __html: sanitizeTitle(post.title.rendered) }} />
                                                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                                    <LuClock className="w-3 h-3" />
                                                    {new Date(post.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}
                                                </p>
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </CardContent>
                </Card>
            </GlowCard>
            <GlowCard glowColor="blue" customSize={true} className="w-full">
                <Card className="border-0 bg-transparent shadow-none">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{t('sidebar.categories')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {allCategories.filter(cat => cat.count > 0).map(category => (
                                <li key={category.id}>
                                    <Link href={`/blog?category=${category.slug}`} className={cn("text-muted-foreground hover:text-accent transition-colors flex justify-between", { "text-accent font-bold": category.slug === activeCategorySlug })}>
                                        <span>{category.name}</span>
                                        <span>({category.count})</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </GlowCard>
        </aside>
    );
}

async function RelatedPosts({ currentPostSlug, categorySlug }: { currentPostSlug: string, categorySlug?: string }) {
    const t = await getTranslations('BlogPostPage');
    let relatedPosts: WpPost[] = [];
    if (categorySlug) {
        const categoryPostsData = await getPosts(4, categorySlug);
        relatedPosts = categoryPostsData ? categoryPostsData.filter(p => p.slug !== currentPostSlug).slice(0, 3) : [];
    }
    if (relatedPosts.length < 3) {
        const recentPostsData = await getPosts(4);
        const recentPosts = recentPostsData || [];
        const relatedSlugs = new Set(relatedPosts.map(p => p.slug));
        const additionalPosts = recentPosts.filter(p => p.slug !== currentPostSlug && !relatedSlugs.has(p.slug));
        relatedPosts.push(...additionalPosts.slice(0, 3 - relatedPosts.length));
    }

    if (!relatedPosts || relatedPosts.length === 0) return null;

    return (
        <section className="mt-16">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline mb-8 text-center">{t('relatedPosts')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((post) => {
                    const image = getPostImage(post);
                    const author = post._embedded?.author?.[0];
                    const excerpt = post.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';

                    return (
                        <GlowCard key={post.slug} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="flex flex-col overflow-hidden group h-full border-0 bg-transparent shadow-none">
                                <Link href={`/blog/${post.slug}`} aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}>
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        width={600}
                                        height={340}
                                        className="w-full aspect-video object-cover"
                                        data-ai-hint="blog post image"
                                    />
                                </Link>
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl leading-snug">
                                        <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeTitle(post.title.rendered) }} />
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-muted-foreground line-clamp-3">
                                        {excerpt}
                                    </p>
                                </CardContent>
                                {author && (
                                    <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4 mt-auto">
                                        <div className="flex items-center gap-2 text-xs">
                                            <LuUser className="h-4 w-4" />
                                            <span>{author.name}</span>
                                        </div>
                                        <Link href={`/blog/${post.slug}`} className="flex items-center text-accent font-semibold" aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}>
                                            {t('readMore')} <LuArrowRight className="h-4 w-4 ms-1 rtl:rotate-180" />
                                        </Link>
                                    </CardFooter>
                                )}
                            </Card>
                        </GlowCard>
                    );
                })}
            </div>
        </section>
    );
}

export default async function BlogPostPage({ params }: Props) {
    const { locale, slug: rawSlug } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('BlogPostPage');
    let slug: string;
    try {
        slug = decodeURIComponent(rawSlug);
    } catch (e) {
        notFound();
    }
    const post = await getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    const postCategories = post._embedded?.['wp:term']?.[0]?.map(cat => ({ ...cat, name: sanitizeTitle(cat.name) })) || [];
    const firstCategorySlug = postCategories?.[0]?.slug;

    const image = getPostImage(post);
    const author = post._embedded?.author?.[0];

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/${locale}/blog/${post.slug}`,
        },
        headline: sanitizeTitle(post.title.rendered),
        description: post.excerpt?.rendered.replace(/<[^>]+>/g, '') || '',
        image: image.src,
        author: {
            '@type': 'Person',
            name: author?.name || 'Gazelle Business Solutions',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Gazelle Business Solutions',
            logo: {
                '@type': 'ImageObject',
                url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://www.gazellespc.com'}/logo.png`,
            },
        },
        datePublished: new Date(post.date).toISOString(),
        dateModified: new Date(post.date).toISOString(),
    };

    return (
        <article>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <div className="bg-background pt-32 pb-32 relative overflow-hidden">
                <AmbientRefractiveWash variant="hero" interactivePointer />
                <div className="container px-4 md:px-6 relative z-10">
                    <header className="mb-8 text-center max-w-4xl mx-auto">
                        <div className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-accent-ink mb-4">
                            {postCategories?.map(cat => (
                                <Link key={cat.id} href={`/blog?category=${cat.slug}`} className="hover:underline">{cat.name}</Link>
                            ))}
                        </div>
                        <h1 className="text-balance text-4xl font-light tracking-tight sm:text-5xl font-headline mb-6" dangerouslySetInnerHTML={{ __html: sanitizeTitle(post.title.rendered) }} />
                        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
                            {author && (
                                <div className="flex items-center gap-2">
                                    <LuUser className="h-4 w-4" />
                                    <span>{author.name}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <LuCalendar className="h-4 w-4" />
                                <span>{new Date(post.date).toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                            </div>
                        </div>
                    </header>
                    <div className="mt-8 flex justify-center">
                        <Breadcrumbs pageTitle={sanitizeTitle(post.title.rendered)} />
                    </div>
                </div>
            </div>

            <div className="container px-4 md:px-6 -mt-24 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <div className="relative w-full aspect-video rounded-lg shadow-2xl overflow-hidden border-4 border-background text-transparent">
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover"
                            data-ai-hint="blog post feature image"
                            priority
                        />
                    </div>
                </div>
            </div>

            <div className="container px-4 md:px-6 py-6 md:py-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                        <main className="w-full lg:w-2/3">
                            <GlowCard glowColor="blue" customSize={true} className="w-full">
                                <Card className="border-0 bg-transparent shadow-none">
                                    <CardHeader>
                                        <div className="flex justify-start">
                                            <Button variant="ghost" asChild className="w-max">
                                                <Link href="/blog">
                                                    <LuArrowLeft className="h-4 w-4 me-2 rtl:rotate-180" />
                                                    {t('backToBlog')}
                                                </Link>
                                            </Button>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div
                                            className="prose prose-lg dark:prose-invert max-w-none text-foreground/90 prose-headings:font-headline border-t pt-8"
                                            dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content?.rendered || '') }}
                                        />
                                    </CardContent>
                                </Card>
                            </GlowCard>
                        </main>
                        <Sidebar activeCategorySlug={firstCategorySlug} />
                    </div>
                    <RelatedPosts currentPostSlug={slug} categorySlug={firstCategorySlug} />
                </div>
            </div>
        </article>
    );
}




