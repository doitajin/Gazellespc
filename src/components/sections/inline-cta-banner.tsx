"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "@/navigation";
import { useTranslations } from 'next-intl';
import { Reveal } from "@/components/reveal";

export default function InlineCtaBanner() {
    const t = useTranslations('HomePage');

    return (
        <section className="w-full py-12 md:py-16 bg-accent/5 border-y border-accent/10">
            <div className="container px-4 md:px-6">
                <Reveal variant="rise" className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-2xl font-light font-headline tracking-tighter">
                            {t('ctaTitle')}
                        </h3>
                        <p className="text-muted-foreground mt-1 max-w-xl">
                            {t('ctaSubtitle')}
                        </p>
                    </div>
                    <Button asChild size="lg" variant="shine">
                        <Link href="/contact">
                            {t('ctaButton')} <ArrowRight className="ms-2 h-5 w-5 rtl:rotate-180" />
                        </Link>
                    </Button>
                </Reveal>
            </div>
        </section>
    );
}
