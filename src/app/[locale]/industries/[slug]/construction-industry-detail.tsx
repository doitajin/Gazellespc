'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { HardHat, CheckCircle, Lightbulb, Users, BarChart, FileText, Bot, Building, Search, ArrowRight, Layers } from 'lucide-react';
import RippleImage from "@/components/ripple-image";
import { useTranslations } from "next-intl";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import industry metrics
import industryMetrics from "@/lib/metrics/industryMetrics.json";

export default function ConstructionIndustryDetail() {
    const t = useTranslations("Industries.construction-digital-marketing-muscat");
    const image = PlaceHolderImages.find(p => p.id === 'industry-construction-portfolio');

    // Get the industry data for construction
    const industryData = industryMetrics["construction-digital-marketing-muscat"];

    const keyBenefits = [
        { icon: BarChart, title: t('keyBenefits.b1.title'), description: t('keyBenefits.b1.description') },
        { icon: Users, title: t('keyBenefits.b2.title'), description: t('keyBenefits.b2.description') },
        { icon: HardHat, title: t('keyBenefits.b3.title'), description: t('keyBenefits.b3.description') },
        { icon: Building, title: t('keyBenefits.b4.title'), description: t('keyBenefits.b4.description') },
        { icon: Bot, title: t('keyBenefits.b5.title'), description: t('keyBenefits.b5.description') },
        { icon: Lightbulb, title: t('keyBenefits.b6.title'), description: t('keyBenefits.b6.description') },
    ];

    const coreWebsiteFeatures = [
        { title: t('coreFeatures.f1.title'), description: t('coreFeatures.f1.description') },
        { title: t('coreFeatures.f2.title'), description: t('coreFeatures.f2.description') },
        { title: t('coreFeatures.f3.title'), description: t('coreFeatures.f3.description') },
        { title: t('coreFeatures.f4.title'), description: t('coreFeatures.f4.description') },
        { title: t('coreFeatures.f5.title'), description: t('coreFeatures.f5.description') },
        { title: t('coreFeatures.f6.title'), description: t('coreFeatures.f6.description') },
    ];

    const techSolutions = [
        { icon: Layers, title: t('techSolutions.s1.title'), description: t('techSolutions.s1.description') },
        { icon: Bot, title: t('techSolutions.s2.title'), description: t('techSolutions.s2.description') },
        { icon: Search, title: t('techSolutions.s3.title'), description: t('techSolutions.s3.description') },
        { icon: CheckCircle, title: t('techSolutions.s4.title'), description: t('techSolutions.s4.description') },
    ];

    return (
        <div className="space-y-24">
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

            {/* Metrics Section */}
            <div className="mb-12">
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    Construction Industry Performance Metrics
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
                            trendValue: 1,
                            icon: <span className="text-blue-600">📈</span>,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.projectDelayReduction,
                            label: "Project Delay Reduction",
                            suffix: "%",
                            trend: "down",
                            trendValue: 2,
                            icon: <span className="text-blue-600">⏱️</span>,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.productivityIncrease,
                            label: "Productivity Increase",
                            suffix: "%",
                            trend: "up",
                            trendValue: 3,
                            icon: <span className="text-blue-600">👷</span>,
                            colorScheme: "blue"
                        }
                    ]}
                />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-headline text-primary">{t('masterpieces.title')}</h2>
                    <p className="text-muted-foreground text-lg">{t('masterpieces.description')}</p>
                </div>
                {image && (
                    <div className="w-full aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                        <RippleImage imageUrl={image.imageUrl} alt={t('masterpieces.title')} data-ai-hint={image.imageHint} />
                    </div>
                )}
            </div>

            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('coreFeatures.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('coreFeatures.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {coreWebsiteFeatures.map((item, index) => (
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
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('techSolutions.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('techSolutions.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {techSolutions.map((item, index) => (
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