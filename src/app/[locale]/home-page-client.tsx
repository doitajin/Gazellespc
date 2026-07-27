"use client";

import dynamic from 'next/dynamic';
import type { WpPost, WpCaseStudy } from "@/lib/wordpress-types";
import { LuCalendar, LuFolderCheck, LuUsers, LuTrendingUp } from 'react-icons/lu';
import { useTranslations } from 'next-intl';

// Import critical sections directly
import HeroSection from "@/components/sections/hero-section";
import ServicesSection from "@/components/sections/services-section";
import StatGrid from "@/components/ui/stat-grid";

// Import company metrics
import companyMetrics from "@/lib/metrics/companyMetrics.json";

// Dynamically import non-critical/heavy sections
const DigitalExperienceSection = dynamic(() => import("@/components/sections/digital-experience-section"));
const QualityExperienceSection = dynamic(() => import("@/components/sections/quality-experience-section"));
const ClientShowcaseSection = dynamic(() => import("@/components/sections/client-showcase-section"));
const IndustriesSection = dynamic(() => import("@/components/sections/industries-section"));
const WorkingProcessSection = dynamic(() => import("@/components/sections/working-process-section"));
const BlogSection = dynamic(() => import("@/components/sections/blog-section"));
const FaqSection = dynamic(() => import("@/components/sections/faq-section"));

type HomePageClientProps = {
  recentCaseStudies: WpCaseStudy[];
  recentPosts: WpPost[];
}

export default function HomePageClient({ recentCaseStudies, recentPosts }: HomePageClientProps) {
  const t = useTranslations('HomePage');
  const tStats = useTranslations('Stats');
  
  return (
    <>
      <HeroSection />
      {/* Metrics Section */}
      <section id="company-metrics" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/20">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              {t('statsTitle')}
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
              {t('statsSubtitle')}
            </p>
          </div>

          <StatGrid
            metrics={[
              {
                value: companyMetrics.companyOverview.yearsInBusiness,
                label: tStats('experience'),
                suffix: "+",
                icon: LuCalendar,
                accent: "accent"
              },
              {
                value: companyMetrics.companyOverview.projectsCompleted,
                label: tStats('portfolio'),
                suffix: "+",
                icon: LuFolderCheck,
                accent: "teal"
              },
              {
                value: companyMetrics.companyOverview.clientSatisfactionRate,
                label: tStats('satisfaction'),
                suffix: "%",
                icon: LuUsers,
                accent: "amber"
              },
              {
                value: companyMetrics.companyOverview.averageRoi,
                label: tStats('roi'),
                suffix: "%",
                icon: LuTrendingUp,
                accent: "coral"
              }
            ]}
          />
        </div>
      </section>

      <ServicesSection />
      <DigitalExperienceSection />
      <QualityExperienceSection />
      <ClientShowcaseSection caseStudies={recentCaseStudies} />
      <IndustriesSection />
      <WorkingProcessSection />
      <BlogSection posts={recentPosts} />
      <FaqSection />
    </>
  );
}