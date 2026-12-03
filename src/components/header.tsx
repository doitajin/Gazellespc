"use client";

import { cn } from "@/lib/utils";
import Logo from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { LayoutGrid, Menu } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { ScrollArea } from "./ui/scroll-area";
import { event } from "@/lib/analytics-events";
import { WhatsappIcon } from "./icons";
import LanguageSwitcher from "./language-switcher";
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from "@/navigation";
import { NAV_LINKS } from "@/lib/constants";

const industryTranslationMap: Record<string, string> = {
  "financial-services": "banking-and-finance",
  "healthcare-sector": "healthcare-and-pharmaceuticals",
  "energy-and-mining": "energy-and-mining",
  "oil-and-gas": "oil-and-gas",
  "manufacturing": "manufacturing",
  "transportation-and-logistics": "transportation-and-logistics",
  "agriculture-and-fisheries": "agriculture-and-fisheries",
  "tourism": "tourism",
  "construction": "construction",
  "telecommunications": "telecommunications",
  "real-estate": "real-estate",
  "information-technology": "information-technology",
  "cleaning": "cleaning",
  "education-sector": "education-sector",
};


export default function Header() {
  const [open, setOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const locale = useLocale();
  const t = useTranslations('Header');
  const tServices = useTranslations('Services');
  const tIndustries = useTranslations('Industries');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial scroll position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* The scrolled state lives on a separate layer and is driven by
          `opacity`, which the compositor can animate without repainting. The
          previous version transitioned `background-color` + `backdrop-filter`
          on the full-width fixed bar, forcing a repaint of the whole strip on
          every frame of the 300ms toggle (measured: 130ms hitch). */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 bg-background/95 shadow-md",
          "transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isScrolled ? "opacity-100" : "opacity-0"
        )}
      />
      {/*
        Thesis easing — `cubic-bezier(0.16, 1, 0.3, 1)` over 300ms so the header
        transitions in concert with the rest of the motion language. We use CSS
        transitions (not motion.header) so the SSR markup matches the first
        client render exactly — no hydration mismatch from framer-motion's
        initial-style injection.

        PERF: backdrop-filter is deliberately NOT used here. A 16px blur was
        invisible under a 95%-opaque background and re-rasterised the strip on
        every frame while scrolling.
      */}
      <div className="container relative flex h-20 items-center justify-between">
        <div className="flex w-full items-center justify-between lg:hidden" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
          <div className="flex-1">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label={t('openMenu')}>
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side={locale === 'ar' ? 'right' : 'left'}
                className="bg-background/80 backdrop-blur-lg"
              >
                <SheetHeader className="p-4 pb-0">
                  <SheetTitle>
                    <VisuallyHidden>
                      <div>{t('mobileMenu')}</div>
                    </VisuallyHidden>
                  </SheetTitle>
                  <Logo onClick={() => setOpen(false)} />
                </SheetHeader>
                <div className="p-4">
                  <ScrollArea className="h-[calc(100dvh-7.5rem)]">
                    <nav className={cn("flex flex-col gap-4 mt-8", locale === 'ar' ? 'pl-4' : 'pr-4')}>
                      {NAV_LINKS.map((link) => (
                        <MobileNavLink
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                        >
                          {t(link.label.toLowerCase() as any)}
                        </MobileNavLink>
                      ))}
                      <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="services" className="border-b-0">
                          <AccordionTrigger className="text-lg font-medium transition-colors hover:text-foreground text-muted-foreground py-2 hover:no-underline">
                            <span>{t('services')}</span>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className={cn("flex flex-col gap-4 mt-2", locale === 'ar' ? 'pr-4' : 'pl-4')}>
                              {services.map((service) => (
                                <MobileNavLink
                                  key={service.slug}
                                  href={`/services/${locale === 'ar' ? service.arabicSlug : service.slug}`}
                                  onClick={() => setOpen(false)}
                                >
                                  {tServices(`${service.slug}.title`)}
                                </MobileNavLink>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="industries" className="border-b-0">
                          <AccordionTrigger className="text-lg font-medium transition-colors hover:text-foreground text-muted-foreground py-2 hover:no-underline">
                            <span>{t('industries')}</span>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className={cn("flex flex-col gap-4 mt-2", locale === 'ar' ? 'pr-4' : 'pl-4')}>
                              <MobileNavLink
                                href="/industries"
                                onClick={() => setOpen(false)}
                              >
                                <span className="font-headline font-semibold text-foreground">{t('allIndustries')}</span>
                              </MobileNavLink>
                              {industries.map((industry) => (
                                <MobileNavLink
                                  key={industry.slug}
                                  href={`/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`}
                                  onClick={() => setOpen(false)}
                                >
                                  {tIndustries(`${industryTranslationMap[industry.slug] || industry.slug}.title`)}
                                </MobileNavLink>
                              ))}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    </nav>
                  </ScrollArea>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <div className="flex-1 flex justify-center">
            <Logo />
          </div>
          <div className="flex flex-1 items-center justify-end gap-1">
            <LanguageSwitcher />
             <Button variant="ghost" size="icon" asChild>
               <a
                 href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t('whatsappHeaderMessage'))}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 aria-label={t('chatOnWhatsApp')}
                 onClick={() => event({ action: 'click_whatsapp', category: 'header', label: 'WhatsApp Icon' })}
               >
                 <WhatsappIcon className="h-5 w-5" />
               </a>
             </Button>
             <ThemeToggle />
           </div>
         </div>

         <div className="hidden lg:flex items-center justify-between w-full h-full">
          <div className="flex-1 flex justify-start">
            <Logo />
          </div>

          <nav className="flex-none">
            <NavigationMenu dir={locale === 'ar' ? 'rtl' : 'ltr'}>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavLink href="/">{t('home')}</NavLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavLink href="/about">{t('about')}</NavLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t('services')}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[min(92vw,320px)] gap-1.5 p-3 sm:w-[min(92vw,520px)] sm:grid-cols-2 lg:w-[min(92vw,750px)] lg:grid-cols-3 xl:w-[min(92vw,900px)] xl:grid-cols-3">
                      {services.map((service) => (
                        <ListItem
                          key={service.slug}
                          href={`/services/${locale === 'ar' ? service.arabicSlug : service.slug}`}
                          icon={service.icon}
                          title={tServices(`${service.slug}.title`)}
                          description={tServices(`${service.slug}.shortDescription`)}
                        />
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger>{t('industries')}</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    {/* Must be a <ul>: ListItem renders an <li>, and a bare <li> inside
                        NavigationMenuItem's <li> is invalid (hydration error). */}
                    <ul className="border-b border-border/40 pb-1.5">
                      <ListItem
                        href="/industries"
                        icon={LayoutGrid}
                        title={t('allIndustries')}
                        description={t('allIndustriesDesc')}
                      />
                    </ul>
                    <ul className="grid w-[min(92vw,320px)] gap-1.5 p-3 sm:w-[min(92vw,520px)] sm:grid-cols-2 lg:w-[min(92vw,750px)] lg:grid-cols-3 xl:w-[min(92vw,900px)] xl:grid-cols-3">
                      {industries.map((industry) => (
                        <ListItem
                          key={industry.slug}
                          href={`/industries/${locale === 'ar' ? industry.arabicSlug : industry.slug}`}
                          icon={industry.icon}
                          title={tIndustries(`${industryTranslationMap[industry.slug] || industry.slug}.title`)}
                          description={tIndustries(`${industryTranslationMap[industry.slug] || industry.slug}.shortDescription`)}
                        />
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavLink href="/portfolio">{t('portfolio')}</NavLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavLink href="/blog">{t('blog')}</NavLink>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavLink href="/contact">{t('contact')}</NavLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          <div className="flex-1 flex items-center justify-end gap-1">
            <LanguageSwitcher />
            <Button variant="ghost" size="icon" asChild>
              <a
                href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t('whatsappHeaderMessage'))}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('chatOnWhatsApp')}
                onClick={() => event({ action: 'click_whatsapp', category: 'header', label: 'WhatsApp Icon' })}
              >
                <WhatsappIcon className="h-5 w-5" />
              </a>
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: React.ComponentProps<typeof Link>['href'];
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Ensure href is a string for comparison, which is safe for static links
  const currentPath = typeof href === 'string' ? href : (href as { pathname: string }).pathname;

  const isActive = pathname === currentPath || (currentPath !== "/" && pathname.startsWith(currentPath as string));

  return (
    <NavigationMenuLink asChild active={isActive}>
      <Link href={href} aria-current={isActive ? "page" : undefined} className={navigationMenuTriggerStyle()}>
        {children}
      </Link>
    </NavigationMenuLink>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: React.ComponentProps<typeof Link>['href'];
  onClick: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Ensure href is a string for comparison
  const currentPath = typeof href === 'string' ? href : (href as { pathname: string }).pathname;
  const isActive = pathname === currentPath || (currentPath !== "/" && pathname.startsWith(currentPath as string));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-lg font-medium transition-colors hover:text-foreground",
        isActive ? "text-foreground" : "text-muted-foreground"
      )}
    >
      {children}
    </Link>
  );
}

const ListItem = React.forwardRef<
  HTMLAnchorElement,
  Omit<React.ComponentPropsWithoutRef<'a'>, 'href'> & {
    href: React.ComponentProps<typeof Link>['href'];
    icon?: any;
    title: string;
    description?: string;
  }
>(({ className, children, href, icon: Icon, title, description, ...props }, ref) => {
  return (
    <li className="list-none">
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          href={href}
          className={cn(
            "flex items-center p-3 rounded-lg hover:bg-secondary/50 transition-all duration-200 group",
            className
          )}
          {...props}
        >
          {Icon && (
            <div className="flex-shrink-0 mr-4 rtl:mr-0 rtl:ml-4">
              <Icon className="h-6 w-6 text-accent-ink group-hover:scale-110 transition-transform duration-200" strokeWidth={1.5} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-foreground group-hover:text-accent-ink transition-colors leading-snug">
              {title}
            </div>
            {description && (
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2 leading-relaxed font-normal">
                {description}
              </p>
            )}
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
