"use client";

import { Link } from "@/navigation";
import Image from "next/image";
import { User, Calendar, ArrowUpRight, Sparkles, BookOpen } from "lucide-react";
import { useTranslations, useLocale } from 'next-intl';
import type { WpPost } from "@/lib/wordpress-types";
import { getPostImage } from "@/lib/wordpress";
import { sanitizeTitle } from "@/lib/sanitize-html";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

export default function BlogSection({ posts }: { posts: WpPost[] }) {
    const t = useTranslations('HomePage');
    const locale = useLocale();
    const isRtl = locale === 'ar';

    if (!posts || !posts.length) return null;

    return (
        <section id="blog" className="w-full py-16 md:py-28 lg:py-36 bg-background relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute top-1/4 -start-32 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute bottom-1/4 -end-32 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="container px-4 md:px-6 relative">
                {/* Section Header */}
                <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 sm:mb-16">
                    <Reveal variant="blur-rise">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide uppercase mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{isRtl ? "مقالات واستراتيجيات رقمية" : "GCC Practical Digital Guides"}</span>
                        </div>
                    </Reveal>

                    <Reveal variant="rise" delay={0.08}>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight font-headline text-foreground leading-[1.15]">
                            {t('blogTitle')}
                        </h2>
                    </Reveal>

                    <Reveal variant="rise" delay={0.16}>
                        <p className="mt-4 text-base md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                            {t('blogSubtitle')}
                        </p>
                    </Reveal>
                </div>

                {/* Article Cards Grid */}
                <RevealStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-14">
                    {posts.map((post) => {
                        const image = getPostImage(post);
                        const author = post._embedded?.author?.[0];
                        const excerpt = post.excerpt?.rendered.replace(/<[^>]+>/g, '').trim() || '';

                        return (
                            <div key={post.slug} className="h-full">
                                <div className="group h-full rounded-[2.25rem] p-1.5 bg-gradient-to-b from-border/80 via-border/30 to-border/60 hover:from-accent/50 hover:to-border/80 transition-all duration-500 shadow-xs hover:shadow-2xl hover:shadow-accent/5 flex flex-col">
                                    <div className="rounded-[calc(2.25rem-6px)] bg-card overflow-hidden flex flex-col justify-between h-full border border-border/40 group-hover:border-accent/40 transition-colors">
                                        
                                        {/* Image Stage */}
                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="block relative aspect-[16/10] overflow-hidden bg-secondary/30"
                                            aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}
                                        >
                                            <Image
                                                src={image.src}
                                                alt={image.alt}
                                                width={640}
                                                height={400}
                                                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                            <div className="absolute top-3.5 start-3.5">
                                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-medium border border-white/15">
                                                    <BookOpen className="w-3 h-3 text-accent" />
                                                    <span>{isRtl ? "دليل عملي" : "Market Guide"}</span>
                                                </span>
                                            </div>
                                        </Link>

                                        {/* Content */}
                                        <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                                            <div>
                                                <h3 className="text-lg sm:text-xl font-light font-headline tracking-tight text-foreground group-hover:text-accent transition-colors duration-200 mb-2.5">
                                                    <Link
                                                        href={`/blog/${post.slug}`}
                                                        dangerouslySetInnerHTML={{ __html: sanitizeTitle(post.title.rendered) }}
                                                    />
                                                </h3>
                                                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                                                    {excerpt}
                                                </p>
                                            </div>

                                            {/* Card Footer with Author, Date & Button-in-Button */}
                                            <div className="pt-5 mt-5 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                                                <div className="flex items-center gap-2 text-[11px]">
                                                    {author && (
                                                        <span className="flex items-center gap-1">
                                                            <User className="w-3.5 h-3.5 text-accent" />
                                                            <span className="truncate max-w-[100px]">{author.name}</span>
                                                        </span>
                                                    )}
                                                    <span>•</span>
                                                    <span className="flex items-center gap-1 font-mono">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        <span>
                                                            {new Date(post.date).toLocaleDateString(locale === 'ar' ? "ar-OM" : "en-US", {
                                                                year: 'numeric',
                                                                month: 'short',
                                                                day: 'numeric'
                                                            })}
                                                        </span>
                                                    </span>
                                                </div>

                                                <Link
                                                    href={`/blog/${post.slug}`}
                                                    className="w-8 h-8 rounded-full bg-secondary/80 border border-border/60 flex items-center justify-center text-foreground group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300 shrink-0"
                                                    aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}
                                                >
                                                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </RevealStaggerGroup>

                {/* View All Posts Button */}
                <div className="flex justify-center">
                    <Link
                        href="/blog"
                        className="px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-xs sm:text-sm hover:opacity-90 active:scale-95 transition-all shadow-md inline-flex items-center gap-2 group"
                    >
                        <span>{t('viewAllPosts')}</span>
                        <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center ms-1">
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:group-hover:-translate-x-0.5 rtl:rotate-90" />
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
