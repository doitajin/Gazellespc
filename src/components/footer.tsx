"use client";

import { Twitter, Linkedin, Facebook, Instagram, Youtube, MapPin, Phone } from "lucide-react";
import Logo from "./logo";
import { Link } from "@/navigation";
import { Button } from "./ui/button";
import { services } from "@/lib/services";
import { event } from "@/lib/analytics-events";
import { useLocale, useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations('Footer');
  const locale = useLocale();

  const companyLinks = [
    { href: "/about", label: t('links.about') },
    { href: "/portfolio", label: t('links.portfolio') },
    { href: "/blog", label: t('links.blog') },
    { href: "/contact", label: t('links.contact') },
  ];
  const mainServices = services.slice(0, 6);
  const tServices = useTranslations('Services');

  return (
    <footer className="border-t bg-secondary/30">
      <div className="container py-8 pb-28 md:py-10 md:pb-28 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

          <div className="md:col-span-4 flex flex-col gap-4">
            <Logo />
            <p className="text-muted-foreground max-w-md leading-relaxed">
              {t('tagline')}
            </p>
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent-ink mt-1 flex-shrink-0" aria-hidden="true" />
                <p className="text-muted-foreground text-sm leading-relaxed">{t('address')}</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent-ink mt-1 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+96879223620" dir="ltr" className="text-muted-foreground hover:text-accent-ink transition-colors text-sm" onClick={() => event({ action: 'click_phone', category: 'footer', label: 'Phone Number' })}>+968 79223620</a>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-semibold mb-4 font-headline text-lg leading-snug">{t('headings.company')}</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href as any} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-semibold mb-4 font-headline text-lg leading-snug">{t('headings.services')}</h3>
            <ul className="space-y-3">
              {mainServices.map((service) => {
                return (
                  <li key={service.slug}>
                    <Link href={`/services/${locale === 'ar' ? service.arabicSlug : service.slug}`} className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                      {tServices(`${service.slug}.title`)}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link href="/services/branding-designs-oman" className="text-accent-ink hover:text-foreground transition-colors text-sm font-semibold">
                  {t('viewAllServices')}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-semibold mb-4 font-headline text-lg leading-snug">{t('headings.connect')}</h3>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{t('connectSubtitle')}</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.facebook.com/gazelletech.o" target="_blank" rel="noopener noreferrer" aria-label={t('socialFacebook')} onClick={() => event({ action: 'click_social', category: 'footer', label: 'Facebook' })}>
                  <Facebook className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.instagram.com/gazelletech.om/" target="_blank" rel="noopener noreferrer" aria-label={t('socialInstagram')} onClick={() => event({ action: 'click_social', category: 'footer', label: 'Instagram' })}>
                  <Instagram className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/company/gazelle-business-solutions" target="_blank" rel="noopener noreferrer" aria-label={t('socialLinkedin')} onClick={() => event({ action: 'click_social', category: 'footer', label: 'LinkedIn' })}>
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.youtube.com/channel/UCWuWQKVwCF1qmm4UdiDwquA" target="_blank" rel="noopener noreferrer" aria-label={t('socialYoutube')} onClick={() => event({ action: 'click_social', category: 'footer', label: 'YouTube' })}>
                  <Youtube className="h-5 w-5" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://x.com/gazelletecho" target="_blank" rel="noopener noreferrer" aria-label={t('socialX')} onClick={() => event({ action: 'click_social', category: 'footer', label: 'X' })}>
                  <Twitter className="h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>

        </div>
        <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row flex-wrap justify-between items-center gap-4 text-center sm:text-start">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {t('copyright')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <Link href="/privacy-policy">{t('links.privacy')}</Link>
            <Link href="/terms-of-service">{t('links.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
