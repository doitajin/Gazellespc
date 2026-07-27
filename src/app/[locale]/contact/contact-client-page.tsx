
"use client";

import { LuMail, LuPhone, LuMapPin, LuHandshake } from 'react-icons/lu';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Breadcrumbs from "@/components/breadcrumbs";
import { Spotlight } from "@/components/ui/spotlight";
import { event } from "@/lib/analytics-events";
import { useTranslations } from "next-intl";
import { GlowCard } from "@/components/ui/spotlight-card";

export default function ContactClientPage() {
    const t = useTranslations('ContactPage');
    const omanMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.41739502697!2d58.383816!3d23.588824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e91ffbb171dce91%3A0x5a6be4c2553d2d37!2sGazelle%20business%20solutions!5e0!3m2!1sen!2som!4v1720512844141!5m2!1sen!2som";
    const indiaMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.44433748366!2d77.4070349!3d8.1874498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8586e457df191%3A0xe1f71adf2d91d203!2sGazelle%20Business%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2som!4v1720512901287!5m2!1sen!2som";

    return (
        <div className="bg-background">
            <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-32 pb-24 md:pt-40 md:pb-32 relative overflow-hidden min-h-[40vh] flex items-center">
                <Spotlight />
                <div className="container px-4 md:px-6 flex flex-col items-center justify-center relative z-10">
                    <div className="space-y-4 text-center max-w-4xl mx-auto">
                        <div className="space-y-3">
                            <h1 className="text-4xl font-light tracking-tighter sm:text-5xl md:text-6xl font-headline">
                                {t('title')}
                            </h1>
                            <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed mx-auto">
                                {t('subtitle')}
                            </p>
                        </div>
                        <div className="mt-6 flex justify-center">
                            <Breadcrumbs />
                        </div>
                    </div>
                </div>
            </div>
            <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-light tracking-tighter sm:text-4xl font-headline text-center mb-12">{t('locationsTitle')}</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <GlowCard glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="flex flex-col h-full border-0 bg-transparent shadow-none">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl text-primary">{t('omanOffice')}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6 flex-grow">
                                    <div className="flex items-start gap-4">
                                        <LuMapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('address')}</h3>
                                            <p className="text-muted-foreground">{t('omanAddress')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <LuPhone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('phone')}</h3>
                                            <a href="tel:+96879223620" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_phone', category: 'contact', label: '+96879223620' })}>+968 79223620</a><br />
                                            <a href="tel:+96897400919" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_phone', category: 'contact', label: '+96897400919' })}>+968 97400919</a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <LuMail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('email')}</h3>
                                            <a href="mailto:ajin@gazellespc.com" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_email', category: 'contact', label: 'ajin@gazellespc.com' })}>ajin@gazellespc.com</a><br />
                                            <a href="mailto:Info@gazellespc.com" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_email', category: 'contact', label: 'Info@gazellespc.com' })}>Info@gazellespc.com</a>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardContent className="p-2 mt-auto">
                                    <iframe
                                        src={omanMapUrl}
                                        width="100%"
                                        height="350"
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="rounded-lg"
                                    ></iframe>
                                </CardContent>
                            </Card>
                        </GlowCard>
                        <GlowCard glowColor="blue" customSize={true} className="w-full h-full">
                            <Card className="flex flex-col h-full border-0 bg-transparent shadow-none">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl text-primary">{t('indiaOffice')}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6 flex-grow">
                                    <div className="flex items-start gap-4">
                                        <LuMapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('address')}</h3>
                                            <p className="text-muted-foreground">{t('indiaAddress')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <LuPhone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('phone')}</h3>
                                            <a href="tel:+918122017770" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_phone', category: 'contact', label: '+918122017770' })}>+91 8122017770</a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <LuMail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('email')}</h3>
                                            <a href="mailto:Info@gazellespc.com" className="text-muted-foreground hover:text-accent transition-colors" onClick={() => event({ action: 'click_email', category: 'contact', label: 'Info@gazellespc.com' })}>Info@gazellespc.com</a>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardContent className="p-2 mt-auto">
                                    <iframe
                                        src={indiaMapUrl}
                                        width="100%"
                                        height="350"
                                        style={{ border: 0 }}
                                        allowFullScreen={true}
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        className="rounded-lg"
                                    ></iframe>
                                </CardContent>
                            </Card>
                        </GlowCard>
                    </div>
                    <div className="grid grid-cols-1 gap-8 mb-16">
                        <GlowCard glowColor="purple" customSize={true} className="w-full h-full">
                            <Card className="flex flex-col h-full border-0 bg-transparent shadow-none bg-secondary/10">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl text-primary">{t('dubaiPartners')}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-6 flex-grow">
                                    <div className="flex items-start gap-4">
                                        <LuHandshake className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('strategicAlliance')}</h3>
                                            <p className="text-muted-foreground">{t('strategicAllianceDesc')}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <LuMail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-semibold">{t('uaeInquiries')}</h3>
                                            <p className="text-muted-foreground">{t('uaeInquiriesDesc')}</p>
                                            <a href="mailto:Info@gazellespc.com" className="text-muted-foreground hover:text-accent transition-colors mt-2 block" onClick={() => event({ action: 'click_email', category: 'contact', label: 'UAE Inquiries' })}>Info@gazellespc.com</a>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </GlowCard>
                    </div>
                </div>
            </div>
        </div>
    );
}


