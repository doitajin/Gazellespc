
'use client';

import { LuFileText, LuHouse, LuBriefcase, LuMail } from 'react-icons/lu';
import { Button } from './ui/button';
import { Link, usePathname } from "@/navigation";
import { event } from '@/lib/analytics-events';
import { useQuoteModal } from '@/hooks/use-quote-modal';
import { cn } from '@/lib/utils';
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
        <div className="fixed bottom-0 left-0 right-0 z-50 px-2 pt-2 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex lg:hidden">
            <GlowCard glowColor="blue" customSize={true} className={cn("mx-auto rounded-2xl w-full max-w-full", locale === 'ar' ? 'sm:max-w-lg' : 'sm:max-w-md')}>
                <div
                    className={cn(
                        // PERF: was `bg-background/50 backdrop-blur-xl`. A 24px
                        // backdrop blur on a fixed bar costs the compositor on
                        // every scroll frame (blur cost scales with radius²), so
                        // it is traded for a more opaque scrim + a light blur.
                        "bg-background/85 backdrop-blur-sm flex items-center justify-between p-1.5 sm:p-2 gap-0.5 sm:gap-1.5 rounded-2xl shadow-xl",
                    )}
                >
                    {navLinks.map(link => {
                        const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
                        return (
                            <Button
                                key={link.href}
                                variant="ghost"
                                className={cn("flex-1 min-w-0 rounded-full flex flex-col items-center h-auto px-1.5 py-2 sm:p-2 gap-1 text-xs leading-tight hover:bg-transparent", isActive ? "text-accent-ink font-semibold" : "text-muted-foreground")}
                                asChild
                            >
                                <Link href={link.href} aria-current={isActive ? "page" : undefined}>
                                    <link.icon className="h-5 w-5 shrink-0" />
                                    <span className="max-w-full truncate">{link.label}</span>
                                </Link>
                            </Button>
                        );
                    })}

                    <Button
                        variant="ghost"
                        className="flex-1 min-w-0 rounded-full flex flex-col items-center h-auto px-1.5 py-2 sm:p-2 gap-1 text-xs leading-tight text-muted-foreground hover:bg-transparent"
                        asChild
                    >
                        <a
                            href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(message)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={tHeader('chatOnWhatsApp')}
                            onClick={() => event({ action: 'click_whatsapp', category: 'bottom-bar', label: 'WhatsApp Icon' })}
                        >
                            <WhatsappIcon className="h-5 w-5 shrink-0" />
                            <span className="max-w-full truncate">{t('whatsapp')}</span>
                        </a>
                    </Button>

                    <Button
                        className="flex-1 min-w-0 rounded-xl flex flex-col items-center h-auto px-1.5 py-2 sm:p-2 gap-1 text-xs leading-tight font-medium text-accent-ink bg-accent/15 backdrop-blur-sm border border-accent/30 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
                        onClick={() => {
                            onOpen();
                            event({ action: 'click_quote', category: 'bottom-bar', label: 'Request a Quote' });
                        }}
                    >
                        <LuFileText className="h-5 w-5 shrink-0" />
                        <span className="max-w-full truncate">{t('getQuote')}</span>
                    </Button>
                </div>
            </GlowCard>
        </div>
    );
}

