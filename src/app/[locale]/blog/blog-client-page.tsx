
"use client";

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/navigation";
import Image from "next/image";
import { LuArrowRight, LuCalendar, LuUser, LuX } from 'react-icons/lu';
import type { WpPost, WpCategory } from "@/lib/wordpress-types";
import { getPostImage } from "@/lib/wordpress";
import Breadcrumbs from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { GlowCard } from "@/components/ui/spotlight-card";
import { sanitizeTitle } from "@/lib/sanitize-html";
import PageHero, { HeroCTAButtons } from "@/components/sections/page-hero";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";
import BlogPagination from "@/components/blog-pagination";

function Sidebar({ categories, activeCategory }: { categories: WpCategory[], activeCategory?: string }) {
    const t = useTranslations('BlogPage');
    const activeCategoryName = categories.find(cat => cat.slug === activeCategory)?.name;
    return (
        <aside className="w-full lg:w-1/4 space-y-8">
            <GlowCard glowColor="purple" customSize={true} className="w-full">
                <Card className="border-0 bg-transparent shadow-none">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{t('sidebar.categories')}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {activeCategory && (
                            <div className="mb-4">
                                <h3 className="font-semibold text-sm mb-2">{t('sidebar.filteredBy')}:</h3>
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-accent-ink">{activeCategoryName}</span>
                                    <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
                                        <Link href="/blog" aria-label={t('sidebar.clearFilter')}>
                                            <LuX className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        )}
                        <ul className="space-y-2">
                            {categories.filter(cat => cat.count > 0).map(category => (
                                <li key={category.id}>
                                    <Link href={`/blog?category=${category.slug}`} className={cn("text-muted-foreground hover:text-accent-ink transition-colors flex justify-between", { "text-accent-ink font-bold": category.slug === activeCategory })}>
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


export default function BlogClientPage({ posts, categories, activeCategory, currentPage, totalPages }: { posts: WpPost[], categories: WpCategory[], activeCategory?: string, currentPage: number, totalPages: number }) {
    const t = useTranslations('BlogPage');

    return (
        <div className="bg-background">
            <PageHero
                eyebrow={t('heroEyebrow')}
                title={t('title')}
                subtitle={t('subtitle')}
                breadcrumb={<Breadcrumbs pageTitle={t('title')} />}
                actions={<HeroCTAButtons whatsappMessage={t('heroWhatsappMessage')} />}
                proof={[t('proof.insights'), t('proof.gcc'), t('proof.weekly')]}
            />

            <div className="container px-4 md:px-6 py-6 md:py-12 lg:py-16">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
                    <main className="w-full lg:w-3/4">
                        {posts.length > 0 ? (
                            <RevealStaggerGroup
                                key={`${activeCategory ?? 'all'}-${currentPage}`}
                                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                            >
                                {posts.map((post) => {
                                    const image = getPostImage(post);
                                    const author = post._embedded?.author?.[0];
                                    const excerpt = post.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';

                                    return (
                                        <GlowCard key={post.slug} glowColor="blue" customSize={true} className="w-full h-full">
                                            <Card className="group flex flex-col overflow-hidden h-full border-0 bg-transparent shadow-none">
                                                <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.alt}
                                                        width={600}
                                                        height={340}
                                                        className="w-full aspect-video object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                                        data-ai-hint="blog post"
                                                    />
                                                </Link>
                                                <CardHeader>
                                                    <CardTitle className="font-headline text-xl leading-snug">
                                                            <Link href={`/blog/${post.slug}`} className="hover:text-accent-ink transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeTitle(post.title.rendered) }} />
                                                        </CardTitle>
                                                </CardHeader>
                                                <CardContent className="flex-grow">
                                                    <p className="text-muted-foreground line-clamp-3">
                                                        {excerpt}
                                                    </p>
                                                </CardContent>
                                                {author && (
                                                    <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
                                                        <div className="flex items-center gap-2 text-xs">
                                                            <LuUser className="h-4 w-4" />
                                                            <span>{author.name}</span>
                                                            <span className="text-muted-foreground/50">•</span>
                                                            <LuCalendar className="h-4 w-4" />
                                                            <span>{new Date(post.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                                                        </div>
                                                        <Link href={`/blog/${post.slug}`} className="flex items-center text-accent-ink font-semibold">
                                                            {t('readMore')} <LuArrowRight className="h-4 w-4 ms-1 rtl:rotate-180" />
                                                        </Link>
                                                    </CardFooter>
                                                )}
                                            </Card>
                                        </GlowCard>
                                    );
                                })}
                            </RevealStaggerGroup>
                        ) : (
                            <div className="py-8">
                                <h2 className="text-2xl font-light font-headline mb-2">{t('noPosts.title')}</h2>
                                <p className="text-muted-foreground mb-4">{t('noPosts.description')}</p>
                                <Button asChild>
                                    <Link href="/blog">{t('noPosts.button')}</Link>
                                </Button>
                            </div>
                        )}

                        {posts.length > 0 && (
                            <BlogPagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                activeCategory={activeCategory}
                            />
                        )}
                    </main>
                    <Sidebar categories={categories} activeCategory={activeCategory} />
                </div>
            </div>
        </div>
    );
}
