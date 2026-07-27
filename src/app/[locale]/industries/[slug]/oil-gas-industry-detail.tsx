'use client';

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { LuDollarSign, LuTrendingUp, LuSmartphone, LuLightbulb, LuCircleCheck, LuInfo, LuChartLine, LuUsers, LuFileText, LuBriefcase, LuHandshake, LuBrain, LuLock, LuVibrate, LuGlobe, LuSearch, LuCode, LuEye, LuShield, LuSettings, LuChartBar, LuShieldCheck, LuRoute, LuLeaf, LuCamera, LuCalendar, LuBuilding, LuHouse, LuServer, LuCloud, LuHeartPulse, LuMap, LuStar, LuGraduationCap, LuSchool, LuLaptop, LuShoppingCart } from 'react-icons/lu';
import RippleImage from "@/components/ripple-image";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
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
        { icon: LuInfo, title: t('keyBenefits.b1.title'), description: t('keyBenefits.b1.description') },
        { icon: LuEye, title: t('keyBenefits.b2.title'), description: t('keyBenefits.b2.description') },
        { icon: LuChartLine, title: t('keyBenefits.b3.title'), description: t('keyBenefits.b3.description') },
        { icon: LuUsers, title: t('keyBenefits.b4.title'), description: t('keyBenefits.b4.description') },
        { icon: LuFileText, title: t('keyBenefits.b5.title'), description: t('keyBenefits.b5.description') },
        { icon: LuBriefcase, title: t('keyBenefits.b6.title'), description: t('keyBenefits.b6.description') },
    ];

    const expertiseTopics = [
        { title: t('expertise.e1.title'), description: t('expertise.e1.description') },
        { title: t('expertise.e2.title'), description: t('expertise.e2.description') },
        { title: t('expertise.e3.title'), description: t('expertise.e3.description') },
        { title: t('expertise.e4.title'), description: t('expertise.e4.description') },
    ];

    const collaborationTopics = [
        { icon: LuBriefcase, title: t('collaboration.c1.title'), description: t('collaboration.c1.description') },
        { icon: LuHandshake, title: t('collaboration.c2.title'), description: t('collaboration.c2.description') },
        { icon: LuUsers, title: t('collaboration.c3.title'), description: t('collaboration.c3.description') },
    ];

    const knowledgeTopics = [
        { icon: LuBrain, title: t('knowledge.k1.title'), description: t('knowledge.k1.description') },
        { icon: LuFileText, title: t('knowledge.k2.title'), description: t('knowledge.k2.description') },
        { icon: LuGlobe, title: t('knowledge.k3.title'), description: t('knowledge.k3.description') },
    ];

    const userExperienceTopics = [
        { icon: LuSearch, title: t('ux.u1.title'), description: t('ux.u1.description') },
        { icon: LuGlobe, title: t('ux.u2.title'), description: t('ux.u2.description') },
        { icon: LuLock, title: t('ux.u3.title'), description: t('ux.u3.description') },
        { icon: LuVibrate, title: t('ux.u4.title'), description: t('ux.u4.description') },
    ];


    return (
        <div className="space-y-24">
            

                {/* Customer Problem Section */}
                <div className="mb-16 max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold font-headline mb-4 text-primary">{t('customerProblem.title')}</h2>
                    <p className="text-lg text-muted-foreground">{t('customerProblem.description')}</p>
                </div><div>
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
                                value: industryData.digitalAdoptionRate,
                                label: "Digital Adoption Rate",
                                suffix: "%",
                                trend: "up",
                                trendValue: 8,
                                icon: LuSmartphone,
                                colorScheme: "blue"
                            },
                            {
                                value: industryData.costReductionPotential,
                                label: "Cost Reduction Potential",
                                suffix: "%",
                                trend: "up",
                                trendValue: 5,
                                icon: LuLightbulb,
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
