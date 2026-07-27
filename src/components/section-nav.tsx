"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const sections = [
  { id: "hero", key: "hero" },
  { id: "company-metrics", key: "metrics" },
  { id: "services", key: "services" },
  { id: "digital-experience", key: "digitalExperience" },
  { id: "client-showcase", key: "showcase" },
  { id: "industries", key: "industries" },
  { id: "working-process", key: "process" },
  { id: "blog", key: "blog" },
  { id: "faq", key: "faq" },
];

export default function SectionNav() {
  const [activeSection, setActiveSection] = useState("hero");
  const [visible, setVisible] = useState(false);
  const t = useTranslations("SectionNav");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -60% 0px", threshold: 0 }
    );

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    elements.forEach((el) => observer.observe(el!));

    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed left-0 right-0 z-40 transition-all duration-300 border-b bg-background/80 backdrop-blur-md",
        visible ? "top-20 opacity-100" : "-top-12 opacity-0 pointer-events-none"
      )}
    >
      <div className="container mx-auto px-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1 py-2 text-sm whitespace-nowrap">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => handleClick(section.id)}
              className={cn(
                "px-3 py-1.5 rounded-full transition-colors text-xs font-medium",
                activeSection === section.id
                  ? "bg-accent/10 text-accent"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {t(section.key)}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
