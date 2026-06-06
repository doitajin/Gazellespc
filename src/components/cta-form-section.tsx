"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import RequestQuoteWizard from "./request-quote-wizard";
import { useTranslations } from "next-intl";
import { GlowCard } from "./ui/spotlight-card";

export default function CtaFormSection() {
    const t = useTranslations('CtaForm');
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    return (
        <section id="contact-us" className="w-full py-16 md:py-24 lg:py-32 bg-gradient-to-b from-background via-background to-secondary/30 dark:from-background dark:via-background dark:to-black/50">
            {isClient && (
                <div className="container px-4 md:px-6">
                    {/* Header Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: 0.1,
                            duration: 0.6,
                            ease: "easeOut",
                        }}
                        className="flex flex-col items-center justify-center space-y-4 text-center mb-12"
                    >
                        <div className="space-y-4">
                            <h2 className="text-3xl font-light tracking-tighter sm:text-5xl lg:text-6xl font-headline bg-gradient-to-br from-foreground via-foreground/90 to-accent bg-clip-text text-transparent">
                                {t('title')}
                            </h2>
                            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed lg:text-lg/relaxed xl:text-xl/relaxed">
                                {t('subtitle')}
                            </p>
                        </div>
                    </motion.div>
                    
                    {/* Form Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: 0.3,
                            duration: 0.7,
                            ease: "easeOut",
                        }}
                        className="mx-auto w-full max-w-3xl"
                    >
                        <GlowCard glowColor="blue" customSize={true} className="w-full">
                            <div className="rounded-2xl bg-card/90 backdrop-blur-sm">
                                <RequestQuoteWizard />
                            </div>
                        </GlowCard>
                    </motion.div>
                </div>
            )}
        </section>
    )
}
