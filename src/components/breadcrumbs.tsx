
"use client";

import { usePathname as useNextIntlPathname, Link } from "@/navigation";
import { LuChevronRight } from 'react-icons/lu';
import { Fragment } from "react";
import { cn } from "@/lib/utils";
import { useNavigationContext } from "@/hooks/use-navigation-context";
import { useTranslations } from 'next-intl';

type BreadcrumbsProps = {
  pageTitle?: string;
};

const Breadcrumbs = ({ pageTitle }: BreadcrumbsProps) => {
  const { pathname } = useNavigationContext();
  const t = useTranslations('Header');
  const tA11y = useTranslations('A11y');

  if (!pathname) return null;

  // Split the pathname by '/' and filter out empty segments
  const pathSegments = pathname.split('/').filter(segment => segment);

  // Don't show breadcrumbs on the homepage
  if (pathSegments.length === 0) {
    return null;
  }

  // A function to capitalize a string, used for generating breadcrumb labels
  const capitalize = (str: string) => {
    if (!str) return '';
    return str.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  };

  // Generate the breadcrumb items for schema.org structured data
  const breadcrumbItems = [
    { '@type': 'ListItem', position: 1, name: t('home'), item: 'https://www.gazellespc.com' },
    ...pathSegments.map((segment, index) => {
      const path = `/${pathSegments.slice(0, index + 1).join('/')}`;
      const isLast = index === pathSegments.length - 1;
      const name = isLast && pageTitle ? pageTitle : capitalize(segment);

      return {
        '@type': 'ListItem',
        position: index + 2,
        name: name,
        item: `https://www.gazellespc.com${path}`,
      };
    }),
  ];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };


  return (
    <nav aria-label={tA11y('breadcrumb')}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="w-full">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground px-3.5 py-2 bg-card/90 rounded-lg border border-border/60 shadow-xs max-w-max">
          <li>
            <Link
              href="/"
              className="hover:text-foreground transition-colors"
            >
              {t('home')}
            </Link>
          </li>
          {pathSegments.map((segment, index) => {
            const path = `/${pathSegments.slice(0, index + 1).join("/")}`;
            const isLast = index === pathSegments.length - 1;
            const name = isLast && pageTitle ? pageTitle : capitalize(segment);

            return (
              <Fragment key={path}>
                <li>
                  <LuChevronRight className="h-4 w-4 rtl:rotate-180" />
                </li>
                <li>
                  <Link
                    href={path}
                    className={cn(
                      "hover:text-foreground transition-colors",
                      isLast && "text-foreground font-semibold pointer-events-none"
                    )}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {name}
                  </Link>
                </li>
              </Fragment>
            );
          })}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
