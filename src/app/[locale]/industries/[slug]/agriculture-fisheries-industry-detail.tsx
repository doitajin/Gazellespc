'use client';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LuDollarSign, LuTrendingUp, LuSettings, LuClock, LuTractor, LuCircleCheck, LuLightbulb, LuUsers, LuChartBar, LuFileText, LuBot, LuLeaf, LuFish, LuSearch, LuRoute, LuShield, LuGlobe, LuChartLine, LuShieldCheck, LuCamera, LuCalendar, LuBuilding, LuSmartphone, LuHouse, LuCode, LuServer, LuCloud, LuHeartPulse, LuMap, LuStar, LuGraduationCap, LuSchool, LuLaptop, LuShoppingCart } from 'react-icons/lu';
import RippleImage from "@/components/ripple-image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";

// Import industry metrics
import industryMetrics from "@/lib/metrics/industryMetrics.json";

export default function AgricultureFisheriesIndustryDetail() {
    const t = useTranslations("Industries.agriculture-digital-marketing-muscat");
    const Image = PlaceHolderImages.find(p => p.id === 'industry-agriculture-tech');

    // Get the industry data for agriculture and fisheries
    // Note: The key in the JSON is "agriculture-digital-marketing-muscat" based on the translation key used above.
    const industryData = industryMetrics["agriculture-digital-marketing-muscat"];

    const keyBenefits = [
        { icon: LuLeaf, title: t('keyBenefits.b1.title'), description: t('keyBenefits.b1.description') },
        { icon: LuFish, title: t('keyBenefits.b2.title'), description: t('keyBenefits.b2.description') },
        { icon: LuChartBar, title: t('keyBenefits.b3.title'), description: t('keyBenefits.b3.description') },
        { icon: LuCircleCheck, title: t('keyBenefits.b4.title'), description: t('keyBenefits.b4.description') },
        { icon: LuBot, title: t('keyBenefits.b5.title'), description: t('keyBenefits.b5.description') },
        { icon: LuUsers, title: t('keyBenefits.b6.title'), description: t('keyBenefits.b6.description') },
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
        { icon: LuTractor, title: t('techSolutions.s1.title'), description: t('techSolutions.s1.description') },
        { icon: LuRoute, title: t('techSolutions.s2.title'), description: t('techSolutions.s2.description') },
        { icon: LuSearch, title: t('techSolutions.s3.title'), description: t('techSolutions.s3.description') },
        { icon: LuBot, title: t('techSolutions.s4.title'), description: t('techSolutions.s4.description') },
    ];

    return (
        <div className="space-y-24">
            

                {/* Customer Problem Section */}
                <div className="mb-16 max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
                    <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
                </div><div>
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
                    Agriculture & Fisheries Performance Metrics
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
                                trendValue: 1,
                                icon: LuTrendingUp,
                            colorScheme: "blue"
                        },
                        {
                            value: industryData.yieldIncrease,
                            label: "Yield Increase",
                            suffix: "%",
                            trend: "up",
                            trendValue: 2,
                                icon: LuSettings,
                                colorScheme: "blue"
                            },
                            {
                                value: industryData.profitMarginImprovement,
                                label: "Profit Margin Improvement",
                                suffix: "%",
                                trend: "up",
                                trendValue: 3,
                                icon: LuClock,
                            colorScheme: "blue"
                        }
                    ]}
                />
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 md:order-2">
                    <h2 className="text-3xl font-bold font-headline text-primary">{t('traceability.title')}</h2>
                    <p className="text-muted-foreground text-lg">{t('traceability.description')}</p>
                </div>
                {Image && (
                    <div className="w-full md:order-1 aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                        <RippleImage imageUrl={Image.imageUrl} alt={t('traceability.title')} data-ai-hint={Image.imageHint} />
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

            {/* Why Gazelle Section */}
            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('whyGazelle.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-3xl mx-auto">{t('whyGazelle.subtitle')}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {t.raw('whyGazelle.items').map((item: any, index: number) => {
                        const IconComponent = ({icon}: {icon: string}) => {
                            switch(icon) {
                                case 'LuShield': return <LuShield className="h-10 w-10 text-accent" />;
                                case 'LuGlobe': return <LuGlobe className="h-10 w-10 text-accent" />;
                                case 'LuChartLine': return <LuChartLine className="h-10 w-10 text-accent" />;
                                case 'LuChartBar': return <LuChartBar className="h-10 w-10 text-accent" />;
                                case 'LuUsers': return <LuUsers className="h-10 w-10 text-accent" />;
                                case 'LuSettings': return <LuSettings className="h-10 w-10 text-accent" />;
                                case 'LuShieldCheck': return <LuShieldCheck className="h-10 w-10 text-accent" />;
                                case 'LuRoute': return <LuRoute className="h-10 w-10 text-accent" />;
                                case 'LuFileText': return <LuFileText className="h-10 w-10 text-accent" />;
                                case 'LuLeaf': return <LuLeaf className="h-10 w-10 text-accent" />;
                                case 'LuTrendingUp': return <LuTrendingUp className="h-10 w-10 text-accent" />;
                                case 'LuCamera': return <LuCamera className="h-10 w-10 text-accent" />;
                                case 'LuCalendar': return <LuCalendar className="h-10 w-10 text-accent" />;
                                case 'LuBuilding': return <LuBuilding className="h-10 w-10 text-accent" />;
                                case 'LuSmartphone': return <LuSmartphone className="h-10 w-10 text-accent" />;
                                case 'LuHouse': return <LuHouse className="h-10 w-10 text-accent" />;
                                case 'LuCode': return <LuCode className="h-10 w-10 text-accent" />;
                                case 'LuServer': return <LuServer className="h-10 w-10 text-accent" />;
                                case 'LuCloud': return <LuCloud className="h-10 w-10 text-accent" />;
                                case 'LuHeartPulse': return <LuHeartPulse className="h-10 w-10 text-accent" />;
                                case 'LuMap': return <LuMap className="h-10 w-10 text-accent" />;
                                case 'LuStar': return <LuStar className="h-10 w-10 text-accent" />;
                                case 'LuGraduationCap': return <LuGraduationCap className="h-10 w-10 text-accent" />;
                                case 'LuSchool': return <LuSchool className="h-10 w-10 text-accent" />;
                                case 'LuLaptop': return <LuLaptop className="h-10 w-10 text-accent" />;
                                case 'LuShoppingCart': return <LuShoppingCart className="h-10 w-10 text-accent" />;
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

            {/* Story Section */}
            <div>
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('story.title')}</h2>
                    <p className="text-lg text-muted-foreground max-w-4xl mx-auto">{t('story.paragraph')}</p>
                </div>
            </div>

            {/* FAQ Section */}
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

            {/* CTA Section */}
            <div>
                <div className="max-w-3xl mx-auto text-center bg-secondary/30 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('cta.title')}</h2>
                    <p className="text-lg text-muted-foreground mb-8">{t('cta.description')}</p>
                    <Link href="/contact" className="inline-flex items-center justify-center h-12 px-8 text-base font-medium text-white bg-accent rounded-full hover:bg-accent/90 transition-colors">
                        {t('cta.button')}
                    </Link>
                </div>
            </div>
        </div>
    );
}



