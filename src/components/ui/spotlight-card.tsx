"use client";

import React, { useEffect, useRef, ReactNode, useState } from 'react';
import { motion } from 'framer-motion';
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

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 }
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96'
};

const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [glowEnabled, setGlowEnabled] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      try {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
          (window.innerWidth <= 768);
      } catch {
        return true;
      }
    };

    const mobile = checkMobile();
    if (!mobile) {
      setGlowEnabled(true);
      const style = document.createElement("style");
      style.textContent = beforeAfterStyles;
      document.head.appendChild(style);

      const syncPointer = (e: PointerEvent) => {
        const { clientX: cx, clientY: cy } = e;

        if (cardRef.current) {
          const rect = cardRef.current.getBoundingClientRect();
          // Use card-relative coordinates so the glow works correctly
          // even when CSS transforms (scale) are applied by framer-motion
          const x = cx - rect.left;
          const y = cy - rect.top;
          cardRef.current.style.setProperty('--x', x.toFixed(2));
          cardRef.current.style.setProperty('--xp', (cx / window.innerWidth).toFixed(2));
          cardRef.current.style.setProperty('--y', y.toFixed(2));
          cardRef.current.style.setProperty('--yp', (cy / window.innerHeight).toFixed(2));
        }
      };

      document.addEventListener('pointermove', syncPointer);
      return () => {
        document.head.removeChild(style);
        document.removeEventListener('pointermove', syncPointer);
      };
    }
  }, []);

  const { base, spread } = glowColorMap[glowColor];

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
      '--base': base,
      '--spread': spread,
      '--radius': '12',
      '--border': '1',
      '--backdrop': 'hsl(var(--card) / 0.6)',
      '--backdrop-dark': 'hsl(var(--card) / 0.4)',
      '--backup-border': 'hsl(var(--border) / 0.25)',
      '--size': '220',
      '--outer': '1',
      '--border-size': 'calc(var(--border, 1) * 1px)',
      '--spotlight-size': 'calc(var(--size, 180) * 1px)',
      '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 70) * 1%) / var(--bg-spot-opacity, 0.08)), transparent
      )`,
      backgroundColor: 'var(--backdrop, transparent)',
      backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
      backgroundPosition: '50% 50%',
      // NOTE: 'fixed' breaks inside CSS transforms (e.g. framer-motion scale).
      // Using 'local' keeps the gradient positioned relative to the element.
      backgroundAttachment: 'local' as const,
      border: 'var(--border-size) solid var(--backup-border)',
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

  const beforeAfterStyles = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: inherit;
      background-attachment: local;
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
    }
    
    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) calc(var(--saturation, 100) * 1%) calc(var(--lightness, 50) * 1%) / var(--border-spot-opacity, 1)), transparent 100%
      );
      filter: brightness(2);
    }
    
    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / var(--border-light-opacity, 1)), transparent 100%
      );
    }
    
    [data-glow] [data-glow] {
      position: absolute;
      inset: 0;
      will-change: filter;
      opacity: var(--outer, 1);
      border-radius: inherit;
      border-width: calc(var(--border-size) * 20);
      filter: blur(calc(var(--border-size) * 10));
      background: none;
      pointer-events: none;
      border: none;
    }
    
    [data-glow] > [data-glow]::before {
      inset: -10px;
      border-width: 10px;
    }
    
    /* Dark mode adjustments */
    .dark [data-glow] {
      --backdrop: hsl(var(--card) / 0.4) !important;
      --backup-border: hsl(var(--border) / 0.25) !important;
    }
  `;



  return (
    <motion.div
      ref={cardRef}

      data-glow={glowEnabled ? true : undefined}
      style={glowEnabled ? getInlineStyles() : {}}
      whileHover={glowEnabled ? { scale: 1.012, transition: { duration: THESIS_DURATION.hover, ease: THESIS_EASE } } : undefined}
      whileTap={glowEnabled ? { scale: 0.985, transition: { duration: THESIS_DURATION.feedback, ease: THESIS_EASE } } : undefined}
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

      <div ref={innerRef} data-glow={glowEnabled ? true : undefined}></div>
      {children}
    </motion.div>
  );
};

export { GlowCard };
