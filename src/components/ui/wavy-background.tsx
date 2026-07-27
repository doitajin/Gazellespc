"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState, useMemo } from "react";
// Assumes you have 'simplex-noise' installed: npm install simplex-noise
import { createNoise3D } from "simplex-noise";

// --- Type Definitions for Props ---
interface WavyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;

  // New User-Declared Variables for wave customization
  numWaves?: number;
  noiseScale?: number;
  noiseOffset?: number;
  drawStep?: number;
}

// --- Constants (Defaults for internal use if props are missing) ---
const DEFAULT_COLORS = [
  "#4FC3F7",
  "#0D6EB8",
  "#26A69A",
  "#4DD0E1",
  "#5C9CE6",
  "#66BB6A",
];


// --- Component ---
export const WavyBackground: React.FC<WavyBackgroundProps> = ({
  children,
  className,
  containerClassName,
  colors = DEFAULT_COLORS, // Use default if array is not provided
  waveWidth = 80,
  backgroundFill = "black",
  blur = 8,
  speed = "fast",
  waveOpacity = 1.0,
  // Assign new props with internal names and defaults
  numWaves: numberOfWaves = 6,
  noiseScale = 3,
  noiseOffset = 0.5,
  drawStep = 5,
  ...props
}) => {
  // Simplex Noise Generator (memoized)
  const noise = useMemo(() => createNoise3D(), []);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // State for Safari quirk handling
  const [isSafari, setIsSafari] = useState(false);

  // Safari Check (runs once on mount)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSafari(
        navigator.userAgent.includes("Safari") &&
        !navigator.userAgent.includes("Chrome")
      );
    }
  }, []);

  // Main Animation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    // Check for client-side environment and canvas reference
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Local state variables for animation loop
    let w: number, h: number;
    let time = 0; // Renamed from 'nt' to 'time' for clarity
    let animationId: number;

    const getSpeed = () => {
      switch (speed) {
        case "slow":
          return 0.0005;
        case "fast":
          return 0.0015;
        default:
          return 0.001;
      }
    };

    const drawWave = (n: number) => {
      time += getSpeed();

      for (let i = 0; i < n; i++) {
        // Setup for the current wave
        ctx.beginPath();
        ctx.lineWidth = waveWidth;
        // Use the colors array passed from props
        ctx.strokeStyle = colors[i % colors.length];

        // Loop across the canvas width using the user-defined drawStep
        for (let x = 0; x < w; x += drawStep) {
          // Noise calculation using user-defined scale and offset
          // x / w * noiseScale: Controls horizontal wave width
          // i * noiseOffset: Controls vertical spacing between waves
          const noiseValue = noise((x / w) * noiseScale, i * noiseOffset, time) * 100;

          const y = noiseValue + h * 0.5; // Draw waves centered vertically
          ctx.lineTo(x, y);
        }

        ctx.stroke();
        ctx.closePath();
      }
    };

    const render = () => {
      // 1. Clear Canvas/Draw Background
      ctx.fillStyle = backgroundFill;
      ctx.globalAlpha = waveOpacity;
      ctx.fillRect(0, 0, w, h);

      // 2. Draw Waves - Use the user-defined number of waves
      ctx.globalAlpha = 1.0; // Reset alpha for waves
      drawWave(numberOfWaves);

      // 3. Loop
      animationId = requestAnimationFrame(render);
    };

    const init = () => {
      const container = canvas.parentElement;
      if (!container) return;

      // Set canvas dimensions to container size
      w = ctx.canvas.width = container.offsetWidth;
      h = ctx.canvas.height = container.offsetHeight;

      // Apply blur filter using Canvas context or CSS (for Safari quirk)
      if (!isSafari) {
        ctx.filter = `blur(${blur}px)`;
      } else {
        ctx.filter = 'none';
      }

      render();
    };

    const handleResize = () => {
      const container = canvas.parentElement;
      if (!container || !ctx) return;

      // Re-set dimensions and re-apply filter on resize
      w = ctx.canvas.width = container.offsetWidth;
      h = ctx.canvas.height = container.offsetHeight;
      if (!isSafari) {
        ctx.filter = `blur(${blur}px)`;
      } else {
        ctx.filter = 'none';
      }
    }

    init();

    // Add event listener for responsive resizing
    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [
    // 1. Array/Function dependencies (pass by reference)
    colors, // FIX: Pass the entire array reference to keep dependency size stable
    noise,

    // 2. Scalar dependencies (pass by value)
    backgroundFill,
    blur,
    speed,
    waveOpacity,
    waveWidth,
    isSafari,

    // 3. New user-declared props
    numberOfWaves,
    noiseScale,
    noiseOffset,
    drawStep,
  ]);


  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center",
        containerClassName
      )}
    >
      <canvas
        className="absolute inset-0 z-0"
        ref={canvasRef}
        id="canvas"
        // Conditional CSS filter for Safari (known quirk)
        style={{
          ...(isSafari ? { filter: `blur(${blur}px)` } : {}),
        }}
      ></canvas>
      {/* Children are positioned on top of the canvas */}
      <div className={cn("relative z-10", className)} {...props}>
        {children}
      </div>
    </div>
  );
};
