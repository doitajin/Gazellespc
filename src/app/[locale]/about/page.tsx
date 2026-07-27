import { LuBuilding, LuTarget, LuEye, LuHeartHandshake, LuMessageCircle, LuGlobe, LuClock, LuSmartphone, LuCalendar, LuRocket, LuSmile, LuUsers } from 'react-icons/lu';
import type { Metadata } from 'next';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Breadcrumbs from "@/components/breadcrumbs";
import RippleImage from "@/components/ripple-image";
import { Timeline } from "@/components/ui/timeline";
import { Spotlight } from "@/components/ui/spotlight";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Badge } from "@/components/ui/badge";
import { GlowCard } from "@/components/ui/spotlight-card";
import StatGrid from "@/components/ui/stat-grid";
import { cn } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Import company metrics
import companyMetrics from "@/lib/metrics/companyMetrics.json";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations({ locale, namespace: 'AboutPage' });

    const title = t('seo.title');
    const description = t('seo.description');

    return {
        title,
        description,
        alternates: {
            canonical: `/${locale}/about`,
            languages: {
                'en': '/en/about',
                'ar': '/ar/about',
                'x-default': '/en/about',
            },
        },
        openGraph: {
            title: `${title} | Gazelle SPC`,
            description,
            url: 'https://www.gazellespc.com/about',
            type: 'website',
            images: [
                {
                    url: '/og-image.png',
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${title} | Gazelle SPC`,
            description,
            images: ['/og-image.png'],
        },
    };
}

const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Gazelle SPC',
    description: "Discover the story behind Gazelle SPC, a digital agency in Muscat. Meet our team of developers, designers, and strategists serving businesses in Oman.",
    url: 'https://www.gazellespc.com/about',
    mainEntity: {
        '@type': 'Organization',
        name: 'Gazelle SPC',
        url: 'https://www.gazellespc.com',
        logo: 'https://www.gazellespc.com/logo.png'
    },
};

export type TeamMember = {
    name: string;
    role: string;
    imageId: string;
    isFounder?: boolean;
    bio?: string;
};

const teamMembers: TeamMember[] = [
    {
        name: "Ajin Ananthan",
        role: "ceoRole",
        imageId: "team-ajin-ananthan",
        isFounder: true,
        bio: "ceoBio"
    },
    {
        name: "Ananthi D",
        role: "vpRole",
        imageId: "team-ananthi-d"
    },
    {
        name: "Ceryl Thompson",
        role: "marketingPartnerRole",
        imageId: "team-ceryl-thompson"
    },
    {
        name: "Aravind A",
        role: "consultantRole",
        imageId: "team-aravind-a"
    },
    {
        name: "Sakthivel",
        role: "leadSoftwareEngineerRole",
        imageId: "team-sakthivel"
    },
    {
        name: "Mary Ponsiya",
        role: "leadMobileEngineerRole",
        imageId: "team-mary-ponsiya"
    },
    {
        name: "Franklin",
        role: "srWebArchitectRole",
        imageId: "team-franklin"
    },
];

const values = [
    {
        icon: <LuMessageCircle className="h-8 w-8 text-accent" />,
        title: "clientCentric",
        description: "clientCentricDesc",
    },
    {
        icon: <LuGlobe className="h-8 w-8 text-accent" />,
        title: "innovation",
        description: "innovationDesc",
    },
    {
        icon: <LuClock className="h-8 w-8 text-accent" />,
        title: "resultsDriven",
        description: "resultsDrivenDesc",
    },
    {
        icon: <LuSmartphone className="h-8 w-8 text-accent" />,
        title: "integrity",
        description: "integrityDesc",
    }
];

const teamQualities = [
    {
        title: "qualities.creatives.title",
        description: "qualities.creatives.description",
        imageId: "about-qualities-creatives",
        className: "md:col-span-2",
    },
    {
        title: "qualities.collaboration.title",
        description: "qualities.collaboration.description",
        imageId: "about-qualities-collaboration",
        className: "md:col-span-1",
    },
    {
        title: "qualities.learning.title",
        description: "qualities.learning.description",
        imageId: "about-qualities-learning",
        className: "md:col-span-1",
    },
    {
        title: "qualities.clientFocus.title",
        description: "qualities.clientFocus.description",
        imageId: "about-qualities-client-focus",
        className: "md:col-span-2",
    },
    {
        title: "qualities.excellence.title",
        description: "qualities.excellence.description",
        imageId: "about-qualities-excellence",
        className: "md:col-span-3",
    },
];

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);
    const t = await getTranslations('AboutPage');
    const tTeam = await getTranslations('Team');
    const tValues = await getTranslations('Values');
    const tQualities = await getTranslations('AboutPage');
    const aboutTeamworkImage = PlaceHolderImages.find(p => p.id === 'about-teamwork');

    const historyData = [
        {
            title: "2015",
            content: t.rich('History.2015', { strong: (chunks) => <strong>{chunks}</strong> })
        },
        {
            title: "2018",
            content: t.rich('History.2018', { strong: (chunks) => <strong>{chunks}</strong> })
        },
        {
            title: "2020",
            content: t.rich('History.2020', { strong: (chunks) => <strong>{chunks}</strong> })
        },
        {
            title: "2022",
            content: t.rich('History.2022', { strong: (chunks) => <strong>{chunks}</strong> })
        },
        {
            title: "2024",
            content: t.rich('History.2024', { strong: (chunks) => <strong>{chunks}</strong> })
        },
    ];

    const companyData = companyMetrics.companyOverview;
    const growthData = companyMetrics.growthMetrics;

    return (
        <div className="bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
            />
            <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
                <Spotlight />
                <div className="container px-4 md:px-6 flex flex-col items-center justify-center relative z-10">
                    <div className="flex flex-col items-center justify-center space-y-4 text-center">
                        <div className="space-y-3">
                            <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl font-headline">
                                {t('title')}
                            </h1>
                            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                                {t('subtitle')}
                            </p>
                        </div>
                        <div className="mt-6 flex justify-center">
                            <Breadcrumbs pageTitle={t('title')} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto">
                    {/* Metrics Section */}
                    <div className="mb-12">
                        <h2 className="text-2xl font-semibold mb-4 text-center">
                            {t('metrics.title')}
                        </h2>
                        <StatGrid
                            metrics={[
                                {
                                    value: companyData.yearsInBusiness,
                                    label: t('metrics.yearsInBusiness'),
                                    icon: <LuCalendar className="h-8 w-8" />,
                                    colorScheme: "blue"
                                },
                                {
                                    value: companyData.projectsCompleted,
                                    label: t('metrics.projectsCompleted'),
                                    icon: <LuRocket className="h-8 w-8" />,
                                    colorScheme: "blue"
                                },
                                {
                                    value: companyData.clientSatisfactionRate,
                                    label: t('metrics.clientSatisfactionRate'),
                                    suffix: "%",
                                    trend: "up",
                                    trendValue: 2,
                                    icon: <LuSmile className="h-8 w-8" />,
                                    colorScheme: "green"
                                },
                                {
                                    value: companyData.teamSize,
                                    label: t('metrics.teamSize'),
                                    icon: <LuUsers className="h-8 w-8" />,
                                    colorScheme: "blue"
                                }
                            ]}
                        />
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <GlowCard glowColor="purple" customSize={true} className="w-fit">
                                    <div className="p-3 bg-accent/10 text-accent rounded-lg">
                                        <LuTarget className="h-8 w-8" />
                                    </div>
                                </GlowCard>
                                <div>
                                    <h2 className="text-2xl font-light font-headline mb-2">{t('missionTitle')}</h2>
                                    <p className="text-muted-foreground text-lg">
                                        {t('missionDescription')}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <GlowCard glowColor="purple" customSize={true} className="w-fit">
                                    <div className="p-3 bg-accent/10 text-accent rounded-lg">
                                        <LuEye className="h-8 w-8" />
                                    </div>
                                </GlowCard>
                                <div>
                                    <h2 className="text-2xl font-light font-headline mb-2">{t('visionTitle')}</h2>
                                    <p className="text-muted-foreground text-lg">
                                        {t('visionDescription')}
                                    </p>
                                </div>
                            </div>
                        </div>
                        {aboutTeamworkImage && (
                            <div className="w-full aspect-[4/3] rounded-lg shadow-lg overflow-hidden">
                                <RippleImage imageUrl={aboutTeamworkImage.imageUrl} alt={t('teamTitle')} data-ai-hint={aboutTeamworkImage.imageHint} />
                            </div>
                        )}
                    </div>

                    <div className="text-center my-24">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">
                            {t('journeyTitle')}
                        </h2>
                        <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
                            {t('journeySubtitle')}
                        </p>
                    </div>
                    <Timeline data={historyData} />

                    <div className="max-w-3xl mx-auto text-center my-24">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">{t('promiseTitle')}</h2>
                        <p className="text-muted-foreground text-lg mt-4">
                            {t('promiseDescription')}
                        </p>
                    </div>

                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">
                            {t('teamTitle')}
                        </h2>
                        <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
                            {t('teamSubtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-24">
                        {teamMembers.map((member) => {
                            const image = PlaceHolderImages.find(p => p.id === member.imageId);
                            return (
                                <GlowCard
                                    key={member.name}
                                    glowColor="blue"
                                    customSize={true}
                                    className={cn("w-full h-full", {
                                        "md:col-span-2 lg:col-span-4": member.isFounder
                                    })}
                                >
                                    <Card className={cn("group overflow-hidden rounded-lg text-center h-full w-full border-0 bg-transparent shadow-none")}>
                                        {member.isFounder ? (
                                            <div className="flex flex-col items-center md:flex-row md:gap-8 p-4">
                                                <div className="relative md:w-1/4 flex-shrink-0">
                                                    <Badge variant="secondary" className="absolute top-2 right-2 z-10 bg-accent text-accent-foreground">
                                                        {tTeam('founder')}
                                                    </Badge>
                                                    <div className="aspect-square w-full overflow-hidden">
                                                        {image && (
                                                            <Image
                                                                src={image.imageUrl}
                                                                alt={member.name}
                                                                width={400}
                                                                height={400}
                                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:shadow-lg"
                                                                data-ai-hint={image.imageHint}
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="p-6 md:w-3/4 md:text-left">
                                                    <h3 className="text-xl font-light font-headline">{member.name}</h3>
                                                    <p className="text-muted-foreground mt-1">{tTeam(member.role as any)}</p>
                                                    {member.bio && (
                                                        <p className="text-foreground/80 mt-4 text-lg">
                                                            {tTeam(member.bio as any)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center">
                                                <div className="relative">
                                                    <div className="aspect-square w-full overflow-hidden">
                                                        {image && (
                                                            <Image
                                                                src={image.imageUrl}
                                                                alt={member.name}
                                                                width={400}
                                                                height={400}
                                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:shadow-lg"
                                                                data-ai-hint={image.imageHint}
                                                            />
                                                        )}
                                                    </div>
                                                    <div className="p-4 w-full">
                                                        <h3 className="text-xl font-light font-headline">{member.name}</h3>
                                                        <p className="text-muted-foreground mt-1">{tTeam(member.role as any)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </Card>
                                </GlowCard>
                            )
                        })}
                    </div>

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">
                            {t('qualitiesTitle')}
                        </h2>
                        <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
                            {t('qualitiesSubtitle')}
                        </p>
                    </div>

                    <BentoGrid className="max-w-4xl mx-auto md:auto-rows-[20rem]">
                        {teamQualities.map((item, i) => {
                            const image = PlaceHolderImages.find(p => p.id === item.imageId);
                            return (
                                <BentoGridItem
                                    key={i}
                                    title={tQualities(item.title as any)}
                                    description={tQualities(item.description as any)}
                                    header={image && (
                                        <Image
                                            src={image.imageUrl}
                                            alt={tQualities(item.title as any)}
                                            width={800}
                                            height={400}
                                            className="object-cover w-full h-full rounded-xl"
                                            data-ai-hint={image.imageHint}
                                        />
                                    )}
                                    className={item.className}
                                />
                            )
                        })}
                    </BentoGrid>

                    <div className="text-center mb-12 mt-24">
                        <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline">
                            {t('valuesTitle')}
                        </h2>
                        <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
                            {t('valuesSubtitle')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <GlowCard key={index} glowColor="purple" customSize={true} className="w-full h-full">
                                <Card className="text-center h-full w-full border-0 bg-transparent shadow-none">
                                    <CardHeader className="items-center pb-4">
                                        <div className="p-3 bg-accent/10 rounded-full mb-4">
                                            {value.icon}
                                        </div>
                                        <CardTitle className="font-headline text-xl">{tValues(value.title as any)}</CardTitle>
                                    </CardHeader>
                                    <CardContent className="px-6 pb-6">
                                        <p className="text-muted-foreground">{tValues(value.description as any)}</p>
                                    </CardContent>
                                </Card>
                            </GlowCard>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
