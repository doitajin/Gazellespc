# Preliminary SEO Review: gazellespc.com

**Prepared by:** Manus AI  
**Reviewed:** November 19, 2026  
**Scope:** Public-site spot checks and source-code review for the English/Arabic Oman site. This is a preliminary technical/content-gap review, not a traffic-based SEO competitor report.

## Implementation status

Changes below are in the local project only; nothing has been published. TypeScript validation, English/Arabic JSON parsing, and `npm run build` passed. The attempted local HTTP smoke test did not complete before timeout, and its temporary server has been stopped. The Arabic blog and its sitemap alternates were intentionally left untouched at the user’s direction.

## Findings and status

### 1. Service sitemap hreflang URLs were malformed — fixed locally

The service sitemap previously emitted alternate-language URLs with a literal `/l/` path segment instead of `/en/` or `/ar/`. The generator now interpolates the locale and uses each language’s service slug. The service sitemap also no longer assigns request-time `lastmod` values to pages without tracked modification dates.[1] [2]

### 2. Arabic blog locale mismatch — left unchanged at user’s direction

The reviewed Arabic-path blog URL rendered English article content. The user clarified that an Arabic blog version is not available and asked to leave it, so I made no changes to blog pages, post sitemap entries, or blog hreflang handling.[3] [4]

### 3. Synthetic sitemap `lastmod` values — fixed locally where no true modified date is tracked

The sitemap index, static-page sitemap, service sitemap, and industry sitemap no longer mark every request as a content update. Their `lastmod` elements are omitted where the project has no reliable per-page modified timestamp. Post and portfolio sitemap date handling was not changed.[1] [2] [5]

### 4. Oman-wide versus Muscat targeting — partially addressed locally

The home page promises service across Oman while several featured cards linked to Muscat-targeted pages. The homepage’s web-design and digital-marketing cards now link to existing Oman-wide pages in English and Arabic. Services that currently have only Muscat routes remain as-is. The separate Muscat and Oman web-design pages still cover overlapping broad needs, so ranking data is required to determine whether they actually cannibalize each other.[6] [7] [8] [11]

### 5. Unsupported `SearchAction` target — fixed locally

The homepage’s structured data advertised `/search?q=...`, but the inspected app route set had no search page. I removed that `SearchAction`; the `WebSite` schema remains.[9]

### 6. Quantified performance claims — left unchanged pending business evidence

The public SEO page includes figures such as “600+ projects,” “92%” project success, and “3.5x” return, plus a case-study result. I did not alter these claims because the project contains no substantiation or approved replacement figures. Verify them with the business owner before changing or publishing this copy.[10]

## Content-gap and competitor-analysis limits

The clearest verified coverage issue is localization integrity, which the user has asked to leave unchanged. A remaining content opportunity is a cleaner distinction between broad Oman service pages and genuinely local Muscat pages. No Ahrefs, Semrush, Google Search Console, GA4, or keyword-position exports were present in the project root. I therefore did not estimate competitor traffic, backlink strategy, branded/non-branded share, keyword difficulty, near-winner positions, or cluster momentum, and did not generate charts from invented data. A full competitor/content-gap analysis needs the target country/language settings and either exports or an agreed competitor set plus SERP sampling.

## References

[1]: https://www.gazellespc.com/service-sitemap.xml "Live service sitemap checked November 19, 2026"
[2]: ../src/app/service-sitemap.xml/route.ts "Service sitemap URL and hreflang generation"
[3]: https://www.gazellespc.com/ar/blog/php-security-vulnerability-oman "Arabic-path blog article checked November 19, 2026"
[4]: ../src/app/%5Blocale%5D/blog/%5Bslug%5D/page.tsx "Blog page metadata and locale handling"
[5]: ../src/app/sitemap.xml/route.ts "Sitemap index timestamp generation"
[6]: https://www.gazellespc.com/en "Live English homepage checked November 19, 2026"
[7]: https://www.gazellespc.com/en/services/web-design-company-muscat "Muscat web-design page checked November 19, 2026"
[8]: ../gazelle-spc-oman-seo-strategy.md "Project Oman SEO architecture and positioning"
[9]: ../src/app/%5Blocale%5D/page.tsx "Homepage WebSite structured data"
[10]: https://www.gazellespc.com/en/services/seo-company-oman "Live SEO service page checked November 19, 2026"
[11]: https://www.gazellespc.com/en/services/web-design-company-oman "Oman web-design page checked November 19, 2026"
