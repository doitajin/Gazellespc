
'use client';

import { LuFileText, LuHouse, LuBriefcase, LuMail } from 'react-icons/lu';
import { Button } from './ui/button';
import { Link } from "@/navigation";
import { event } from '@/lib/analytics-events';
import { useQuoteModal } from '@/hooks/use-quote-modal';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { WhatsappIcon } from './icons';
import { useLocale, useTranslations } from 'next-intl';
import { GlowCard } from './ui/spotlight-card';

export default function BottomActionBar() {
    const t = useTranslations('BottomBar');
    const tHeader = useTranslations('Header');
    const tWhatsApp = useTranslations('WhatsApp');
    const { onOpen } = useQuoteModal();
    const pathname = usePathname();
    const [isClient, setIsClient] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const locale = useLocale();
    const message = tWhatsApp('quoteMessage');

    const navLinks = [
        { href: "/", label: t('home'), icon: LuHouse },
        { href: "/portfolio", label: t('portfolio'), icon: LuBriefcase },
        { href: "/contact", label: t('contact'), icon: LuMail },
    ];

    useEffect(() => {
        setIsClient(true);
        const handleScroll = () => {
            setIsScrolled(window.scrollY >= 100);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check initial state
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isClient || !isScrolled) {
        return null;
    }

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-2 pb-3 flex lg:hidden">
            <GlowCard glowColor="blue" customSize={true} className={cn("mx-auto rounded-2xl w-full", locale === 'ar' ? 'max-w-lg' : 'max-w-md')}>
                <div
                    className={cn(
                        // PERF: was `bg-background/50 backdrop-blur-xl`. A 24px
                        // backdrop blur on a fixed bar costs the compositor on
                        // every scroll frame (blur cost scales with radius²), so
                        // it is traded for a more opaque scrim + a light blur.
                        "bg-background/85 backdrop-blur-sm flex items-center justify-between p-2 gap-1.5 rounded-2xl shadow-xl",
                    )}
                >
                    {navLinks.map(link => {
                        const isActive = pathname === link.href;
                        return (
                            <Button
                                key={link.href}
                                variant="ghost"
                                className={cn("rounded-full flex flex-col items-center h-auto p-2 gap-1 text-xs hover:bg-transparent", isActive ? "text-accent" : "text-muted-foreground")}
                                asChild
                            >
                                <Link href={link.href}>
                                    <link.icon className="h-5 w-5" />
                                    <span>{link.label}</span>
                                </Link>
                            </Button>
                        );
                    })}

                    <Button
                        variant="ghost"
                        className="rounded-full flex flex-col items-center h-auto p-2 gap-1 text-xs text-muted-foreground hover:bg-transparent"
                        asChild
                    >
                        <a
                            href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(message)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={tHeader('chatOnWhatsApp')}
                            onClick={() => event({ action: 'click_whatsapp', category: 'bottom-bar', label: 'WhatsApp Icon' })}
                        >
                            <WhatsappIcon className="h-5 w-5" />
                            <span>{t('whatsapp')}</span>
                        </a>
                    </Button>

                    <Button
                        className="rounded-xl flex flex-col items-center h-auto p-2 gap-1 text-xs text-accent dark:text-accent-foreground bg-accent/20 backdrop-blur-sm border border-accent/30 hover:bg-accent hover:text-accent-foreground hover:border-accent/80 transition-all"
                        onClick={() => {
                            onOpen();
                            event({ action: 'click_quote', category: 'bottom-bar', label: 'Request a Quote' });
                        }}
                    >
                        <LuFileText className="h-5 w-5" />
                        <span>{t('getQuote')}</span>
                    </Button>
                </div>
            </GlowCard>
        </div>
    );
}

