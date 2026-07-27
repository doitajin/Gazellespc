'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LuCircleCheck,  LuClock, LuRefreshCw, LuUserCheck, LuCalendarDays, LuPalette, LuMessageCircle, LuHash, LuChartBar, LuTrendingUp, LuHandshake, LuBrainCircuit, LuTarget, LuAward, LuScaling } from 'react-icons/lu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTranslations } from "next-intl";
import { CSSProperties } from "react";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import service metrics
import serviceMetrics from "@/lib/metrics/serviceMetrics.json";

type Props = {}

export default function SocialMediaOptimizationDetail({ }: Props) {
    const t = useTranslations("Services.social-media-management-muscat");

    const socialMediaMetricsData = serviceMetrics["social-media-management-muscat"];

    const strokeStyle: CSSProperties = {
        WebkitTextStroke: '2px hsl(var(--accent))',
        textStroke: '2px hsl(var(--accent))'
    } as React.CSSProperties;

    const coreServices = [
        { title: t('coreServices.s1.title'), icon: LuUserCheck, description: t('coreServices.s1.description') },
        { title: t('coreServices.s2.title'), icon: LuCalendarDays, description: t('coreServices.s2.description') },
        { title: t('coreServices.s3.title'), icon: LuPalette, description: t('coreServices.s3.description') },
        { title: t('coreServices.s4.title'), icon: LuMessageCircle, description: t('coreServices.s4.description') },
        { title: t('coreServices.s5.title'), icon: LuHash, description: t('coreServices.s5.description') },
        { title: t('coreServices.s6.title'), icon: LuChartBar, description: t('coreServices.s6.description') },
    ];

    const whyChooseUs = [
        { icon: <LuTrendingUp className="h-10 w-10 text-accent" />, title: t('whyUs.w1.title'), description: t('whyUs.w1.description') },
        { icon: <LuTarget className="h-10 w-10 text-accent" />, title: t('whyUs.w2.title'), description: t('whyUs.w2.description') },
        { icon: <LuBrainCircuit className="h-10 w-10 text-accent" />, title: t('whyUs.w3.title'), description: t('whyUs.w3.description') },
        { icon: <LuHandshake className="h-10 w-10 text-accent" />, title: t('whyUs.w4.title'), description: t('whyUs.w4.description') },
    ];

    const processSteps = [
        { step: "01", title: t('process.step1.title'), description: t('process.step1.description') },
        { step: "02", title: t('process.step2.title'), description: t('process.step2.description') },
        { step: "03", title: t('process.step3.title'), description: t('process.step3.description') },
        { step: "04", title: t('process.step4.title'), description: t('process.step4.description') },
        { step: "05", title: t('process.step5.title'), description: t('process.step5.description') },
    ];

    const faqs = [
        { question: t('faq.q1.question'), answer: t('faq.q1.answer') },
        { question: t('faq.q2.question'), answer: t('faq.q2.answer') },
        { question: t('faq.q3.question'), answer: t('faq.q3.answer') },
        { question: t('faq.q4.question'), answer: t('faq.q4.answer') },
    ];

    return (
        <div className="space-y-24">
            <div>
                <p className="text-lg text-muted-foreground mb-12 text-center max-w-4xl mx-auto">
                    {t('longDescription')}
                </p>

                {/* Customer Problem Section */}
                <div className="mb-16 max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
                    <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
                </div>

                {/* Metrics Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                        Social Media Optimization Performance Metrics
                    </h2>
                    <StatGrid
                        metrics={[
                            {
                                value: socialMediaMetricsData.successRate,
                                label: t('metrics.label1'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 2,
                                icon: LuTarget,
                                colorScheme: "blue"
                            },
                            {
                                value: socialMediaMetricsData.avgProjectTimeline,
                                label: t('metrics.label2'),
                                icon: LuClock,
                                colorScheme: "blue"
                            },
                            {
                                value: socialMediaMetricsData.clientRetention,
                                label: t('metrics.label3'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 3,
                                icon: LuRefreshCw,
                                colorScheme: "blue"
                            },
                            {
                                value: socialMediaMetricsData.engagementRateIncrease,
                                label: t('metrics.label4'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 22,
                                icon: LuMessageCircle,
                                colorScheme: "blue"
                            }
                        ]}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {coreServices.map((service, index) => (
                        <GlowCard key={index} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="text-center p-6 bg-secondary/30 h-full border-0 shadow-none">
                                <div className="flex justify-center mb-4">
                                    <service.icon className="h-10 w-10 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold font-headline mb-2">{service.title}</h3>
                                <p className="text-muted-foreground">{service.description}</p>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            

            {/* Story Section */}
            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('story.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-4xl mx-auto">{t('story.paragraph')}</p>
                </div>
            </div><div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyUs.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyUs.subtitle')}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {whyChooseUs.map((item, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <Card className="text-center p-6 h-full border-0 bg-transparent shadow-none">
                                <div className="flex justify-center mb-4">{item.icon}</div>
                                <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                                <p className="text-muted-foreground">{item.description}</p>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            

            {/* Industries Section */}
            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('industries.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('industries.subtitle')}</p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <ul className="space-y-4">
                        {t.raw('industries.items').map((item: string, index: number) => (
                            <li key={index} className="flex items-start bg-secondary/30 rounded-lg p-4">
                                <LuCircleCheck className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span className="text-foreground/90 text-lg">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div><div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('process.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('process.subtitle')}</p>
                </div>
                <div className="max-w-4xl mx-auto space-y-12">
                    {processSteps.map((step) => (
                        <div key={step.step} className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="feedback-shrink-0 relative h-24 w-24 flex items-center justify-center">
                                <span
                                    className="font-headline font-bold text-7xl text-transparent"
                                    style={strokeStyle}
                                >
                                    {step.step}
                                </span>
                            </div>
                            <div className="flex-grow">
                                <h3 className="text-2xl font-bold font-headline text-accent mb-2">{step.title}</h3>
                                <p className="text-muted-foreground text-lg">{step.description}</p>
                            </div>
                        </div>
                    ))}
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

