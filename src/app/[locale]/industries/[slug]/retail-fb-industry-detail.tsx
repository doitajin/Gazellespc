'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LuDollarSign, LuTrendingUp, LuShoppingCart, LuSmartphone, LuMap, LuUsers, LuStore, LuLightbulb, LuCircleCheck, LuStar } from 'react-icons/lu';
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";

import industryMetrics from "@/lib/metrics/industryMetrics.json";

export default function RetailFbIndustryDetail() {
    const t = useTranslations("Industries.retail-and-fb-digital-marketing-muscat");
    const industryData = industryMetrics["retail-and-fb-digital-marketing-muscat"];

    const keyBenefits = [
        { icon: LuMap, title: t('keyBenefits.b1.title'), description: t('keyBenefits.b1.description') },
        { icon: LuShoppingCart, title: t('keyBenefits.b2.title'), description: t('keyBenefits.b2.description') },
        { icon: LuUsers, title: t('keyBenefits.b3.title'), description: t('keyBenefits.b3.description') },
        { icon: LuSmartphone, title: t('keyBenefits.b4.title'), description: t('keyBenefits.b4.description') },
        { icon: LuStore, title: t('keyBenefits.b5.title'), description: t('keyBenefits.b5.description') },
        { icon: LuCircleCheck, title: t('keyBenefits.b6.title'), description: t('keyBenefits.b6.description') },
    ];

    const coreFeatures = [
        { title: t('coreFeatures.f1.title'), description: t('coreFeatures.f1.description') },
        { title: t('coreFeatures.f2.title'), description: t('coreFeatures.f2.description') },
        { title: t('coreFeatures.f3.title'), description: t('coreFeatures.f3.description') },
        { title: t('coreFeatures.f4.title'), description: t('coreFeatures.f4.description') },
        { title: t('coreFeatures.f5.title'), description: t('coreFeatures.f5.description') },
        { title: t('coreFeatures.f6.title'), description: t('coreFeatures.f6.description') },
    ];

    return (
        <div className="space-y-24">

            <div className="mb-16 max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
                <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('hero.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('hero.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {keyBenefits.map((item, index) => (
                        <GlowCard key={index} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="text-center p-6 bg-secondary/30 h-full border-0 shadow-none">
                                <div className="flex justify-center mb-4">
                                    <item.icon className="h-10 w-10 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                                <p className="text-muted-foreground">{item.description}</p>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    Retail & F&B Performance Metrics
                </h2>
                <StatGrid
                    metrics={[
                        {
                            value: industryData.marketSize,
                            label: "Market Size",
                            icon: LuDollarSign,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.annualGrowth,
                            label: "Annual Growth",
                            suffix: "%",
                            trend: "up",
                            trendValue: 1.2,
                            icon: LuTrendingUp,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.onlineSalesGrowth,
                            label: "Online Sales Growth",
                            suffix: "%",
                            trend: "up",
                            trendValue: 8,
                            icon: LuShoppingCart,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.averageOrderValue,
                            label: "Average Order Value",
                            trend: "up",
                            trendValue: 5,
                            icon: LuStar,
                            colorScheme: "blue"
                        }
                    ]}
                />
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('drivingSales.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('drivingSales.description')}</p>
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('coreFeatures.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('coreFeatures.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {coreFeatures.map((item, index) => (
                        <GlowCard key={index} glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="h-full border-0 bg-transparent shadow-none">
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl text-accent">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground">{item.description}</p>
                                </CardContent>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyGazelle.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyGazelle.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {t.raw('whyGazelle.items').map((item: any, index: number) => {
                        const IconComponent = ({ icon }: { icon: string }) => {
                            switch (icon) {
                                case 'LuShoppingCart': return <LuShoppingCart className="h-10 w-10 text-accent" />;
                                case 'LuSmartphone': return <LuSmartphone className="h-10 w-10 text-accent" />;
                                case 'LuMap': return <LuMap className="h-10 w-10 text-accent" />;
                                case 'LuUsers': return <LuUsers className="h-10 w-10 text-accent" />;
                                case 'LuStore': return <LuStore className="h-10 w-10 text-accent" />;
                                case 'LuLightbulb': return <LuLightbulb className="h-10 w-10 text-accent" />;
                                default: return null;
                            }
                        };
                        return (
                            <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                                <Card className="text-center p-6 bg-secondary/30 h-full border-0 shadow-none">
                                    <div className="flex justify-center mb-4">
                                        <IconComponent icon={item.icon} />
                                    </div>
                                    <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">{item.description}</p>
                                </Card>
                            </GlowCard>
                        );
                    })}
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
                    <Accordion type="single" collapsible className="w-full">
                        {[1, 2, 3, 4].map((num) => (
                            <AccordionItem key={num} value={`item-${num}`} className="border-border/50">
                                <AccordionTrigger className="text-left font-headline text-lg hover:no-underline">{t(`faq.q${num}`)}</AccordionTrigger>
                                <AccordionContent className="text-base text-muted-foreground">{t(`faq.a${num}`)}</AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>


        </div>
    );
}
