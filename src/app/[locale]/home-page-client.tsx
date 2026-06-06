
"use client";

import dynamic from 'next/dynamic';
import type { WpPost, WpCaseStudy } from "@/lib/wordpress-types";

// Import critical sections directly
import HeroSection from "@/components/sections/hero-section";
import ServicesSection from "@/components/sections/services-section";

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
  return (
    <>
      <HeroSection />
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
