"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@/navigation";
import Image from "next/image";
import React, { useState, useMemo, useEffect } from "react";
import type { WpCaseStudy, WpCategory } from "@/lib/wordpress-types";
import { getCaseStudyImage } from "@/lib/wordpress";
import Breadcrumbs from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Spotlight } from "@/components/ui/spotlight";
import { useSearchParams } from 'next/navigation';
import { useTranslations } from "next-intl";
import { GlowCard } from "@/components/ui/spotlight-card";
import { sanitizeTitle } from "@/lib/sanitize-html";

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
      <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
        <Spotlight />
        <div className="container px-4 md:px-6 flex flex-col justify-center relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
              <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl font-headline">
                {t('title')}
              </h1>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                {t('subtitle')}
              </p>
            </div>
            <div className="mt-6 flex justify-center">
              <Breadcrumbs pageTitle={t('title')} />
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
        <div className="max-w-7xl mx-auto">
          {sortedCategories.length > 0 && (
            <div className="flex justify-center flex-wrap gap-2 mb-12">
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
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStudies.map((study) => {
              const image = getCaseStudyImage(study);
              const excerpt = study.excerpt?.rendered.replace(/<[^>]+>/g, '') || '';
              const categories = study._embedded?.['wp:term']?.[0];

              return (
                <GlowCard key={study.slug} glowColor="blue" customSize={true} className="w-full h-full">
                  <Card className="overflow-hidden group h-full border-0 bg-transparent shadow-none">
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
                        <div className="flex flex-wrap gap-2 mb-2">
                          {categories.map(cat => (
                            <Badge key={cat.id} variant="secondary" asChild>
                              <Link href={`/portfolio?category=${cat.slug}`}>{sanitizeTitle(cat.name)}</Link>
                            </Badge>
                          ))}
                        </div>
                      )}
                      <h3 className="text-xl font-light font-headline mb-2">
                        <Link href={`/portfolio/${study.slug}`} className="hover:text-accent transition-colors" dangerouslySetInnerHTML={{ __html: sanitizeTitle(study.title.rendered) }} />
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2">{excerpt}</p>
                    </CardContent>
                  </Card>
                </GlowCard>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

