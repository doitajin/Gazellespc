
"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { GlowCard } from "@/components/ui/spotlight-card";
import { Link } from "@/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale, useTranslations } from 'next-intl';
import { clients } from "@/lib/clients";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { WpCaseStudy } from "@/lib/wordpress-types";
import { getCaseStudyImage } from "@/lib/wordpress";
import { sanitizeTitle } from "@/lib/sanitize-html";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

export default function ClientShowcaseSection({ caseStudies }: { caseStudies: WpCaseStudy[] }) {
    const t = useTranslations('HomePage');
    const locale = useLocale();

    const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

    const marqueeVariants = {
        animate: {
            x: locale === 'ar' ? ['0%', '100%'] : ['0%', '-100%'],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 40,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <section id="clients" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <Reveal variant="blur-rise" className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-5xl font-headline">
                            {t('clientsTitle')}
                        </h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            {t('clientsSubtitle')}
                        </p>
                    </div>
                </Reveal>

                {caseStudies.length > 0 && (
                    <RevealStaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-12">
                        {caseStudies.map((study) => {
                            const image = getCaseStudyImage(study);
                            const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';
                            const categories = study._embedded?.['wp:term']?.[0];

                            return (
                                <div key={study.slug}>
                                    <GlowCard glowColor="purple" customSize={true} className="w-full h-full">
                                        <div className="flex flex-col h-full overflow-hidden rounded-2xl bg-card">
                                            <Link href={`/portfolio/${study.slug}`} className="block relative">
                                                <div className="w-full aspect-[4/3] overflow-hidden">
                                                    <Image
                                                        src={image.src}
                                                        alt={image.alt}
                                                        width={600}
                                                        height={400}
                                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                </div>
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                            </Link>
                                            <CardContent className="p-6">
                                                {categories && categories.length > 0 && (
                                                    <Badge variant="secondary" className="mb-2">
                                                        {sanitizeTitle(categories[0].name)}
                                                    </Badge>
                                                )}
                                                <h3 className="text-xl font-light font-headline mb-2">
                                                    <Link
                                                        href={`/portfolio/${study.slug}`}
                                                        className="hover:text-accent transition-colors"
                                                        dangerouslySetInnerHTML={{ __html: sanitizeTitle(study.title.rendered) }}
                                                    />
                                                </h3>
                                                <p className="text-muted-foreground text-sm line-clamp-2">{excerpt}</p>
                                            </CardContent>
                                        </div>
                                    </GlowCard>
                                </div>
                            );
                        })}
                    </RevealStaggerGroup>
                )}
                <div className="flex justify-center">
                    <Button asChild variant="shine">
                        <Link href="/portfolio">
                            {t('viewAllProjects')}
                        </Link>
                    </Button>
                </div>

                <div className="relative mt-16 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)] ">
                    <motion.div
                        className="flex"
                        variants={marqueeVariants}
                        animate="animate"
                    >
                        {duplicatedClients.map((client, index) => {
                            const image = PlaceHolderImages.find(p => p.id === client.imageId);
                            if (!image) return null;
                            return (
                                <div key={index} className="flex-shrink-0 mx-10">
                                    <Image
                                        src={image.imageUrl}
                                        alt={`${client.name} Logo`}
                                        width={140}
                                        height={40}
                                        className="max-h-10 w-auto object-contain flex-shrink-0 transition-all duration-300 hover:grayscale-0"
                                    />
                                </div>
                            );
                        })}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
