'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LuTarget, LuClock, LuLock, LuDollarSign, LuCircleCheck, LuAward, LuScaling, LuUsers, LuBrush, LuGitMerge, LuSearch, LuSend } from 'react-icons/lu';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import RippleImage from "@/components/ripple-image";
import { useTranslations } from "next-intl";
import { CSSProperties } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import service metrics
import serviceMetrics from "@/lib/metrics/serviceMetrics.json";

type Props = {}

const ServiceCard = ({ title, description, items, imageId }: { title: string, description: string, items: string[], imageId: string }) => {
    const Image = PlaceHolderImages.find(p => p.id === imageId);

    return (
        <GlowCard glowColor="blue" customSize={true} className="w-full h-full">
            <Card className="h-full flex flex-col group border-0 bg-transparent shadow-none">
                {Image && (
                    <div className="overflow-hidden aspect-video rounded-t-xl">
                        <RippleImage
                            imageUrl={Image.imageUrl}
                            alt={title}
                            data-ai-hint={Image.imageHint}
                        />
                    </div>
                )}
                <CardHeader>
                    <CardTitle className="text-xl font-headline text-accent">{title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                    <p className="mb-4 text-muted-foreground">{description}</p>
                    <ul className="space-y-3 mt-auto">
                        {items.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <LuCircleCheck className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                                <span className="text-foreground/90">{item}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </GlowCard>
    );
};

export default function BrandingServicesDetail({ }: Props) {
    const t = useTranslations("Services.branding-agency-muscat");

    const brandingMetricsData = serviceMetrics["branding-agency-muscat"];

    const strokeStyle: CSSProperties = {
        WebkitTextStroke: '2px hsl(var(--accent))',
        textStroke: '2px hsl(var(--accent))'
    } as React.CSSProperties;

    const brandingServices = {
        strategy: {
            title: t('strategy.title'),
            description: t('strategy.description'),
            items: [
                t('strategy.items.i1'),
                t('strategy.items.i2'),
                t('strategy.items.i3'),
            ],
            imageId: "service-branding-strategy"
        },
        logo: {
            title: t('logo.title'),
            description: t('logo.description'),
            items: [
                t('logo.items.i1'),
                t('logo.items.i2'),
                t('logo.items.i3'),
            ],
            imageId: "service-branding-logo"
        },
        styleGuide: {
            title: t('styleGuide.title'),
            description: t('styleGuide.description'),
            items: [
                t('styleGuide.items.i1'),
                t('styleGuide.items.i2'),
                t('styleGuide.items.i3'),
                t('styleGuide.items.i4')
            ],
            imageId: "service-branding-style-guide"
        },
        collateral: {
            title: t('collateral.title'),
            description: t('collateral.description'),
            items: [
                t('collateral.items.i1'),
                t('collateral.items.i2'),
                t('collateral.items.i3'),
                t('collateral.items.i4')
            ],
            imageId: "service-branding-collateral"
        }
    };

    const whyOurBrandingWorks = [
        { icon: <LuBrush className="h-10 w-10 text-accent" />, title: t('whyUs.w1.title'), description: t('whyUs.w1.description') },
        { icon: <LuGitMerge className="h-10 w-10 text-accent" />, title: t('whyUs.w2.title'), description: t('whyUs.w2.description') },
        { icon: <LuAward className="h-10 w-10 text-accent" />, title: t('whyUs.w3.title'), description: t('whyUs.w3.description') },
        { icon: <LuScaling className="h-10 w-10 text-accent" />, title: t('whyUs.w4.title'), description: t('whyUs.w4.description') }
    ];

    const processSteps = [
        { step: "01", title: t('process.step1.title'), description: t('process.step1.description') },
        { step: "02", title: t('process.step2.title'), description: t('process.step2.description') },
        { step: "03", title: t('process.step3.title'), description: t('process.step3.description') },
        { step: "04", title: t('process.step4.title'), description: t('process.step4.description') },
    ];

    const faqs = [
        { question: t('faq.q1.question'), answer: t('faq.q1.answer') },
        { question: t('faq.q2.question'), answer: t('faq.q2.answer') },
        { question: t('faq.q3.question'), answer: t('faq.q3.answer') },
        { question: t('faq.q4.question'), answer: t('faq.q4.answer') }
    ];

    const graphicDesignServices = {
        intro: t('graphicDesign.intro'),
        items: [
            { title: t('graphicDesign.items.i1.title'), description: t('graphicDesign.items.i1.description') },
            { title: t('graphicDesign.items.i2.title'), description: t('graphicDesign.items.i2.description') },
            { title: t('graphicDesign.items.i3.title'), description: t('graphicDesign.items.i3.description') },
            { title: t('graphicDesign.items.i4.title'), description: t('graphicDesign.items.i4.description') },
            { title: t('graphicDesign.items.i5.title'), description: t('graphicDesign.items.i5.description') },
            { title: t('graphicDesign.items.i6.title'), description: t('graphicDesign.items.i6.description') },
        ]
    };


    return (
        <div className="space-y-24">

            <div>
                <p className="text-lg text-muted-foreground mb-12 text-center max-w-4xl mx-auto">{t('longDescription')}</p>

                {/* Metrics Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                        Branding Performance Metrics
                    </h2>
                    <StatGrid
                        metrics={[
                            {
                                value: brandingMetricsData.successRate,
                                label: t('metrics.label1'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 3,
                                icon: LuTarget,
                                colorScheme: "green"
                            },
                            {
                                value: brandingMetricsData.avgProjectTimeline,
                                label: t('metrics.label2'),
                                icon: LuClock,
                                colorScheme: "blue"
                            },
                            {
                                value: brandingMetricsData.clientRetention,
                                label: t('metrics.label3'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 2,
                                icon: LuLock,
                                colorScheme: "purple"
                            },
                            {
                                value: brandingMetricsData.roiImprovement,
                                label: t('metrics.label4'),
                                // Assuming roiImprovement is a string like "2.3x", we'll just display it as is
                                icon: LuDollarSign,
                                colorScheme: "orange"
                            }
                        ]}
                    />
                </section>

                <div className="grid md:grid-cols-2 gap-8">
                    <ServiceCard title={brandingServices.strategy.title} description={brandingServices.strategy.description} items={brandingServices.strategy.items} imageId={brandingServices.strategy.imageId} />
                    <ServiceCard title={brandingServices.logo.title} description={brandingServices.logo.description} items={brandingServices.logo.items} imageId={brandingServices.logo.imageId} />
                    <ServiceCard title={brandingServices.styleGuide.title} description={brandingServices.styleGuide.description} items={brandingServices.styleGuide.items} imageId={brandingServices.styleGuide.imageId} />
                    <ServiceCard title={brandingServices.collateral.title} description={brandingServices.collateral.description} items={brandingServices.collateral.items} imageId={brandingServices.collateral.imageId} />
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyUs.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyUs.subtitle')}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {whyOurBrandingWorks.map((item, index) => (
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
                                <h3 className="text-2xl bold font-headline text-accent mb-2">{step.title}</h3>
                                <p className="text-muted-foreground text-lg">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold font-headline mb-4 text-primary text-center">{t('graphicDesign.title')}</h2>
                <p className="text-lg text-muted-foreground mb-12 text-center max-w-3xl mx-auto">{graphicDesignServices.intro}</p>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {graphicDesignServices.items.map((service, index) => (
                        <GlowCard key={index} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="h-full border-0 bg-transparent shadow-none">
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl text-accent">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{service.description}</p>
                                </CardContent>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('faq.title')}</h2>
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






