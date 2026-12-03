"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/navigation";
import Image from "next/image";
import React, { useState, useMemo, useEffect } from "react";
import { LuArrowRight } from "react-icons/lu";
import type { WpCaseStudy, WpCategory } from "@/lib/wordpress-types";
import { getCaseStudyImage } from "@/lib/wordpress";
import Breadcrumbs from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearchParams } from 'next/navigation';
import { useTranslations } from "next-intl";
import { GlowCard } from "@/components/ui/spotlight-card";
import { sanitizeTitle } from "@/lib/sanitize-html";
import PageHero, { HeroCTAButtons } from "@/components/sections/page-hero";
import { Reveal, RevealStaggerGroup } from "@/components/reveal";

export default function PortfolioClientPage({ caseStudies, categories }: { caseStudies: WpCaseStudy[], categories: WpCategory[] }) {
  const t = useTranslations('PortfolioPage');
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const [activeCategory, setActiveCategory] = useState<string | null>(categoryParam);

  useEffect(() => {
    setActiveCategory(categoryParam);
  }, [categoryParam]);

  const filteredStudies = useMemo(() => {
    if (!activeCategory) {
      return caseStudies;
    }
    return caseStudies.filter(study => {
      const studyCategories = study._embedded?.['wp:term']?.[0] || [];
      return studyCategories.some(cat => cat.slug === activeCategory);
    });
  }, [activeCategory, caseStudies]);

  const sortedCategories = useMemo(() => {
    const categoryCounts = caseStudies.reduce((acc, study) => {
      const studyCats = study._embedded?.['wp:term']?.[0] || [];
      studyCats.forEach(cat => {
        acc[cat.slug] = (acc[cat.slug] || 0) + 1;
      });
      return acc;
    }, {} as Record<string, number>);

    return categories
      .filter(cat => categoryCounts[cat.slug] > 0)
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [categories, caseStudies]);


  return (
    <div className="bg-background">
      <PageHero
        eyebrow={t('heroEyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumb={<Breadcrumbs pageTitle={t('title')} />}
        actions={<HeroCTAButtons whatsappMessage={t('heroWhatsappMessage')} />}
        proof={[t('proof.projects'), t('proof.since'), t('proof.bilingual')]}
      />

      <div className="container px-4 md:px-6 py-6 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto">
          {sortedCategories.length > 0 && (
            <Reveal variant="rise" className="mb-10">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant={!activeCategory ? "shine" : "outline"}
                  asChild
                >
                  <Link href="/portfolio">{t('all')}</Link>
                </Button>
                {sortedCategories.map(category => (
                  <Button
                    key={category.id}
                    variant={activeCategory === category.slug ? "shine" : "outline"}
                    asChild
                  >
                    <Link href={`/portfolio?category=${category.slug}`}>{category.name}</Link>
                  </Button>
                ))}
              </div>
            </Reveal>
          )}

          <RevealStaggerGroup
            key={activeCategory ?? 'all'}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredStudies.map((study) => {
              const image = getCaseStudyImage(study);
              const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';
              const categories = study._embedded?.['wp:term']?.[0];

              return (
                <GlowCard key={study.slug} glowColor="blue" customSize={true} className="w-full h-full">
                  <Card className="group overflow-hidden h-full border-0 bg-transparent shadow-none">
                    <Link href={`/portfolio/${study.slug}`} className="block relative">
                      <div className="w-full aspect-[4/3] overflow-hidden">
                        <Image
                          src={image.src}
                          alt={image.alt}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
                          {t('viewProject')}
                          <LuArrowRight className="h-4 w-4 rtl:rotate-180" />
                        </span>
                      </div>
                    </Link>
                    <CardContent className="p-6">
                      {categories && categories.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {categories.map(cat => (
                            <Badge key={cat.id} variant="secondary" asChild>
                              <Link href={`/portfolio?category=${cat.slug}`}>{sanitizeTitle(cat.name)}</Link>
                            </Badge>
                          ))}
                        </div>
                      )}
                      <h3 className="text-xl font-light font-headline mb-2">
                        <Link href={`/portfolio/${study.slug}`} className="hover:text-accent-ink transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeTitle(study.title.rendered) }} />
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{excerpt}</p>
                    </CardContent>
                  </Card>
                </GlowCard>
              );
            })}
          </RevealStaggerGroup>
        </div>
      </div>
    </div>
  );
}
