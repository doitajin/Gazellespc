'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LuTarget, LuClock, LuRefreshCw, LuSearch, LuRocket, LuSettings, LuShare2, LuReplace, LuUsers, LuWrench, LuCloud, LuWorkflow, LuLandmark, LuCircleDollarSign, LuWarehouse, LuTruck, LuFactory, LuBriefcase, LuChartBar, LuShoppingCart, LuHeart, LuGraduationCap, LuCircleCheck, LuSmartphone, LuChartBarBig, LuGlobe, LuGitBranch, LuShieldCheck, LuScaling } from 'react-icons/lu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useTranslations } from "next-intl";
import { CSSProperties } from "react";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import service metrics
import serviceMetrics from "@/lib/metrics/serviceMetrics.json";

type Props = {}


export default function ErpSolutionsDetail({ }: Props) {
    const t = useTranslations("Services.erp-solutions-muscat");

    const erpMetricsData = serviceMetrics["erp-solutions-muscat"];

    const strokeStyle: CSSProperties = {
        WebkitTextStroke: '2px hsl(var(--accent))',
        textStroke: '2px hsl(var(--accent))'
    } as React.CSSProperties;

    const coreServices = [
        { title: t('coreServices.s1.title'), icon: LuSearch, description: t('coreServices.s1.description') },
        { title: t('coreServices.s2.title'), icon: LuRocket, description: t('coreServices.s2.description') },
        { title: t('coreServices.s3.title'), icon: LuSettings, description: t('coreServices.s3.description') },
        { title: t('coreServices.s4.title'), icon: LuShare2, description: t('coreServices.s4.description') },
        { title: t('coreServices.s5.title'), icon: LuReplace, description: t('coreServices.s5.description') },
        { title: t('coreServices.s6.title'), icon: LuUsers, description: t('coreServices.s6.description') },
        { title: t('coreServices.s7.title'), icon: LuWrench, description: t('coreServices.s7.description') },
        { title: t('coreServices.s8.title'), icon: LuCloud, description: t('coreServices.s8.description') },
    ];

    const functionalModules = [
        { title: t('modules.m1.title'), icon: LuLandmark, description: t('modules.m1.description') },
        { title: t('modules.m2.title'), icon: LuCircleDollarSign, description: t('modules.m2.description') },
        { title: t('modules.m3.title'), icon: LuWarehouse, description: t('modules.m3.description') },
        { title: t('modules.m4.title'), icon: LuTruck, description: t('modules.m4.description') },
        { title: t('modules.m5.title'), icon: LuFactory, description: t('modules.m5.description') },
        { title: t('modules.m6.title'), icon: LuBriefcase, description: t('modules.m6.description') },
        { title: t('modules.m7.title'), icon: LuChartBar, description: t('modules.m7.description') },
        { title: t('modules.m8.title'), icon: LuShoppingCart, description: t('modules.m8.description') },
        { title: t('modules.m9.title'), icon: LuHeart, description: t('modules.m9.description') },
    ];

    const keyBenefits = [
        { icon: <LuGitBranch className="h-8 w-8 text-accent" />, title: t('keyBenefits.b1') },
        { icon: <LuScaling className="h-8 w-8 text-accent" />, title: t('keyBenefits.b2') },
        { icon: <LuCloud className="h-8 w-8 text-accent" />, title: t('keyBenefits.b3') },
        { icon: <LuCircleDollarSign className="h-8 w-8 text-accent" />, title: t('keyBenefits.b4') },
        { icon: <LuSmartphone className="h-8 w-8 text-accent" />, title: t('keyBenefits.b5') },
        { icon: <LuChartBarBig className="h-8 w-8 text-accent" />, title: t('keyBenefits.b6') },
    ];

    const processSteps = [
        { step: "01", title: t('process.step1.title'), description: t('process.step1.description') },
        { step: "02", title: t('process.step2.title'), description: t('process.step2.description') },
        { step: "03", title: t('process.step3.title'), description: t('process.step3.description') },
        { step: "04", title: t('process.step4.title'), description: t('process.step4.description') },
        { step: "05", title: t('process.step5.title'), description: t('process.step5.description') },
        { step: "06", title: t('process.step6.title'), description: t('process.step6.description') },
    ];

    const faqs = [
        { question: t('faq.q1.question'), answer: t('faq.q1.answer') },
        { question: t('faq.q2.question'), answer: t('faq.q2.answer') },
        { question: t('faq.q3.question'), answer: t('faq.q3.answer') },
        { question: t('faq.q4.question'), answer: t('faq.q4.answer') },
        { question: t('faq.q5.question'), answer: t('faq.q5.answer') },
    ];

    return (
        <div className="space-y-24">
            <div>
                <p className="text-lg text-muted-foreground mb-6 text-center max-w-4xl mx-auto">
                    {t('longDescription')}
                </p>
                <p className="text-lg text-muted-foreground mb-12 text-center max-w-4xl mx-auto">
                    {t('platformDescription')}
                </p>

                {/* Customer Problem Section */}
                <div className="mb-16 max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
                    <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
                </div>


                {/* Metrics Section */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                        ERP Solutions Performance Metrics
                    </h2>
                    <StatGrid
                        metrics={[
                            {
                                value: erpMetricsData.successRate,
                                label: t('metrics.label1'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 2,
                                icon: LuTarget,
                                colorScheme: "blue"
                            },
                            {
                                value: erpMetricsData.avgProjectTimeline,
                                label: t('metrics.label2'),
                                icon: LuClock,
                                colorScheme: "blue"
                            },
                            {
                                value: erpMetricsData.clientRetention,
                                label: t('metrics.label3'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 3,
                                icon: LuRefreshCw,
                                colorScheme: "blue"
                            },
                            {
                                value: erpMetricsData.processEfficiencyGain,
                                label: t('metrics.label4'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 18,
                                icon: LuSettings,
                                colorScheme: "blue"
                            }
                        ]}
                    />
                </div>

                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('coreServices.title')}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {coreServices.map((service, index) => (
                        <GlowCard key={index} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="text-center p-6 bg-secondary/30 h-full border-0 shadow-none">
                                <div className="flex justify-center mb-4">
                                    <service.icon className="h-10 w-10 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold font-headline mb-2">{service.title}</h3>
                                <p className="text-muted-foreground text-sm">{service.description}</p>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('modules.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('modules.subtitle')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    {functionalModules.map((service, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <Card className="h-full border-0 bg-transparent shadow-none">
                                <CardHeader className="flex-row items-center gap-4">
                                    <GlowCard glowColor="purple" className="flex-shrink-0">
                                        <div className="p-3 bg-accent/10 rounded-lg text-accent">
                                            <service.icon className="h-6 w-6" />
                                        </div>
                                    </GlowCard>
                                    <CardTitle className="font-headline text-lg">{service.title}</CardTitle>
                                </CardHeader>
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
            </div>
<div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('keyBenefits.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('keyBenefits.subtitle')}</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto">
                    {keyBenefits.map((feature, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <div className="flex flex-col items-center text-center p-4 rounded-lg bg-secondary/30 h-full">
                                {feature.icon}
                                <h3 className="text-md font-semibold font-headline mt-3">{feature.title}</h3>
                            </div>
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
            </div>
<div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('process.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('process.subtitle')}</p>
                </div>
                <div className="max-w-4xl mx-auto space-y-12">
                    {processSteps.map((step) => (
                        <div key={step.step} className="flex flex-col md:flex-row gap-8 items-center">
                            <div className="flex-shrink-0 relative h-24 w-24 flex items-center justify-center">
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
