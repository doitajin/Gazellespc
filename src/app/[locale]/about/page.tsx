import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Breadcrumbs from '@/components/breadcrumbs';
import { Timeline } from '@/components/ui/timeline';
import AboutHero from '@/components/sections/about/about-hero';
import AboutMarquee from '@/components/sections/about/about-marquee';
import AboutStory from '@/components/sections/about/about-story';
import AboutTeam, { type AboutTeamMember } from '@/components/sections/about/about-team';
import AboutValues from '@/components/sections/about/about-values';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import companyMetrics from '@/lib/metrics/companyMetrics.json';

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

const teamMemberSeed = [
    { name: 'Ajin Ananthan', role: 'ceoRole', imageId: 'team-ajin-ananthan', isFounder: true, bio: 'ceoBio' },
    { name: 'Ananthi D', role: 'vpRole', imageId: 'team-ananthi-d' },
    { name: 'Ceryl Thompson', role: 'marketingPartnerRole', imageId: 'team-ceryl-thompson' },
    { name: 'Aravind A', role: 'consultantRole', imageId: 'team-aravind-a' },
    { name: 'Sakthivel', role: 'leadSoftwareEngineerRole', imageId: 'team-sakthivel' },
    { name: 'Mary Ponsiya', role: 'leadMobileEngineerRole', imageId: 'team-mary-ponsiya' },
    { name: 'Franklin', role: 'srWebArchitectRole', imageId: 'team-franklin' },
] as const;

const qualityKeys = ['creatives', 'collaboration', 'learning', 'clientFocus', 'excellence'] as const;
const valueKeys = ['clientCentric', 'innovation', 'resultsDriven', 'integrity'] as const;

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    setRequestLocale(locale);

    const t = await getTranslations('AboutPage');
    const tTeam = await getTranslations('Team');
    const tValues = await getTranslations('Values');

    const company = companyMetrics.companyOverview;

    const stats = [
        { value: company.yearsInBusiness, suffix: '+', label: t('metrics.yearsInBusiness') },
        { value: company.projectsCompleted, suffix: '+', label: t('metrics.projectsCompleted') },
        { value: company.clientSatisfactionRate, suffix: '%', label: t('metrics.clientSatisfactionRate') },
        { value: company.teamSize, suffix: '', label: t('metrics.teamSize') },
    ];

    const members: AboutTeamMember[] = teamMemberSeed.map((member) => {
        const image = PlaceHolderImages.find((p) => p.id === member.imageId);
        return {
            name: member.name,
            role: tTeam(member.role as never),
            imageUrl: image?.imageUrl ?? '/images/about/team/ajin.png',
            isFounder: 'isFounder' in member ? member.isFounder : false,
            bio: 'bio' in member && member.bio ? tTeam(member.bio as never) : undefined,
        };
    });

    const values = valueKeys.map((key) => ({
        title: tValues(key as never),
        description: tValues(`${key}Desc` as never),
    }));

    const qualities = qualityKeys.map((key) => ({
        title: t(`qualities.${key}.title` as never),
        description: t(`qualities.${key}.description` as never),
    }));

    const historyData = [
        { title: '2015', content: t.rich('History.2015', { strong: (chunks) => <strong>{chunks}</strong> }) },
        { title: '2018', content: t.rich('History.2018', { strong: (chunks) => <strong>{chunks}</strong> }) },
        { title: '2020', content: t.rich('History.2020', { strong: (chunks) => <strong>{chunks}</strong> }) },
        { title: '2022', content: t.rich('History.2022', { strong: (chunks) => <strong>{chunks}</strong> }) },
        { title: '2024', content: t.rich('History.2024', { strong: (chunks) => <strong>{chunks}</strong> }) },
    ];

    const baseUrl = 'https://www.gazellespc.com';
    const aboutPageSchema = {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: t('title'),
        description: t('seo.description'),
        url: `${baseUrl}/${locale}/about`,
        inLanguage: locale === 'ar' ? 'ar-OM' : 'en',
        mainEntity: {
            '@type': 'Organization',
            name: 'Gazelle SPC',
            url: baseUrl,
            logo: `${baseUrl}/logo.png`,
            foundingDate: '2015',
            numberOfEmployees: { '@type': 'QuantitativeValue', value: company.teamSize },
            address: {
                '@type': 'PostalAddress',
                streetAddress: 'South Alghubra',
                addressLocality: 'Bousher',
                addressRegion: 'Muscat',
                addressCountry: 'OM',
            },
        },
    };

    const breadcrumbSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `${baseUrl}/${locale}`,
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: t('title'),
                item: `${baseUrl}/${locale}/about`,
            },
        ],
    };

    return (
        <div className="bg-background">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />

            <AboutHero stats={stats} breadcrumb={<Breadcrumbs pageTitle={t('title')} />} />
            <AboutMarquee />
            <AboutStory />

            {/* Chapter 02 — mission & vision */}
            <section className="bg-background py-20 md:py-28">
                <div className="container mx-auto max-w-6xl px-4 md:px-6">
                    <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                        <span className="font-mono text-xs text-accent">02</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {t('missionVisionLabel')}
                        </span>
                    </div>

                    <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
                        <div>
                            <h2 className="font-headline text-2xl font-light tracking-tight text-foreground md:text-3xl">
                                {t('missionTitle')}
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                                {t('missionDescription')}
                            </p>
                        </div>
                        <div className="md:border-s md:border-border/60 md:ps-16">
                            <h2 className="font-headline text-2xl font-light tracking-tight text-foreground md:text-3xl">
                                {t('visionTitle')}
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                                {t('visionDescription')}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Chapter 03 — journey */}
            <section className="bg-secondary/20 py-20 md:py-28">
                <div className="container mx-auto max-w-6xl px-4 md:px-6">
                    <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                        <span className="font-mono text-xs text-accent">03</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {t('journeyTitle')}
                        </span>
                    </div>
                    <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                        {t('journeySubtitle')}
                    </p>
                </div>
                <div className="mt-4">
                    <Timeline data={historyData} />
                </div>
            </section>

            <AboutTeam
                title={t('teamTitle')}
                subtitle={t('teamSubtitle')}
                founderLabel={tTeam('founder')}
                members={members}
            />

            <AboutValues
                valuesTitle={t('valuesTitle')}
                valuesSubtitle={t('valuesSubtitle')}
                values={values}
                qualitiesTitle={t('qualitiesTitle')}
                qualitiesSubtitle={t('qualitiesSubtitle')}
                qualities={qualities}
            />

            {/* No closing CTA band here on purpose: the global footer already
                opens with the "Let's Discuss Your Project" quote form, and two
                stacked conversion blocks read as a mistake. */}
        </div>
    );
}
