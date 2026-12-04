"use client";

import dynamic from 'next/dynamic';
import { Suspense } from "react";
import type { WpPost, WpCaseStudy } from "@/lib/wordpress-types";
import { useTranslations } from 'next-intl';
import { SectionErrorBoundary } from "@/components/section-error-boundary";
import { Reveal } from "@/components/reveal";
import { Skeleton } from "@/components/ui/skeleton";
import StatGrid from "@/components/ui/stat-grid";
import { LuCalendar, LuFolderCheck, LuUsers, LuTrendingUp } from 'react-icons/lu';
import SectionNav from "@/components/section-nav";

import HeroSection from "@/components/sections/hero-section";
import ScrollVelocityBand from "@/components/sections/scroll-velocity-band";
import StatementBand from "@/components/sections/statement-band";
import CaseStudiesCarousel from "@/components/sections/case-studies-carousel";
import ServicesSection from "@/components/sections/services-stack-section";
import InlineCtaBanner from "@/components/sections/inline-cta-banner";
import AmbientRefractiveWash from "@/components/canvas/ambient-refractive-wash";

import companyMetrics from "@/lib/metrics/companyMetrics.json";

// Dynamically import non-critical/heavy sections
const DigitalExperienceSection = dynamic(() => import("@/components/sections/digital-experience-section"));
const ClientShowcaseSection = dynamic(() => import("@/components/sections/client-showcase-section"));
const ClientSocialProofSection = dynamic(() => import("@/components/sections/client-showcase-section").then(m => ({ default: m.ClientSocialProofSection })));
const IndustriesSection = dynamic(() => import("@/components/sections/industries-section"));
const WorkingProcessSection = dynamic(() => import("@/components/sections/working-process-section"));
const BlogSection = dynamic(() => import("@/components/sections/blog-section"));
const FaqSection = dynamic(() => import("@/components/sections/faq-section"));

type HomePageClientProps = {
  recentCaseStudies: WpCaseStudy[];
  recentPosts: WpPost[];
}
function SectionFallback() {
  return (
    <div className="w-full py-6 md:py-12 lg:py-16">
      <div className="container px-4 md:px-6 space-y-6">
        <Skeleton className="h-10 w-3/4 mx-auto" />
        <Skeleton className="h-6 w-1/2 mx-auto" />
        <div className="grid gap-6 md:grid-cols-3">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <SectionErrorBoundary>
      <Suspense fallback={<SectionFallback />}>
        {children}
      </Suspense>
    </SectionErrorBoundary>
  );
}

export default function HomePageClient({ recentCaseStudies, recentPosts }: HomePageClientProps) {
  const t = useTranslations('HomePage');
  const tStats = useTranslations('Stats');
  
  return (
    <>
      <SectionNav />
      <HeroSection />
      <ScrollVelocityBand />
      {/* Metrics Section */}
      <section id="company-metrics" className="relative overflow-hidden w-full py-6 md:py-12 lg:py-16 bg-secondary/20">
        <AmbientRefractiveWash variant="section" />
        <div className="container relative z-10 px-4 md:px-6">
          <Reveal variant="blur-rise" className="mb-6">
            <h2 className="text-balance text-3xl font-light leading-[1.22] rtl:leading-[1.34] tracking-tighter sm:text-4xl md:text-5xl font-headline text-primary">
              {t('statsTitle')}
            </h2>
            <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4 leading-relaxed">
              {t('statsSubtitle')}
            </p>
          </Reveal>

          <Reveal variant="rise" delay={0.15}>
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
          </Reveal>
        </div>
      </section>

      <StatementBand />

      <SectionWrapper><ServicesSection /></SectionWrapper>
      <SectionWrapper><DigitalExperienceSection /></SectionWrapper>
      <SectionWrapper><ClientShowcaseSection /></SectionWrapper>
      <CaseStudiesCarousel caseStudies={recentCaseStudies} />
      <SectionWrapper><ClientSocialProofSection /></SectionWrapper>
      <InlineCtaBanner />
      <SectionWrapper><IndustriesSection /></SectionWrapper>
      <SectionWrapper><WorkingProcessSection /></SectionWrapper>
      <SectionWrapper><BlogSection posts={recentPosts} /></SectionWrapper>
      <SectionWrapper><FaqSection /></SectionWrapper>
    </>
  );
}