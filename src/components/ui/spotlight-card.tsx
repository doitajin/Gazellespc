"use client";

import React, { useRef, ReactNode } from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import { THESIS_DURATION, THESIS_EASE } from '@/lib/motion';

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; // When true, ignores size prop and uses width/height or className
}

// NOTE: glowColor is accepted for API compatibility but no longer has any
// visual effect — the pointer-following spotlight border was removed
// site-wide. Kept so the ~50 call sites don't need to change.

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96'
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor: _glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Glow (data-glow + pointer-following radial gradient) has been removed
  // site-wide. The card keeps its layout, border, shadow, and hover/tap
  // motion — only the spotlight border-follow effect is gone.

  // Determine sizing
  const getSizeClasses = () => {
    if (customSize) {
      return ''; // Let className or inline styles handle sizing
    }
    return sizeMap[size];
  };

  const getInlineStyles = (): React.CSSProperties => {
    const baseStyles: React.CSSProperties & Record<string, string | number> = {
      position: 'relative' as const,
      touchAction: 'auto', // Ensure scrolling is always enabled
    };

    // Add width and height if provided
    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }

    return baseStyles;
  };

  return (
    <motion.div
      ref={cardRef}
      style={getInlineStyles() as MotionStyle}
      whileHover={{ scale: 1.012, transition: { duration: THESIS_DURATION.hover, ease: THESIS_EASE } }}
      whileTap={{ scale: 0.985, transition: { duration: THESIS_DURATION.feedback, ease: THESIS_EASE } }}
      // PERF: no backdrop-blur here. These cards sit on a near-flat section
      // background, so blurring it produced an identical result — but six of
      // them on screen meant ~1M px² of backdrop re-sampled every scroll frame.
      className={`
${getSizeClasses()}
${!customSize ? 'aspect-[3/4]' : ''}
rounded-xl
relative
flex flex-col
shadow-[0_1rem_2rem_-1rem_rgba(0,0,0,0.1)]
dark:shadow-[0_1rem_2rem_-1rem_black]
gap-2
border border-border/30 dark:border-white/[0.08]
bg-card/60 dark:bg-card/30
${className}
`.trim().replace(/\s+/g, ' ')}
    >
      {children}
    </motion.div>
  );
};

export { GlowCard };
