"use client";

import Script from "next/script";

/**
 * Google Tag Manager container loader.
 *
 * Rendered only from `CookieConsent`, i.e. after the visitor grants analytics
 * consent — same gate as `Analytics`. Nothing is injected before that.
 *
 * Deliberately uses the official GTM snippet and NOT the `function gtag(){...}`
 * stub: `window.gtag` is owned by `gtag.js` in `analytics.tsx` and every event
 * in `src/lib/analytics-events.ts` calls it. Defining the stub here would
 * overwrite that function and silently turn those events into raw dataLayer
 * pushes that GA4 never receives.
 */
export default function GoogleTagManager() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;

  if (!gtmId) {
    if (process.env.NODE_ENV === "development") {
      console.log("NEXT_PUBLIC_GTM_ID is not set. Google Tag Manager not loaded.");
    }
    return null;
  }

  return (
    <>
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');
          `,
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
}
