'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle, Info, LineChart, Users, FileText, Briefcase, Handshake, Brain, Lock, Vibrate, Globe, Search, Code, Eye } from 'lucide-react';
import RippleImage from "@/components/ripple-image";
import { useTranslations } from "next-intl";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import industry metrics
import industryMetrics from "@/lib/metrics/industryMetrics.json";

export default function OilGasIndustryDetail() {
    const t = useTranslations("Industries.oil-and-gas-digital-solutions-muscat");
    const industryData = industryMetrics["oil-and-gas-digital-solutions-muscat"];
    const financeImage = PlaceHolderImages.find(p => p.id === 'industry-oil-gas-finance');
    const projectImage = PlaceHolderImages.find(p => p.id === 'industry-oil-gas-project');

    const keyBenefits = [
        { icon: Info, title: t('keyBenefits.b1.title'), description: t('keyBenefits.b1.description') },
        { icon: Eye, title: t('keyBenefits.b2.title'), description: t('keyBenefits.b2.description') },
        { icon: LineChart, title: t('keyBenefits.b3.title'), description: t('keyBenefits.b3.description') },
        { icon: Users, title: t('keyBenefits.b4.title'), description: t('keyBenefits.b4.description') },
        { icon: FileText, title: t('keyBenefits.b5.title'), description: t('keyBenefits.b5.description') },
        { icon: Briefcase, title: t('keyBenefits.b6.title'), description: t('keyBenefits.b6.description') },
    ];

    const expertiseTopics = [
        { title: t('expertise.e1.title'), description: t('expertise.e1.description') },
        { title: t('expertise.e2.title'), description: t('expertise.e2.description') },
        { title: t('expertise.e3.title'), description: t('expertise.e3.description') },
        { title: t('expertise.e4.title'), description: t('expertise.e4.description') },
    ];

    const collaborationTopics = [
        { icon: Briefcase, title: t('collaboration.c1.title'), description: t('collaboration.c1.description') },
        { icon: Handshake, title: t('collaboration.c2.title'), description: t('collaboration.c2.description') },
        { icon: Users, title: t('collaboration.c3.title'), description: t('collaboration.c3.description') },
    ];

    const knowledgeTopics = [
        { icon: Brain, title: t('knowledge.k1.title'), description: t('knowledge.k1.description') },
        { icon: FileText, title: t('knowledge.k2.title'), description: t('knowledge.k2.description') },
        { icon: Globe, title: t('knowledge.k3.title'), description: t('knowledge.k3.description') },
    ];

    const userExperienceTopics = [
        { icon: Search, title: t('ux.u1.title'), description: t('ux.u1.description') },
        { icon: Globe, title: t('ux.u2.title'), description: t('ux.u2.description') },
        { icon: Lock, title: t('ux.u3.title'), description: t('ux.u3.description') },
        { icon: Vibrate, title: t('ux.u4.title'), description: t('ux.u4.description') },
    ];


    return (
        <div className="space-y-24">
            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('keyBenefits.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('keyBenefits.subtitle')}</p>
                </div>

                {/* Metrics Section */}
                <section className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4 text-center">
                        Oil & Gas Industry Performance Metrics
                    </h2>
                    <StatGrid
                        metrics={[
                            {
                                value: industryData.marketSize,
                                label: "Market Size",
                                icon: <span className="text-blue-600">💰</span>,
                                colorScheme: "blue"
                            },
                            {
                                value: industryData.annualGrowth,
                                label: "Annual Growth",
                                suffix: "%",
                                trend: "up",
                                trendValue: 1.2,
                                icon: <span className="text-blue-600">📈</span>,
                                colorScheme: "blue"
                            },
                            {
                                value: industryData.digitalAdoptionRate,
                                label: "Digital Adoption Rate",
                                suffix: "%",
                                trend: "up",
                                trendValue: 8,
                                icon: <span className="text-blue-600">📱</span>,
                                colorScheme: "blue"
                            },
                            {
                                value: industryData.costReductionPotential,
                                label: "Cost Reduction Potential",
                                suffix: "%",
                                trend: "up",
                                trendValue: 5,
                                icon: <span className="text-blue-600">💡</span>,
                                colorScheme: "blue"
                            }
                        ]}
                    />
                </section>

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

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('expertise.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('expertise.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {expertiseTopics.map((item, index) => (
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

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline text-primary">{t('investorRelations.title')}</h2>
                    <p className="text-muted-foreground text-lg">{t('investorRelations.description')}</p>
                </div>
                {financeImage && (
                    <div className="w-full aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                        <RippleImage imageUrl={financeImage.imageUrl} alt={t('investorRelations.title')} data-ai-hint={financeImage.imageHint} />
                    </div>
                )}
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 md:order-2">
                    <h2 className="text-3xl font-bold font-headline text-primary">{t('projectShowcase.title')}</h2>
                    <p className="text-muted-foreground text-lg">{t('projectShowcase.description')}</p>
                </div>
                {projectImage && (
                    <div className="w-full md:order-1 aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                        <RippleImage imageUrl={projectImage.imageUrl} alt={t('projectShowcase.title')} data-ai-hint={projectImage.imageHint} />
                    </div>
                )}
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('collaboration.title')}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {collaborationTopics.map((item, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <Card className="p-6 bg-secondary/30 h-full border-0 shadow-none">
                                <div className="flex items-start gap-4 h-full">
                                    <div className="p-3 bg-accent/10 rounded-lg text-accent">
                                        <item.icon className="h-8 w-8" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold font-headline mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground text-sm">{item.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </GlowCard>
                    ))}
                </div>
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('knowledge.title')}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {knowledgeTopics.map((item, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <Card className="p-6 text-center h-full border-0 bg-transparent shadow-none">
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

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('ux.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('ux.subtitle')}</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {userExperienceTopics.map((item, index) => (
                        <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                            <div className="p-6 rounded-lg bg-secondary/30 space-y-3 h-full">
                                <item.icon className="h-8 w-8 text-accent" />
                                <h3 className="text-lg font-bold font-headline">{item.title}</h3>
                                <p className="text-muted-foreground text-sm">{item.description}</p>
                            </div>
                        </GlowCard>
                    ))}
                </div>
            </div>
        </div>
    );
}