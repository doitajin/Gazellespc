/**
 * Motion thesis constants — single source of truth for the site's entrance language.
 *
 * The motion language of Gazelle is "the Reveal Cascade": confident, fluid,
 * considered. One authored easing, shared by every entrance, exit, and feedback
 * animation on the site. Hero BlurText and section headings clear-blur in the
 * same curve; GlowCard hover, wizard selection, and shine buttons all tap into
 * the same vocabulary.
 *
 * Rules:
 *  - Exit faster than entrance (reverse = 60% of entrance duration).
 *  - Cap stagger at STAGGER_LIMIT_MS so lists of any size don't parade in.
 *  - Never animate width/height/margin/top/left — use transform, opacity, filter.
 */

import type { Transition, Variants } from "framer-motion";

/**
 * Exponential ease-out — decelerates into rest.
 * Used for everything except spring-based feedback and the marquee.
 */
export const THESIS_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Named durations in seconds. Feedback is short enough to feel like latency-free
 * acknowledgement; entrance is long enough to read as deliberate choreography.
 */
export const THESIS_DURATION = {
  feedback: 0.18,
  hover: 0.2,
  state: 0.28,
  enter: 0.6,
  exit: 0.35,
  curtain: 0.32,
} as const;

/**
 * Stagger cap — lists beyond this many items arrive together.
 * Prevents the 12-item industries grid from dancing in over a full second.
 */
export const STAGGER_LIMIT_MS = 300;

/**
 * Standard transition used by every reveal.
 */
export const revealTransition = (duration: number = THESIS_DURATION.enter): Transition => ({
  duration,
  ease: THESIS_EASE,
});

/**
 * Variant objects — call sites import these so the easing curve can never
 * drift between components.
 */

export const riseVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const blurRiseVariants: Variants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export const driftLeftVariants: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0 },
};

export const driftRightVariants: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0 },
};

export const curtainVariants: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)" },
  visible: { clipPath: "inset(0 0 0% 0)" },
};

/**
 * Feedback-only variants — used by wizard step transitions and selection cards.
 * The blur settle mirrors the hero BlurText but at a fraction of the distance,
 * so the wizard feels continuous with the hero. Single Variants object so
 * framer-motion can resolve `exit` as a string label without a separate object.
 */
export const stepEnterVariants: Variants = {
  hidden: { opacity: 0, x: 24, filter: "blur(2px)" },
  visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  exit: { opacity: 0, x: -24, filter: "blur(2px)" },
};

/**
 * Container variant for stagger groups. Children with variant="visible" inherit
 * the `visible` state with a 60ms delay, capped at STAGGER_LIMIT_MS via delayChildren.
 */
export const staggerContainer = (
  staggerSeconds: number = 0.06,
  delayChildren: number = 0.08
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: staggerSeconds,
      staggerDirection: 1,
      delayChildren,
    },
  },
});

/**
 * Compute a stagger delay that respects the cap. Useful when the parent passes
 * an explicit `index` rather than relying on framer's stagger.
 */
export const cappedStagger = (indexMs: number, totalMs: number = STAGGER_LIMIT_MS): number =>
  Math.min(indexMs, totalMs);

export type RevealVariant = "rise" | "blur-rise" | "drift-start" | "drift-end" | "curtain";