
"use client";

import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { pageview } from '@/lib/analytics-events';

export default function Analytics() {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (!gaId) {
            if (process.env.NODE_ENV === 'development') {
                console.log("NEXT_PUBLIC_GA_ID is not set. Google Analytics script not loaded.");
            }
            return;
        }

        const url = pathname + searchParams.toString();
        pageview(url);

    }, [pathname, searchParams, gaId]);

    if (!gaId) {
        return null;
    }

    return (
        <>
            <Script
                strategy="afterInteractive"
                src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script
                id="google-analytics"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                __html: `
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${gaId}', {
                        page_path: window.location.pathname,
                    });
                `,
                }}
            />
        </>
    );
}
