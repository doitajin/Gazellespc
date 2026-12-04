"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Star, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";

export type Testimonial = {
  id?: number | string;
  name: string;
  role?: string;
  company?: string;
  content: string;
  rating?: number;
  avatar?: string;
  /** Optional impact highlight pill, e.g. "2x Clinic Bookings via WhatsApp". */
  highlight?: string;
};

type AnimatedTestimonialsProps = {
  testimonials: Testimonial[];
  autoplay?: boolean;
  autoplayInterval?: number;
  trustedCompanies?: string[];
  className?: string;
};

const TITLE_TOKENS = /^(dr|mr|mrs|ms|prof|الدكتور|السيد|السيدة)\.?$/i;

function deriveInitials(name: string): string {
  const words = name
    .split(/\s+/)
    .map((w) => w.replace(/[.،,]/g, ""))
    .filter((w) => w && !TITLE_TOKENS.test(w));
  if (words.length === 0) return name.slice(0, 2).toUpperCase();
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

const STACK_ROTATIONS = [-8, 6, -4, 7, -5, 4] as const;

function getStackRotation(index: number): number {
  return STACK_ROTATIONS[index % STACK_ROTATIONS.length];
}

export function AnimatedTestimonials({
  testimonials,
  autoplay = false,
  autoplayInterval = 5000,
  trustedCompanies,
  className,
}: AnimatedTestimonialsProps) {
  const t = useTranslations("A11y");
  const [active, setActive] = useState(0);

  const handleNext = () =>
    setActive((prev) => (prev + 1) % testimonials.length);
  const handlePrev = () =>
    setActive(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  const isActive = (index: number) => index === active;

  useEffect(() => {
    if (!autoplay || testimonials.length === 0) return;
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, autoplayInterval);
    return () => clearInterval(interval);
  }, [autoplay, autoplayInterval, testimonials.length]);

  const activeTestimonial = testimonials[active];

  return (
    <div className={cn("w-full isolate", className)}>
      <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-2">
        {/* Animated avatar / image stack */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative h-64 w-full sm:h-80 isolate">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => {
                const restRotation = getStackRotation(index);
                return (
                  <motion.div
                    key={testimonial.id ?? testimonial.name}
                    initial={{
                      opacity: 0,
                      scale: 0.9,
                      z: -100,
                      rotate: restRotation,
                    }}
                    animate={{
                      opacity: isActive(index) ? 1 : 0.7,
                      scale: isActive(index) ? 1 : 0.95,
                      z: isActive(index) ? 0 : -100,
                      rotate: isActive(index) ? 0 : restRotation,
                      zIndex: isActive(index)
                        ? 20
                        : testimonials.length + 2 - index,
                      y: isActive(index) ? [0, -60, 0] : 0,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.9,
                      z: 100,
                      rotate: restRotation,
                    }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="absolute inset-0 origin-bottom"
                  >
                  {testimonial.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={500}
                      height={500}
                      draggable={false}
                      className="h-full w-full rounded-xl border border-border/40 object-cover object-center shadow-lg"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-xl border border-accent/25 bg-accent/15 text-6xl font-bold text-accent font-headline">
                      {deriveInitials(testimonial.name)}
                    </div>
                  )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Text content */}
        <div className="flex flex-col justify-between">
          <div>
            {/* Rating */}
            <div className="mb-4 flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-4 w-4",
                    i < (activeTestimonial.rating ?? 5)
                      ? "fill-amber-400 text-amber-400"
                      : "fill-muted text-muted-foreground/40",
                  )}
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
              >
                <h3 className="text-2xl font-bold text-foreground font-headline">
                  {activeTestimonial.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {[activeTestimonial.role, activeTestimonial.company]
                    .filter(Boolean)
                    .join("  ·  ")}
                </p>

                {activeTestimonial.highlight && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent-ink">
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{activeTestimonial.highlight}</span>
                  </div>
                )}

                <motion.p className="mt-5 text-lg leading-relaxed text-foreground/80">
                  {activeTestimonial.content.split(" ").map((word, index) => (
                    <motion.span
                      key={index}
                      initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.012 }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls + trusted companies */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t("previousTestimonial")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t("nextTestimonial")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>

            {trustedCompanies && trustedCompanies.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted-foreground">
                  {t("trustedBy")}
                </span>
                {trustedCompanies.map((company) => (
                  <span
                    key={company}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {company}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
