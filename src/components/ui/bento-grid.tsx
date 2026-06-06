
"use client";

import { cn } from "@/lib/utils";
import { GlowCard } from "@/components/ui/spotlight-card";
import * as React from "react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
}) => {
  return (
    <GlowCard
      glowColor="green"
      customSize={true}
      className={cn(
        "row-span-1 w-full h-full",
        className
      )}
    >
      <div className="flex flex-col justify-between h-full rounded-2xl bg-card/30 backdrop-blur-xl shadow-input dark:shadow-none p-4 space-y-4">
        <div className="flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden">
          {header}
        </div>
        <div className="group-hover/bento:translate-x-2 transition duration-200">
          <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
            {title}
          </div>
          <div className="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
            {description}
          </div>
        </div>
      </div>
    </GlowCard>
  );
};
