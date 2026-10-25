import Image from 'next/image';
import { cn } from '@/lib/utils';
import GlareHover from '@/components/GlareHover';

export type AboutTeamMember = {
    name: string;
    role: string;
    imageUrl: string;
    isFounder?: boolean;
    bio?: string;
};

type AboutTeamProps = {
    title: string;
    subtitle: string;
    founderLabel: string;
    members: AboutTeamMember[];
};

/**
 * Kept deliberately quiet: a slow sheen that only reads as a highlight, layered
 * over the existing CSS scale + scrim. `display: grid` is forced inline because
 * the component's root is `inline-grid`, which would leave a baseline gap.
 */
const glareProps = {
    width: '100%',
    borderRadius: '8px',
    borderColor: 'transparent',
    variant: 'sheen' as const,
    glareColor: '#ffffff',
    glareOpacity: 0.2,
    glareSize: 46,
    softness: 0.9,
    transitionDuration: 900,
    blendMode: 'screen' as const,
    rimGlint: false,
    style: { display: 'grid' as const },
};

/**
 * Chapter 04 — the people. Founder gets an editorial spread; everyone else
 * sits in a quiet portrait grid.
 */
export default function AboutTeam({ title, subtitle, founderLabel, members }: AboutTeamProps) {
    const founder = members.find((member) => member.isFounder);
    const roster = members.filter((member) => !member.isFounder);

    return (
        <section className="bg-secondary/20 py-20 md:py-28">
            <div className="container mx-auto max-w-6xl px-4 md:px-6">
                <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                    <span className="font-mono text-xs text-accent">04</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        {title}
                    </span>
                </div>

                <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                    {subtitle}
                </p>

                {founder ? (
                    <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:gap-12">
                        <div className="md:col-span-4">
                            <GlareHover {...glareProps}>
                                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-secondary/60">
                                    <Image
                                        src={founder.imageUrl}
                                        alt={founder.name}
                                        width={300}
                                        height={300}
                                        sizes="(min-width: 768px) 30vw, 100vw"
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                            </GlareHover>
                        </div>
                        <div className="flex flex-col justify-center md:col-span-8">
                            <span className="text-[11px] uppercase tracking-[0.18em] text-accent">
                                {founderLabel}
                            </span>
                            <h3 className="mt-3 font-headline text-2xl font-light tracking-tight text-foreground md:text-3xl">
                                {founder.name}
                            </h3>
                            <p className="mt-1 text-sm text-muted-foreground">{founder.role}</p>
                            {founder.bio ? (
                                <p className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80">
                                    {founder.bio}
                                </p>
                            ) : null}
                        </div>
                    </div>
                ) : null}

                <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-20 md:grid-cols-3 lg:gap-x-10">
                    {roster.map((member) => (
                        <li key={member.name} className="group">
                            <GlareHover {...glareProps}>
                                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-secondary/50">
                                    <Image
                                        src={member.imageUrl}
                                        alt={member.name}
                                        width={300}
                                        height={300}
                                        sizes="(min-width: 768px) 30vw, 45vw"
                                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                                    />
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                </div>
                            </GlareHover>
                            <div className="mt-4">
                                <h4 className="font-headline text-base font-normal text-foreground md:text-lg">
                                    {member.name}
                                </h4>
                                <p className={cn('mt-0.5 text-xs text-muted-foreground md:text-sm')}>
                                    {member.role}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
