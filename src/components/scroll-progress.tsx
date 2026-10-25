"use client";

import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin reading-progress bar pinned to the top of the viewport.
 * Part of the "guided scrolling" pattern: users always know how much
 * content remains and where they are on the page.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-[0_50%] bg-gradient-to-r from-accent/70 via-accent to-accent/70 rtl:origin-[100_50%]"
    />
  );
}
