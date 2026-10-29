"use client";

import { Link } from "@/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type BlogPaginationProps = {
    currentPage: number;
    totalPages: number;
    activeCategory?: string;
};

/**
 * Builds a `/blog` URL. Page 1 and "no category" are dropped so the canonical
 * listing keeps the bare `/blog` URL instead of `/blog?page=1`.
 */
function buildHref(page: number, category?: string): string {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
}

/**
 * First, last, and a ±2 window around the current page, with gaps for the
 * ranges that were skipped.
 */
function getPageItems(current: number, total: number): (number | "gap")[] {
    if (total <= 7) {
        return Array.from({ length: total }, (_, i) => i + 1);
    }

    const items: (number | "gap")[] = [1];
    const start = Math.max(2, current - 2);
    const end = Math.min(total - 1, current + 2);

    if (start > 2) items.push("gap");
    for (let p = start; p <= end; p++) items.push(p);
    if (end < total - 1) items.push("gap");

    items.push(total);
    return items;
}

export default function BlogPagination({ currentPage, totalPages, activeCategory }: BlogPaginationProps) {
    const t = useTranslations("BlogPage.pagination");

    if (totalPages <= 1) {
        return null;
    }

    const hasPrevious = currentPage > 1;
    const hasNext = currentPage < totalPages;

    return (
        <nav aria-label={t("label")} className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {hasPrevious ? (
                <Button variant="outline" size="sm" asChild>
                    <Link href={buildHref(currentPage - 1, activeCategory)} rel="prev" aria-label={t("previous")}>
                        <LuChevronLeft className="h-4 w-4 me-1 rtl:rotate-180" aria-hidden="true" />
                        {t("previous")}
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" size="sm" disabled aria-label={t("previous")}>
                    <LuChevronLeft className="h-4 w-4 me-1 rtl:rotate-180" aria-hidden="true" />
                    {t("previous")}
                </Button>
            )}

            <ul className="flex flex-wrap items-center gap-1">
                {getPageItems(currentPage, totalPages).map((item, index) =>
                    item === "gap" ? (
                        <li key={`gap-${index}`} aria-hidden="true" className="px-2 text-muted-foreground">
                            &hellip;
                        </li>
                    ) : (
                        <li key={item}>
                            <Button
                                variant={item === currentPage ? "default" : "ghost"}
                                size="icon"
                                className={cn("h-9 w-9", item === currentPage && "pointer-events-none")}
                                asChild
                            >
                                <Link
                                    href={buildHref(item, activeCategory)}
                                    aria-label={t("goToPage", { page: item })}
                                    aria-current={item === currentPage ? "page" : undefined}
                                >
                                    {item}
                                </Link>
                            </Button>
                        </li>
                    )
                )}
            </ul>

            {hasNext ? (
                <Button variant="outline" size="sm" asChild>
                    <Link href={buildHref(currentPage + 1, activeCategory)} rel="next" aria-label={t("next")}>
                        {t("next")}
                        <LuChevronRight className="h-4 w-4 ms-1 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                </Button>
            ) : (
                <Button variant="outline" size="sm" disabled aria-label={t("next")}>
                    {t("next")}
                    <LuChevronRight className="h-4 w-4 ms-1 rtl:rotate-180" aria-hidden="true" />
                </Button>
            )}
        </nav>
    );
}
