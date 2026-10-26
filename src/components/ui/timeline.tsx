
"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const locale = useLocale();
  const isRtl = locale === 'ar';

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref, data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 20%", "end 60%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full"
      ref={containerRef}
    >
      <div ref={ref} className="relative max-w-7xl mx-auto pb-12">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-12 md:gap-6"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div
                className={cn(
                  "h-10 absolute w-10 rounded-full bg-background flex items-center justify-center",
                  isRtl ? "right-3 left-auto" : "left-3 right-auto"
                )}
              >
                <div className="h-4 w-4 rounded-full bg-secondary border border-border p-2" />
              </div>
              <h3
                className={cn(
                  "hidden md:block text-xl md:text-5xl font-bold text-muted-foreground",
                  isRtl ? "md:pr-20 md:pl-0" : "md:pl-20 md:pr-0"
                )}
              >
                {item.title}
              </h3>
            </div>

            <div
              className={cn(
                "relative w-full",
                isRtl ? "pr-20 pl-4 md:pr-4 md:pl-0" : "pl-20 pr-4 md:pl-4 md:pr-0"
              )}
            >
              <h3
                className={cn(
                  "md:hidden block text-2xl mb-4 font-bold text-accent",
                  isRtl ? "text-right" : "text-left"
                )}
              >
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
          className={cn(
            "absolute top-0 overflow-hidden w-[2px] bg-gradient-to-b from-transparent from-[0%] via-border to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]",
            isRtl ? "right-8 left-auto" : "left-8 right-auto"
          )}
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-accent via-accent to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
