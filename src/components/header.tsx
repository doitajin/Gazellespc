"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Menu, RotateCcw, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import LanguageSwitcher from "@/components/language-switcher";
import Logo from "@/components/logo";
import MegaMenuPanel from "@/components/mega-menu-panel";
import { ThemeToggle } from "@/components/theme-toggle";
import { WhatsappIcon } from "@/components/icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import { event } from "@/lib/analytics-events";
import { NAV_LINKS } from "@/lib/constants";
import { industries } from "@/lib/industries";
import {
  INDUSTRY_CATEGORY_IDS,
  INDUSTRY_METADATA,
} from "@/lib/industry-categories";
import {
  SERVICE_CATEGORY_IDS,
  SERVICE_METADATA,
} from "@/lib/service-categories";
import { services } from "@/lib/services";
import { cn } from "@/lib/utils";
import { Link, usePathname } from "@/navigation";

type TopNavKey =
  | "home"
  | "about"
  | "services"
  | "industries"
  | "portfolio"
  | "blog"
  | "contact";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileQuery, setMobileQuery] = useState("");
  const [mobileAccordions, setMobileAccordions] = useState<string[]>([]);
  const [activeMenu, setActiveMenu] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [focusWithinHeader, setFocusWithinHeader] = useState(false);

  const locale = useLocale();
  const isRtl = locale === "ar";
  const pathname = usePathname();
  const t = useTranslations("Header");
  const tServices = useTranslations("Services");
  const tIndustries = useTranslations("Industries");
  const { onOpen: openQuoteModal } = useQuoteModal();

  const headerRef = useRef<HTMLElement>(null);
  const navListRef = useRef<HTMLUListElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const lastScrollYRef = useRef(0);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const widthToRef = useRef<gsap.QuickToFunc | null>(null);
  const opacityToRef = useRef<gsap.QuickToFunc | null>(null);

  const pinnedVisible = activeMenu !== "" || mobileOpen || focusWithinHeader;
  const pinnedVisibleRef = useRef(pinnedVisible);
  pinnedVisibleRef.current = pinnedVisible;

  const activeNavKey = useMemo<TopNavKey | null>(() => {
    if (activeMenu === "services" || activeMenu === "industries") {
      return activeMenu;
    }
    if (pathname === "/") return "home";
    if (pathname.startsWith("/about")) return "about";
    if (pathname.startsWith("/services")) return "services";
    if (pathname.startsWith("/industries")) return "industries";
    if (pathname.startsWith("/portfolio")) return "portfolio";
    if (pathname.startsWith("/blog")) return "blog";
    if (pathname.startsWith("/contact")) return "contact";
    return null;
  }, [activeMenu, pathname]);

  // Keep header revealed whenever menus, drawer, or focus inside header are active
  useEffect(() => {
    if (pinnedVisible) {
      setIsHidden(false);
    }
  }, [pinnedVisible]);

  // Broadcast auto-hide state so secondary sticky page bars coordinate cleanly
  useEffect(() => {
    document.documentElement.dataset.headerHidden = isHidden ? "true" : "false";
    return () => {
      delete document.documentElement.dataset.headerHidden;
    };
  }, [isHidden]);

  // Scroll threshold (top -> floating hairline) + direction-based auto-hide
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      if (pinnedVisibleRef.current || y <= 96) {
        setIsHidden(false);
        lastScrollYRef.current = y;
        return;
      }

      const delta = y - lastScrollYRef.current;
      if (delta > 8) {
        setIsHidden(true);
        lastScrollYRef.current = y;
      } else if (delta < -8) {
        setIsHidden(false);
        lastScrollYRef.current = y;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent stale open desktop mega menu or mobile drawer when crossing lg breakpoint
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const handleBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileOpen(false);
      } else {
        setActiveMenu("");
      }
    };
    mq.addEventListener("change", handleBreakpoint);
    return () => mq.removeEventListener("change", handleBreakpoint);
  }, []);

  const moveUnderlineToKey = useCallback(
    (key: TopNavKey | null, immediate = false) => {
      const listEl = navListRef.current;
      const underlineEl = underlineRef.current;
      if (!listEl || !underlineEl) return;

      if (!key) {
        if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          gsap.set(underlineEl, { opacity: 0 });
        } else {
          opacityToRef.current?.(0);
        }
        return;
      }

      const targetEl = listEl.querySelector<HTMLElement>(`[data-nav-key="${key}"]`);
      if (!targetEl) {
        opacityToRef.current?.(0);
        return;
      }

      const listRect = listEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      const inset = 12;
      const targetWidth = Math.max(18, targetRect.width - inset * 2);
      const targetX = targetRect.left - listRect.left + inset;

      if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(underlineEl, { x: targetX, width: targetWidth, opacity: 1 });
        return;
      }

      xToRef.current?.(targetX);
      widthToRef.current?.(targetWidth);
      opacityToRef.current?.(1);
    },
    []
  );

  // Initialize GSAP quickTo drivers and keep underline aligned on route/locale/resize
  useEffect(() => {
    const underlineEl = underlineRef.current;
    const listEl = navListRef.current;
    if (!underlineEl || !listEl) return;

    const ctx = gsap.context(() => {
      xToRef.current = gsap.quickTo(underlineEl, "x", {
        duration: 0.24,
        ease: "power3.out",
      });
      widthToRef.current = gsap.quickTo(underlineEl, "width", {
        duration: 0.24,
        ease: "power3.out",
      });
      opacityToRef.current = gsap.quickTo(underlineEl, "opacity", {
        duration: 0.16,
        ease: "power2.out",
      });
    }, listEl);

    moveUnderlineToKey(activeNavKey, true);

    const observer = new ResizeObserver(() => {
      moveUnderlineToKey(activeNavKey, true);
    });
    observer.observe(listEl);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [activeNavKey, locale, moveUnderlineToKey]);

  // Smoothly update underline when active route or open menu changes
  useEffect(() => {
    moveUnderlineToKey(activeNavKey, false);
  }, [activeNavKey, moveUnderlineToKey]);

  // Mobile search & categorized lists
  const normalizedQuery = mobileQuery.trim().toLowerCase();

  const filteredMobileLinks = useMemo(() => {
    if (!normalizedQuery) return NAV_LINKS;
    return NAV_LINKS.filter((link) => {
      const label = t(
        link.label.toLowerCase() as "home" | "about" | "portfolio" | "blog" | "contact"
      ).toLowerCase();
      return label.includes(normalizedQuery);
    });
  }, [normalizedQuery, t]);

  const categorizedMobileServices = useMemo(() => {
    const groups = SERVICE_CATEGORY_IDS.filter((id) => id !== "all").map((catId) => {
      const items = services
        .filter((service) => SERVICE_METADATA[service.slug]?.category === catId)
        .map((service) => ({
          slug: service.slug,
          href: `/services/${isRtl ? service.arabicSlug : service.slug}`,
          title: tServices(`${service.slug}.title`),
          description: tServices(`${service.slug}.shortDescription`),
        }))
        .filter((item) => {
          if (!normalizedQuery) return true;
          return (
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery)
          );
        });
      return {
        id: catId,
        label: t(`megaMenu.serviceCategories.${catId}`),
        items,
      };
    });

    return groups.filter((group) => group.items.length > 0);
  }, [isRtl, normalizedQuery, t, tServices]);

  const categorizedMobileIndustries = useMemo(() => {
    const groups = INDUSTRY_CATEGORY_IDS.filter((id) => id !== "all").map((catId) => {
      const items = industries
        .filter((industry) => INDUSTRY_METADATA[industry.slug]?.category === catId)
        .map((industry) => ({
          slug: industry.slug,
          href: `/industries/${isRtl ? industry.arabicSlug : industry.slug}`,
          title: tIndustries(`${industry.slug}.title`),
          description: tIndustries(`${industry.slug}.shortDescription`),
          tag: tIndustries(`tags.${industry.slug}`),
        }))
        .filter((item) => {
          if (!normalizedQuery) return true;
          return (
            item.title.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery) ||
            item.tag.toLowerCase().includes(normalizedQuery)
          );
        });
      return {
        id: catId,
        label: t(`megaMenu.industryCategories.${catId}`),
        items,
      };
    });

    return groups.filter((group) => group.items.length > 0);
  }, [isRtl, normalizedQuery, t, tIndustries]);

  const totalMobileServices = useMemo(
    () => categorizedMobileServices.reduce((sum, g) => sum + g.items.length, 0),
    [categorizedMobileServices]
  );

  const totalMobileIndustries = useMemo(
    () => categorizedMobileIndustries.reduce((sum, g) => sum + g.items.length, 0),
    [categorizedMobileIndustries]
  );

  const noMobileSearchResults =
    normalizedQuery.length > 0 &&
    filteredMobileLinks.length === 0 &&
    totalMobileServices === 0 &&
    totalMobileIndustries === 0;

  // Auto-expand matching mobile accordions while searching
  const activeMobileAccordionValues = useMemo(() => {
    if (!normalizedQuery) return mobileAccordions;
    const openSections: string[] = [];
    if (totalMobileServices > 0) openSections.push("services");
    if (totalMobileIndustries > 0) openSections.push("industries");
    return openSections;
  }, [mobileAccordions, normalizedQuery, totalMobileIndustries, totalMobileServices]);

  const handleOpenQuote = (source: "header" | "mobile-drawer") => {
    setActiveMenu("");
    setMobileOpen(false);
    openQuoteModal();
    event({
      action: "click_quote",
      category: source,
      label: source === "header" ? "Header Request Quote CTA" : "Mobile Drawer Quote CTA",
    });
  };

  return (
    <header
      ref={headerRef}
      onFocusCapture={() => setFocusWithinHeader(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusWithinHeader(false);
        }
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity]",
        isHidden
          ? "-translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      )}
    >
      <div className="container relative mx-auto px-3 sm:px-4">
        {/* Compositor-only floating hairline background layer:
            Starts invisible for full-width open top bar at y=0, then fades and
            scales softly into a floating hairline card once scrolled. */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-2 inset-x-3 rounded-2xl border border-border/80 bg-background/96 shadow-[0_14px_40px_-16px_hsl(var(--foreground)/0.14)] dark:shadow-[0_18px_48px_-14px_hsl(0_0%_0%/0.65)]",
            "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform]",
            isScrolled
              ? "opacity-100 scale-100"
              : "opacity-0 scale-[0.985]"
          )}
        >
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent" />
        </div>

        <div className="relative flex h-20 items-center justify-between px-2 sm:px-3">
          {/* Mobile Top Bar (< lg) */}
          <div
            className="flex w-full items-center justify-between lg:hidden"
            dir={isRtl ? "rtl" : "ltr"}
          >
            <div className="flex flex-1 items-center justify-start">
              <Sheet
                open={mobileOpen}
                onOpenChange={(nextOpen) => {
                  setMobileOpen(nextOpen);
                  if (!nextOpen) {
                    setMobileQuery("");
                  }
                }}
              >
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-11 w-11"
                    aria-label={t("openMenu")}
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>

                <SheetContent
                  side={isRtl ? "right" : "left"}
                  className="flex w-[min(92vw,390px)] flex-col gap-0 border-border/80 bg-background/98 p-0"
                >
                  <SheetHeader className="border-b border-border/60 px-5 py-4">
                    <SheetTitle>
                      <VisuallyHidden>{t("mobileMenu")}</VisuallyHidden>
                    </SheetTitle>
                    <div className="flex items-center justify-between pe-7">
                      <Logo onClick={() => setMobileOpen(false)} />
                    </div>
                  </SheetHeader>

                  {/* Mobile Instant Search */}
                  <div className="border-b border-border/60 bg-secondary/20 px-4 py-3">
                    <div className="relative">
                      <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                      />
                      <input
                        type="search"
                        value={mobileQuery}
                        onChange={(e) => setMobileQuery(e.target.value)}
                        placeholder={t("mobile.searchPlaceholder")}
                        aria-label={t("mobile.searchPlaceholder")}
                        className="h-11 w-full rounded-lg border border-border/80 bg-background ps-9 pe-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25"
                      />
                      {mobileQuery.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setMobileQuery("")}
                          aria-label={t("mobile.clearSearch")}
                          className="absolute end-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Mobile Categorized Scroll List */}
                  <ScrollArea data-lenis-prevent className="min-h-0 flex-1 px-4 py-4">
                    {noMobileSearchResults ? (
                      <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-border/80 bg-secondary/20 px-5 py-8 text-center">
                        <p className="text-sm font-medium text-foreground">
                          {t("mobile.noResults")}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {t("mobile.noResultsHint")}
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setMobileQuery("")}
                          className="mt-4 h-9 gap-1.5"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>{t("mobile.resetSearch")}</span>
                        </Button>
                      </div>
                    ) : (
                      <nav
                        aria-label={t("mobile.navigationLabel")}
                        className="flex flex-col gap-2 pb-4"
                      >
                        {filteredMobileLinks.length > 0 && (
                          <div className="flex flex-col gap-1">
                            {filteredMobileLinks.map((link) => (
                              <MobileNavLink
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                              >
                                {t(
                                  link.label.toLowerCase() as
                                    | "home"
                                    | "about"
                                    | "portfolio"
                                    | "blog"
                                    | "contact"
                                )}
                              </MobileNavLink>
                            ))}
                          </div>
                        )}

                        <Accordion
                          type="multiple"
                          value={activeMobileAccordionValues}
                          onValueChange={(values) => {
                            if (!normalizedQuery) {
                              setMobileAccordions(values);
                            }
                          }}
                          className="w-full"
                        >
                          {totalMobileServices > 0 && (
                            <AccordionItem value="services" className="border-b border-border/50">
                              <AccordionTrigger className="min-h-[46px] py-3 text-base font-medium text-foreground hover:no-underline">
                                <span className="flex items-center gap-2">
                                  <span>{t("services")}</span>
                                  <span className="text-xs font-normal tabular-nums text-muted-foreground">
                                    ({t("mobile.servicesCount", { count: totalMobileServices })})
                                  </span>
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="pb-4">
                                <div className="flex flex-col gap-4 pt-1">
                                  {categorizedMobileServices.map((group) => (
                                    <div key={group.id} className="space-y-1.5">
                                      <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-accent-ink">
                                        {group.label}
                                      </p>
                                      <div className="flex flex-col gap-1 border-s border-border/70 ps-2.5">
                                        {group.items.map((item) => (
                                          <MobileSubLink
                                            key={item.slug}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                          >
                                            {item.title}
                                          </MobileSubLink>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          )}

                          {totalMobileIndustries > 0 && (
                            <AccordionItem value="industries" className="border-b-0">
                              <AccordionTrigger className="min-h-[46px] py-3 text-base font-medium text-foreground hover:no-underline">
                                <span className="flex items-center gap-2">
                                  <span>{t("industries")}</span>
                                  <span className="text-xs font-normal tabular-nums text-muted-foreground">
                                    ({t("mobile.industriesCount", { count: totalMobileIndustries })})
                                  </span>
                                </span>
                              </AccordionTrigger>
                              <AccordionContent className="pb-4">
                                <div className="flex flex-col gap-4 pt-1">
                                  <MobileSubLink
                                    href="/industries"
                                    onClick={() => setMobileOpen(false)}
                                    highlight
                                  >
                                    {t("allIndustries")}
                                  </MobileSubLink>

                                  {categorizedMobileIndustries.map((group) => (
                                    <div key={group.id} className="space-y-1.5">
                                      <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-accent-ink">
                                        {group.label}
                                      </p>
                                      <div className="flex flex-col gap-1 border-s border-border/70 ps-2.5">
                                        {group.items.map((item) => (
                                          <MobileSubLink
                                            key={item.slug}
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                          >
                                            {item.title}
                                          </MobileSubLink>
                                        ))}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          )}
                        </Accordion>
                      </nav>
                    )}
                  </ScrollArea>

                  {/* Sticky Mobile Drawer Conversion Footer */}
                  <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border/70 bg-background/98 p-4 sm:flex-nowrap">
                    <Button
                      variant="outline"
                      className="min-h-[44px] shrink-0 gap-1.5 whitespace-nowrap px-3 text-xs sm:text-sm"
                      asChild
                    >
                      <a
                        href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t("whatsappHeaderMessage"))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => {
                          setMobileOpen(false);
                          event({
                            action: "click_whatsapp",
                            category: "mobile-drawer",
                            label: "Mobile Drawer WhatsApp",
                          });
                        }}
                      >
                        <WhatsappIcon className="h-4 w-4 shrink-0" />
                        <span>{t("mobile.whatsappCta")}</span>
                      </a>
                    </Button>
                    <Button
                      type="button"
                      onClick={() => handleOpenQuote("mobile-drawer")}
                      className="min-h-[44px] flex-1 min-w-[140px] whitespace-nowrap px-3.5 text-xs font-medium sm:text-sm"
                    >
                      {t("mobile.quoteCta")}
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex flex-1 justify-center">
              <Logo className="shrink-0" />
            </div>

            <div className="flex flex-1 items-center justify-end gap-0.5">
              <LanguageSwitcher />
              <Button variant="ghost" size="icon" className="h-10 w-10" asChild>
                <a
                  href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t("whatsappHeaderMessage"))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("chatOnWhatsApp")}
                  onClick={() =>
                    event({
                      action: "click_whatsapp",
                      category: "header",
                      label: "WhatsApp Icon",
                    })
                  }
                >
                  <WhatsappIcon className="h-5 w-5" />
                </a>
              </Button>
              <ThemeToggle />
            </div>
          </div>

          {/* Desktop 3-Zone Top Bar (>= lg) */}
          <div className="hidden w-full items-center justify-between gap-2 xl:gap-6 lg:flex">
            {/* Zone 1: Brand Wordmark */}
            <div className="flex shrink-0 items-center">
              <Logo className="shrink-0" />
            </div>

            {/* Zone 2: Single-Line Navigation Links + GSAP Sliding Underline */}
            <nav className="flex min-w-0 flex-none items-center justify-center">
              <NavigationMenu
                dir={isRtl ? "rtl" : "ltr"}
                value={activeMenu}
                onValueChange={setActiveMenu}
                className="static"
              >
                <NavigationMenuList
                  ref={navListRef}
                  onMouseLeave={() => moveUnderlineToKey(activeNavKey)}
                  className="relative"
                >
                  <NavigationMenuItem>
                    <NavLink
                      href="/"
                      navKey="home"
                      onHover={() => moveUnderlineToKey("home")}
                    >
                      {t("home")}
                    </NavLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavLink
                      href="/about"
                      navKey="about"
                      onHover={() => moveUnderlineToKey("about")}
                    >
                      {t("about")}
                    </NavLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem value="services">
                    <NavigationMenuTrigger
                      data-nav-key="services"
                      data-active={pathname.startsWith("/services") ? "true" : undefined}
                      onMouseEnter={() => moveUnderlineToKey("services")}
                      onFocus={() => moveUnderlineToKey("services")}
                      className={cn(
                        pathname.startsWith("/services") && "text-foreground"
                      )}
                    >
                      {t("services")}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <MegaMenuPanel
                        kind="services"
                        onCloseMenu={() => setActiveMenu("")}
                      />
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem value="industries">
                    <NavigationMenuTrigger
                      data-nav-key="industries"
                      data-active={pathname.startsWith("/industries") ? "true" : undefined}
                      onMouseEnter={() => moveUnderlineToKey("industries")}
                      onFocus={() => moveUnderlineToKey("industries")}
                      className={cn(
                        pathname.startsWith("/industries") && "text-foreground"
                      )}
                    >
                      {t("industries")}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <MegaMenuPanel
                        kind="industries"
                        onCloseMenu={() => setActiveMenu("")}
                      />
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavLink
                      href="/portfolio"
                      navKey="portfolio"
                      onHover={() => moveUnderlineToKey("portfolio")}
                    >
                      {t("portfolio")}
                    </NavLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavLink
                      href="/blog"
                      navKey="blog"
                      onHover={() => moveUnderlineToKey("blog")}
                    >
                      {t("blog")}
                    </NavLink>
                  </NavigationMenuItem>

                  <NavigationMenuItem>
                    <NavLink
                      href="/contact"
                      navKey="contact"
                      onHover={() => moveUnderlineToKey("contact")}
                    >
                      {t("contact")}
                    </NavLink>
                  </NavigationMenuItem>

                  {/* GSAP Sliding Underline Track */}
                  <span
                    ref={underlineRef}
                    aria-hidden="true"
                    style={{ left: 0 }}
                    className="pointer-events-none absolute bottom-1 h-[2px] rounded-full bg-accent-ink opacity-0 will-change-transform"
                  />
                </NavigationMenuList>
              </NavigationMenu>
            </nav>

            {/* Zone 3: Utilities + Hairline Divider + Compact Request Quote CTA */}
            <div className="flex shrink-0 items-center gap-0.5 xl:gap-1">
              <LanguageSwitcher />
              <Button variant="ghost" size="icon" className="h-8 w-8 xl:h-9 xl:w-9" asChild>
                <a
                  href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(t("whatsappHeaderMessage"))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("chatOnWhatsApp")}
                  onClick={() =>
                    event({
                      action: "click_whatsapp",
                      category: "header",
                      label: "WhatsApp Icon",
                    })
                  }
                >
                  <WhatsappIcon className="h-[18px] w-[18px]" />
                </a>
              </Button>
              <ThemeToggle />

              <span
                aria-hidden="true"
                className="mx-1 xl:mx-1.5 h-5 w-px bg-border/80"
              />

              <Button
                type="button"
                size="sm"
                onClick={() => handleOpenQuote("header")}
                className="h-8 xl:h-9 whitespace-nowrap shrink-0 rounded-lg px-2.5 xl:px-3.5 text-xs font-medium"
              >
                {t("requestQuote")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  navKey,
  onHover,
  children,
}: {
  href: React.ComponentProps<typeof Link>["href"];
  navKey: TopNavKey;
  onHover: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentPath =
    typeof href === "string" ? href : (href as { pathname: string }).pathname;
  const isActive =
    pathname === currentPath ||
    (currentPath !== "/" && pathname.startsWith(currentPath as string));

  return (
    <NavigationMenuLink asChild active={isActive}>
      <Link
        href={href}
        data-nav-key={navKey}
        aria-current={isActive ? "page" : undefined}
        onMouseEnter={onHover}
        onFocus={onHover}
        className={cn(
          navigationMenuTriggerStyle(),
          "px-2.5 xl:px-3.5 text-[13px] xl:text-sm",
          isActive && "text-foreground font-semibold"
        )}
      >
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
  href: React.ComponentProps<typeof Link>["href"];
  onClick: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentPath =
    typeof href === "string" ? href : (href as { pathname: string }).pathname;
  const isActive =
    pathname === currentPath ||
    (currentPath !== "/" && pathname.startsWith(currentPath as string));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-[44px] items-center rounded-lg px-2.5 text-base font-medium transition-colors",
        isActive
          ? "bg-secondary/70 text-foreground font-semibold"
          : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}

function MobileSubLink({
  href,
  onClick,
  highlight = false,
  children,
}: {
  href: React.ComponentProps<typeof Link>["href"];
  onClick: () => void;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentPath =
    typeof href === "string" ? href : (href as { pathname: string }).pathname;
  const isActive =
    pathname === currentPath ||
    (currentPath !== "/" && pathname.startsWith(currentPath as string));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex min-h-[42px] items-center rounded-lg px-2.5 py-2 text-sm transition-colors",
        highlight && "font-semibold text-foreground bg-secondary/40",
        isActive
          ? "bg-secondary/70 font-semibold text-accent-ink"
          : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}
