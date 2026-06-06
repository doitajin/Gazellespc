
"use client";

import React, { useState, ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Link } from "@/navigation";

import NextImage from "next/image";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: {
      title: string;
      src: string;
      description: string;
      href: ComponentProps<typeof Link>['href'];
    };
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <Link
      href={card.href}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-96 w-full transition-all duration-300 ease-out block",
        hovered !== null && hovered !== index && "md:blur-sm md:scale-[0.98]"
      )}
    >
      <NextImage
        src={card.src}
        alt={card.title}
        fill
        priority={index === 0}
        className="object-cover absolute inset-0 h-full w-full"
      />

      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent flex flex-col justify-end p-6 transition-opacity duration-300",
          "opacity-100 md:opacity-0 md:hover:opacity-100"
        )}
      >
        <div>
          <div className="text-2xl font-bold font-headline text-white">
            {card.title}
          </div>
          <p className="text-white/80 mt-2 text-sm">{card.description}</p>
        </div>
      </div>
    </Link>
  )
);

Card.displayName = "Card";

type Card = {
  title: string;
  src: string;
  description: string;
  href: ComponentProps<typeof Link>['href'];
};

export function FocusCards({ cards }: { cards: Card[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
