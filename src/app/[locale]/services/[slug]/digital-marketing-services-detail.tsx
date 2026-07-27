'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { LuClock, LuRefreshCw, LuDollarSign, LuCircleCheck, LuSearch, LuMegaphone, LuChartBar, LuUsers, LuMail, LuTrendingUp, LuBot, LuHandshake, LuBrainCircuit, LuTarget, LuBookOpen, LuScaling, LuAward } from 'react-icons/lu';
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

const ServiceImageCard = ({ title, items, imageId }: { title: string, items: string[], imageId: string }) => {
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
                <CardContent className="flex-grow">
                    <ul className="space-y-3">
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

const ServiceTextCard = ({ title, items }: { title: string, items: string[] }) => (
    <GlowCard glowColor="blue" customSize={true} className="w-full h-full">
        <Card className="h-full flex flex-col border-0 bg-transparent shadow-none">
            <CardHeader>
                <CardTitle className="text-lg font-headline text-accent">{title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
                <ul className="space-y-3">
                    {items.map((item, index) => (
                        <li key={index} className="flex items-start">
                            <LuCircleCheck className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                            <span className="text-foreground/90 text-sm">{item}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    </GlowCard>
);

export default function DigitalMarketingServicesDetail({ }: Props) {
    const t = useTranslations("Services.digital-marketing-agency-muscat");

    const serviceMetricsData = serviceMetrics["digital-marketing-agency-muscat"];

    const strokeStyle: CSSProperties = {
        WebkitTextStroke: '2px hsl(var(--accent))',
        textStroke: '2px hsl(var(--accent))'
    } as React.CSSProperties;

    const coreServices = [
        { title: t('coreServices.s1.title'), icon: LuSearch, description: t('coreServices.s1.description') },
        { title: t('coreServices.s2.title'), icon: LuMegaphone, description: t('coreServices.s2.description') },
        { title: t('coreServices.s3.title'), icon: LuUsers, description: t('coreServices.s3.description') },
        { title: t('coreServices.s4.title'), icon: LuBookOpen, description: t('coreServices.s4.description') },
        { title: t('coreServices.s5.title'), icon: LuMail, description: t('coreServices.s5.description') },
        { title: t('coreServices.s6.title'), icon: LuChartBar, description: t('coreServices.s6.description') },
    ];

    const whyChooseUs = [
        { icon: <LuTrendingUp className="h-10 w-10 text-accent" />, title: t('whyUs.w1.title'), description: t('whyUs.w1.description') },
        { icon: <LuAward className="h-10 w-10 text-accent" />, title: t('whyUs.w2.title'), description: t('whyUs.w2.description') },
        { icon: <LuTarget className="h-10 w-10 text-accent" />, title: t('whyUs.w3.title'), description: t('whyUs.w3.description') },
        { icon: <LuHandshake className="h-10 w-10 text-accent" />, title: t('whyUs.w4.title'), description: t('whyUs.w4.description') },
        { icon: <LuBrainCircuit className="h-10 w-10 text-accent" />, title: t('whyUs.w5.title'), description: t('whyUs.w5.description') },
        { icon: <LuScaling className="h-10 w-10 text-accent" />, title: t('whyUs.w6.title'), description: t('whyUs.w6.description') }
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

    const marketingServices = [
        {
            title: t('marketingServices.s1.title'),
            items: [t('marketingServices.s1.items.i1'), t('marketingServices.s1.items.i2'), t('marketingServices.s1.items.i3'), t('marketingServices.s1.items.i4')],
            imageId: "service-marketing-seo"
        },
        {
            title: t('marketingServices.s2.title'),
            items: [t('marketingServices.s2.items.i1'), t('marketingServices.s2.items.i2'), t('marketingServices.s2.items.i3')],
            imageId: "service-marketing-sem"
        },
        {
            title: t('marketingServices.s3.title'),
            items: [t('marketingServices.s3.items.i1'), t('marketingServices.s3.items.i2'), t('marketingServices.s3.items.i3')],
            imageId: "service-marketing-smm"
        }
    ];

    const otherMarketingServices = [
        { title: t('otherServices.s1.title'), items: [t('otherServices.s1.items.i1'), t('otherServices.s1.items.i2'), t('otherServices.s1.items.i3')] },
        { title: t('otherServices.s2.title'), items: [t('otherServices.s2.items.i1'), t('otherServices.s2.items.i2'), t('otherServices.s2.items.i3')] },
        { title: t('otherServices.s3.title'), items: [t('otherServices.s3.items.i1'), t('otherServices.s3.items.i2'), t('otherServices.s3.items.i3')] },
        { title: t('otherServices.s4.title'), items: [t('otherServices.s4.items.i1'), t('otherServices.s4.items.i2'), t('otherServices.s4.items.i3')] },
        { title: t('otherServices.s5.title'), items: [t('otherServices.s5.items.i1'), t('otherServices.s5.items.i2'), t('otherServices.s5.items.i3')] },
        { title: t('otherServices.s6.title'), items: [t('otherServices.s6.items.i1'), t('otherServices.s6.items.i2'), t('otherServices.s6.items.i3')] },
        { title: t('otherServices.s7.title'), items: [t('otherServices.s7.items.i1'), t('otherServices.s7.items.i2')] },
        { title: t('otherServices.s8.title'), items: [t('otherServices.s8.items.i1'), t('otherServices.s8.items.i2'), t('otherServices.s8.items.i3')] },
        { title: t('otherServices.s9.title'), items: [t('otherServices.s9.items.i1'), t('otherServices.s9.items.i2'), t('otherServices.s9.items.i3')] },
        { title: t('otherServices.s10.title'), items: [t('otherServices.s10.items.i1'), t('otherServices.s10.items.i2'), t('otherServices.s10.items.i3')] },
        { title: t('otherServices.s11.title'), items: [t('otherServices.s11.items.i1'), t('otherServices.s11.items.i2'), t('otherServices.s11.items.i3')] },
        { title: t('otherServices.s12.title'), items: [t('otherServices.s12.items.i1'), t('otherServices.s12.items.i2')] }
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
                        Digital Marketing Performance Metrics
                    </h2>
                    <StatGrid
                        metrics={[
                            {
                                value: serviceMetricsData.successRate,
                                label: t('metrics.label1'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 4,
                                icon: LuTarget,
                                colorScheme: "blue"
                            },
                            {
                                value: serviceMetricsData.avgProjectTimeline,
                                label: t('metrics.label2'),
                                icon: LuClock,
                                colorScheme: "blue"
                            },
                            {
                                value: serviceMetricsData.clientRetention,
                                label: t('metrics.label3'),
                                suffix: "%",
                                trend: "up",
                                trendValue: 3,
                                icon: LuRefreshCw,
                                colorScheme: "blue"
                            },
                            {
                                value: serviceMetricsData.roiImprovement,
                                label: t('metrics.label4'),
                                suffix: "x",
                                trend: "up",
                                trendValue: 18,
                                icon: LuDollarSign,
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
            </div>
<div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyUs.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyUs.subtitle')}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
            </div>
<div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('process.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('process.subtitle')}</p>
                </div>
                <div className="max-w-4xl mx-auto space-y-12">
                    {processSteps.map((step, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-8 items-center">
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
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('marketingServices.title')}</h2>
                    <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
                        {t('marketingServices.subtitle')}
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {marketingServices.map((service, index) => (
                        <ServiceImageCard key={index} title={service.title} items={service.items} imageId={service.imageId} />
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-2xl font-bold font-headline mb-8 text-primary text-center">{t('otherServices.title')}</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {otherMarketingServices.map((service, index) => (
                        <ServiceTextCard key={index} title={service.title} items={service.items} />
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





