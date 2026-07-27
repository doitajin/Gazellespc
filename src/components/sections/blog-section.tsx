
"use client";

import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Link } from "@/navigation";
import Image from "next/image";
import { User, Calendar, ArrowRight } from "lucide-react";
import { useTranslations } from 'next-intl';
import type { WpPost } from "@/lib/wordpress-types";
import { getPostImage } from "@/lib/wordpress";
import { sanitizeTitle } from "@/lib/sanitize-html";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

export default function BlogSection({ posts }: { posts: WpPost[] }) {
    const t = useTranslations('HomePage');
    if (!posts.length) return null;

    return (
        <section id="blog" className="w-full py-12 md:py-24 lg:py-32 bg-background">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                            {t('blogTitle')}
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('blogSubtitle')}
                        </p>
                    </div>
                </Reveal>
                <RevealStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post) => {
                        const image = getPostImage(post);
                        const author = post._embedded?.author?.[0];
                        const excerpt = post.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';

                        return (
                            <div key={post.slug}>
                                <GlowCard glowColor="blue" customSize={true} className="w-full h-full">
                                    <div className="flex flex-col h-full overflow-hidden rounded-2xl bg-card">
                                        <Link href={`/blog/${post.slug}`} aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}>
                                            <Image
                                                src={image.src}
                                                alt={image.alt}
                                                width={600}
                                                height={340}
                                                className="w-full aspect-video object-cover"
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
                                            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
                                                <div className="flex items-center gap-2 text-xs">
                                                    <User className="h-4 w-4" />
                                                    <span>{author.name}</span>
                                                    <span className="text-muted-foreground/50">•</span>
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{new Date(post.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                                                </div>
                                                <Link href={`/blog/${post.slug}`} className="flex items-center text-accent font-semibold" aria-label={t('readMoreLabel', { title: sanitizeTitle(post.title.rendered) })}>
                                                    {t('readMore')} <ArrowRight className="ms-1 h-4 w-4 rtl:rotate-180" />
                                                </Link>
                                            </CardFooter>
                                        )}
                                    </div>
                                </GlowCard>
                            </div>
                        );
                    })}
                </RevealStaggerGroup>
                <div className="flex justify-center mt-12">
                    <Button asChild variant="shine">
                        <Link href="/blog">
                            {t('viewAllPosts')}
                        </Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
