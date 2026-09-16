'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LuCircleCheck } from 'react-icons/lu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTranslations } from "next-intl";
import StatGrid from "@/components/ui/stat-grid";
import { LuSearch, LuChartLine, LuMegaphone, LuLayoutTemplate } from 'react-icons/lu';
import serviceMetrics from "@/lib/metrics/serviceMetrics.json";
import { GlowCard } from "@/components/ui/spotlight-card";
import { CSSProperties } from "react";

export default function GenericServiceDetail({ slug }: { slug: string }) {
  const t = useTranslations(`Services.${slug}`);
  const metricsData = (serviceMetrics as Record<string, any>)[slug];

  const keyBenefits = t.raw('keyBenefits.items') as Array<{ title: string; description: string }>;
  const whyGazelleItems = t.raw('whyGazelle.items') as Array<{ title: string; description: string }>;
  const faqs = [
    { question: t('faq.q1.question'), answer: t('faq.q1.answer') },
    { question: t('faq.q2.question'), answer: t('faq.q2.answer') },
    { question: t('faq.q3.question'), answer: t('faq.q3.answer') },
    { question: t('faq.q4.question'), answer: t('faq.q4.answer') },
  ].filter(f => f.question && f.answer);

  const metricItems = metricsData ? [
    { value: metricsData.successRate, label: 'Success Rate', suffix: '%', icon: LuSearch, colorScheme: "blue" as const },
    { value: metricsData.avgProjectTimeline, label: 'Timeline', suffix: '', icon: LuChartLine, colorScheme: "green" as const },
    { value: metricsData.clientRetention, label: 'Retention', suffix: '%', icon: LuMegaphone, colorScheme: "orange" as const },
    { value: metricsData.roiImprovement, label: 'ROI', suffix: 'x', icon: LuLayoutTemplate, colorScheme: "red" as const },
  ] : [];

  return (
    <div className="space-y-24">
      <div>
        <div className="mb-16 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
          <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
        </div>

        {metricItems.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-semibold mb-4 text-center">Performance Metrics</h2>
            <StatGrid metrics={metricItems} />
          </div>
        )}

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('solution.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('solution.description')}</p>
        </div>
      </div>

      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('keyBenefits.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('keyBenefits.subtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {keyBenefits.map((item: { title: string; description: string }, index: number) => (
            <GlowCard key={index} glowColor="blue" customSize={true} className="w-full">
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-secondary/30 h-full">
                <LuCircleCheck className="h-10 w-10 text-accent mb-3" />
                <h3 className="text-lg font-bold font-headline mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>

      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyGazelle.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyGazelle.subtitle')}</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {whyGazelleItems.map((item: { title: string; description: string }, index: number) => (
            <GlowCard key={index} glowColor="purple" customSize={true} className="w-full">
              <div className="flex flex-col items-center text-center p-6 rounded-lg bg-secondary/30 h-full">
                <h3 className="text-lg font-bold font-headline mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>

      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('story.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">{t('story.paragraph')}</p>
        </div>
      </div>

      <div>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('faq.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('faq.subtitle')}</p>
        </div>
        <div className="max-w-3xl mx-auto">
          <GlowCard glowColor="purple" customSize={true} className="w-full">
            <Accordion type="single" collapsible className="w-full bg-secondary/30 rounded-lg p-6">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                  <AccordionTrigger className="text-left font-headline text-lg hover:no-underline">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlowCard>
        </div>
      </div>
    </div>
  );
}
