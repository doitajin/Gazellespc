
"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { CSSProperties, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [isRtl, setIsRtl] = useState(false);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
    // Check direction on client-side
    setIsRtl(document.documentElement.dir === 'rtl');
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 60%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  // Define custom style type to allow for non-standard properties
  const strokeStyle: CSSProperties = {
    WebkitTextStroke: '2px hsl(var(--accent))',
    textStroke: '2px hsl(var(--accent))'
  } as React.CSSProperties;


  return (
    <div
      className="w-full"
      ref={containerRef}
    >
      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-20 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className={cn("h-10 absolute md:left-3 md:right-auto right-3 w-10 rounded-full bg-background flex items-center justify-center", { 'md:right-3 md:left-auto': isRtl, 'left-3': !isRtl })}>
                <div className="h-4 w-4 rounded-full bg-secondary border border-border p-2" />
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:pr-0 md:rtl:pr-20 md:rtl:pl-0 md:text-5xl font-bold text-muted-foreground ">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 md:rtl:pr-20 md:rtl:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left rtl:text-right font-bold text-accent">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className={cn("absolute md:left-8 right-8 md:right-auto top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent from-[0%] via-border to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]", { 'md:right-8 md:left-auto': isRtl })}
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-accent via-accent to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
