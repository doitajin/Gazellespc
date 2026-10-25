export type AboutPrinciple = {
    title: string;
    description: string;
};

type AboutValuesProps = {
    valuesTitle: string;
    valuesSubtitle: string;
    values: AboutPrinciple[];
    qualitiesTitle: string;
    qualitiesSubtitle: string;
    qualities: AboutPrinciple[];
};

const numeral = (index: number) => String(index + 1).padStart(2, '0');

/**
 * Chapter 05 + 06 — principles as typography. Numerals instead of icon cards;
 * qualities as a two-column list instead of an image-heavy bento.
 */
export default function AboutValues({
    valuesTitle,
    valuesSubtitle,
    values,
    qualitiesTitle,
    qualitiesSubtitle,
    qualities,
}: AboutValuesProps) {
    return (
        <>
            <section className="bg-background py-20 md:py-28">
                <div className="container mx-auto max-w-6xl px-4 md:px-6">
                    <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                        <span className="font-mono text-xs text-accent">05</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {valuesTitle}
                        </span>
                    </div>

                    <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                        {valuesSubtitle}
                    </p>

                    <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, index) => (
                            <div key={value.title} className="border-t border-border/60 pt-5">
                                <span className="font-mono text-xs text-accent">{numeral(index)}</span>
                                <h3 className="mt-3 font-headline text-lg font-normal tracking-tight text-foreground">
                                    {value.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-background pb-20 md:pb-28">
                <div className="container mx-auto max-w-6xl px-4 md:px-6">
                    <div className="flex items-baseline gap-4 border-b border-border/60 pb-4">
                        <span className="font-mono text-xs text-accent">06</span>
                        <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                            {qualitiesTitle}
                        </span>
                    </div>

                    <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
                        <p className="max-w-md text-base leading-relaxed text-muted-foreground md:text-lg lg:col-span-5">
                            {qualitiesSubtitle}
                        </p>

                        <ul className="lg:col-span-7">
                            {qualities.map((quality, index) => (
                                <li
                                    key={quality.title}
                                    className="flex gap-5 border-b border-border/50 py-5 first:pt-0 last:border-b-0"
                                >
                                    <span className="mt-0.5 font-mono text-xs text-accent">
                                        {numeral(index)}
                                    </span>
                                    <div>
                                        <h3 className="font-headline text-base font-normal text-foreground md:text-lg">
                                            {quality.title}
                                        </h3>
                                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                            {quality.description}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
