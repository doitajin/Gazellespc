"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import { Children, useMemo, type ReactNode } from "react";
import {
  STAGGER_LIMIT_MS,
  THESIS_DURATION,
  blurRiseVariants,
  curtainVariants,
  driftLeftVariants,
  driftRightVariants,
  revealTransition,
  riseVariants,
  staggerContainer,
  type RevealVariant,
} from "@/lib/motion";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

type Props = Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate"> & {
  children: ReactNode;
  className?: string;
  /**
   * The reveal variant. Defaults to `rise` for backward compatibility.
   *
   * - `rise` — y: 24 → 0, opacity 0 → 1.
   * - `blur-rise` — filter: blur(4px) → 0, y: 8 → 0, opacity 0 → 1. Echoes the hero BlurText.
   * - `drift-start` — x: ±32 → 0 (enters from the *start* edge in reading direction).
   * - `drift-end` — x: ±32 → 0 (enters from the *end* edge in reading direction).
   * - `curtain` — clip-path top-down reveal. Use for the SectionNav.
   */
  variant?: RevealVariant;
  /**
   * Delay in seconds before the reveal starts. Used to chain entrances within
   * a section (e.g. badge → heading → body).
   */
  delay?: number;
  /**
   * Override the entrance duration. Exits always derive from this automatically.
   */
  duration?: number;
};

/**
 * Single source of truth for section entrance motion. Every section heading,
 * every cascade block, every column reveal flows through this primitive so the
 * site's motion language stays coherent.
 */
export function Reveal({
  children,
  className,
  variant = "rise",
  delay = 0,
  duration = THESIS_DURATION.enter,
  ...rest
}: Props) {
  const locale = useLocale();
  const prefersReducedMotion = useReducedMotion();

  const variants = useMemo(() => {
    if (variant === "blur-rise") return blurRiseVariants;
    if (variant === "curtain") return curtainVariants;
    if (variant === "drift-start") {
      return locale === "ar" ? driftRightVariants : driftLeftVariants;
    }
    if (variant === "drift-end") {
      return locale === "ar" ? driftLeftVariants : driftRightVariants;
    }
    return riseVariants;
  }, [variant, locale]);

  // Respect prefers-reduced-motion at the JS layer — framer-motion's flag only
  // protects motion components; the global CSS rule covers CSS animations.
  if (prefersReducedMotion) {
    return (
      <div className={cn(className)} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={revealTransition(duration)}
      // delay is composed on top of the transition so duration is preserved
      // and stagger between siblings can be expressed in seconds directly.
      variants={mergeDelay(variants, delay)}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Spread a per-variant delay onto every state of a framer-motion variant object.
 * Without this, `delay` only applies to the entry transition.
 */
function mergeDelay<T extends { hidden?: object; visible?: object; exit?: object }>(
  variants: T,
  delay: number
): T {
  if (!delay) return variants;
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(variants)) {
    if (value && typeof value === "object") {
      result[key] = { ...(value as object), transition: { delay } };
    } else {
      result[key] = value;
    }
  }
  return result as T;
}

type StaggerGroupProps = Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate"> & {
  children: ReactNode;
  className?: string;
  /**
   * Per-item stagger in seconds. Defaults to 0.06 (60 ms / item).
   * The container caps total delay at STAGGER_LIMIT_MS / 1000 so a long list
   * doesn't parade in.
   */
  stagger?: number;
  /**
   * Delay before the first child enters. Useful when a heading above has
   * already done its reveal.
   */
  delayChildren?: number;
  /**
   * Variant used by every child item. Defaults to `rise`.
   */
  itemVariant?: RevealVariant;
};

/**
 * Wrap a list of items to stagger their entrance. Children are wrapped in
 * motion.div with the chosen item variant. Cap-aware: if the list exceeds
 * STAGGER_LIMIT_MS worth of items, the stagger is clamped so the tail arrives
 * with the head.
 */
export function RevealStaggerGroup({
  children,
  className,
  stagger = 0.06,
  delayChildren = 0.08,
  ...rest
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();
  const items = Children.toArray(children);

  const cappedStagger = useMemo(() => {
    if (items.length === 0) return stagger;
    const totalSeconds = stagger * items.length;
    const capSeconds = STAGGER_LIMIT_MS / 1000;
    return totalSeconds > capSeconds ? capSeconds / items.length : stagger;
  }, [items.length, stagger]);

  if (prefersReducedMotion) {
    return (
      <div className={cn(className)} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={staggerContainer(cappedStagger, delayChildren)}
      {...rest}
    >
      {items.map((child, index) => (
        <RevealItem key={(child as { key?: string })?.key ?? index} index={index}>
          {child}
        </RevealItem>
      ))}
    </motion.div>
  );
}

function RevealItem({ children }: { children: ReactNode; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <>{children}</>;
  return (
    <motion.div
      variants={riseVariants}
      transition={revealTransition(THESIS_DURATION.enter)}
    >
      {children}
    </motion.div>
  );
}