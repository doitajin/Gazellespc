'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export type SubNavItem = { id: string; label: string };

type ServiceSubNavProps = {
  items: SubNavItem[];
};

/**
 * Sticky in-page navigation for service pages. These documents run 6–15k px
 * with no wayfinding at all, so the nav appears as soon as the hero leaves the
 * viewport and carries a scroll-progress hairline.
 *
 * PERF: the progress bar is written straight to a transform inside the scroll
 * handler — putting it in state would re-render the pill row on every frame,
 * which is exactly the kind of jank this page is being rebuilt to remove.
 */
export default function ServiceSubNav({ items }: ServiceSubNavProps) {
  const t = useTranslations('A11y');
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);

  const idsKey = items.map((item) => item.id).join('|');

  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((entry) => entry.isIntersecting);
        if (intersecting.length > 0) {
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: '-140px 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((element) => observer.observe(element));

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const nextVisible = scrollTop > window.innerHeight * 0.5;

      // Bail out of the re-render unless the bar actually crosses its threshold.
      if (nextVisible !== visibleRef.current) {
        visibleRef.current = nextVisible;
        setVisible(nextVisible);
      }

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [idsKey]);

  // Keep the active pill in view when the list overflows on narrow screens.
  // Rect math + scrollBy instead of offsetLeft: in RTL the browser reports a
  // negative scrollLeft, so an absolute `scrollTo` lands on the wrong end.
  useEffect(() => {
    const container = listRef.current;
    if (!container) return;
    const active = container.querySelector<HTMLElement>('[data-active="true"]');
    if (!active) return;
    if (container.scrollWidth <= container.clientWidth) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const delta =
      activeRect.left +
      activeRect.width / 2 -
      (containerRect.left + containerRect.width / 2);

    if (Math.abs(delta) < 8) return;
    container.scrollBy({ left: delta, behavior: 'smooth' });
  }, [activeId]);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    // Route through Lenis so the anchor stays in sync with the smooth-scroll
    // engine; fall back to native smooth scroll.
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (target: Element, options?: { offset?: number }) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(element, { offset: -140 });
    } else {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label={t('sections')}
      data-visible={visible}
      className={cn(
        'fixed inset-x-0 top-20 z-40 border-b bg-background/90 backdrop-blur-sm will-change-[transform,opacity]',
        'transition-[transform,opacity] duration-[300ms] ease-[cubic-bezier(0.16,1,0.3,1)]',
        visible
          ? 'translate-y-0 opacity-100 [[data-header-hidden=true]_&]:-translate-y-20'
          : '-translate-y-24 opacity-0 pointer-events-none'
      )}
    >
      <div
        ref={listRef}
        className="container mx-auto overflow-x-auto px-4 scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-center gap-1 py-2 text-sm whitespace-nowrap">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                data-active={isActive}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => handleClick(item.id)}
                className={cn(
                  'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
                  isActive
                    ? 'bg-accent/10 text-accent-ink'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-border/50">
        <div
          ref={barRef}
          className="h-full origin-left bg-accent rtl:origin-right"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </nav>
  );
}
