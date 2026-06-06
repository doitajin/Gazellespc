
"use client";

import { FocusCards } from "@/components/ui/focus-cards";
import type { ComponentProps } from "react";
import type { Link } from "@/navigation";

type Card = {
  title: string;
  src: string;
  description: string;
  href: ComponentProps<typeof Link>['href'];
};

export default function FocusCardsDemo({ cards }: { cards: Card[]}) {
  return <FocusCards cards={cards} />;
}
