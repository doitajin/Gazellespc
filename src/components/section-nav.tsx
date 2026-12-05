"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ListTree } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const sections = [
  { id: "hero", key: "hero" },
  { id: "company-metrics", key: "metrics" },
  { id: "services", key: "services" },
  { id: "digital-experience", key: "digitalExperience" },
  { id: "clients", key: "showcase" },
  { id: "industries", key: "industries" },
  { id: "process", key: "process" },
  { id: "blog", key: "blog" },
  { id: "faq", key: "faq" },
] as const;

export default function SectionNav() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  const locale = useLocale();
  const isRtl = locale === "ar";
  const t = useTranslations("SectionNav");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length > 0) {
          setActiveSection(intersecting[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: 0 }
    );

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.45);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as {
      __lenis?: { scrollTo: (target: Element, options?: { offset?: number }) => void };
    }).__lenis;

    if (lenis) {
      lenis.scrollTo(el, { offset: -96 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectSection = (id: string) => {
    setOpen(false);
    // Wait briefly so Radix Sheet releases body scroll lock before scrolling
    window.setTimeout(() => {
      scrollToSection(id);
    }, 160);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <nav
        aria-label={t("openNav")}
        data-visible={visible}
        className={cn(
          "fixed top-1/2 -translate-y-1/2 end-3 sm:end-4 z-40 will-change-[transform,opacity]",
          "transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          visible
            ? "translate-x-0 opacity-100"
            : "translate-x-16 rtl:-translate-x-16 opacity-0 pointer-events-none"
        )}
      >
        <SheetTrigger asChild>
          <button
            type="button"
            aria-label={t("openNav")}
            title={t("openNav")}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-border/75 bg-background/90 text-foreground shadow-md backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ListTree className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </SheetTrigger>
      </nav>

      <SheetContent
        side={isRtl ? "left" : "right"}
        style={{
          left: isRtl ? 0 : "auto",
          right: isRtl ? "auto" : 0,
        }}
        className="flex w-[min(86vw,310px)] flex-col gap-0 border-border/75 bg-background/95 p-0 backdrop-blur-md"
      >
        <SheetHeader className="px-5 pb-3 pt-6 text-start sm:text-start">
          <SheetTitle className="font-headline text-base font-semibold tracking-tight text-foreground">
            {t("drawerTitle")}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 pb-6 pt-2">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleSelectSection(section.id)}
                className={cn(
                  "group flex min-h-[42px] w-full cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-start text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-secondary font-semibold text-accent-ink"
                    : "font-medium text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                )}
              >
                <span className="truncate">{t(section.key)}</span>
                <ArrowRight
                  aria-hidden="true"
                  className={cn(
                    "h-3.5 w-3.5 shrink-0 transition-transform duration-200",
                    isActive
                      ? "opacity-100 text-accent-ink"
                      : "opacity-0 group-hover:opacity-70 group-hover:translate-x-0.5",
                    isRtl && "rotate-180 group-hover:-translate-x-0.5"
                  )}
                />
              </button>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
