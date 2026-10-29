# Gazelle Project Memory

Next.js 16 App Router, next-intl (en/ar), Tailwind, framer-motion v11, Lenis. Marketing site for a Muscat digital agency.

## Analytics & consent
- **GTM + GA4, both consent-gated.** `src/components/google-tag-manager.tsx` loads container `GTM-W9QQBNDD` (env `NEXT_PUBLIC_GTM_ID`, added 2026-10-29) via the official `gtm.js` snippet + a `<noscript>` iframe; `src/components/analytics.tsx` loads GA4 `gtag.js` for `NEXT_PUBLIC_GA_ID` (= `G-0DVNPC3ZC0`). Both are `afterInteractive` `next/script` tags.
- **Never add the `function gtag(){dataLayer.push(arguments)}` stub to the GTM snippet.** `window.gtag` belongs to `gtag.js`; the stub would overwrite it and turn every `analytics-events.ts` call into a raw dataLayer push GA4 never receives.
- Mounted **only through `CookieConsent`** (`src/components/cookie-consent.tsx`, in `[locale]/layout.tsx`): both render only when `localStorage.cookie_consent === 'granted'`. Denied/unset ⇒ zero tags. Consent banner appears after 5s or 100px scroll. Because of that gate neither component is ever SSR'd — no `<noscript>` hydration mismatch.
- **Double-count risk:** if the GTM container also has a GA4 Configuration tag for `G-0DVNPC3ZC0`, pageviews count twice. Either delete that tag in GTM or drop the direct `gtag.js` (but then `analytics-events.ts` needs a dataLayer rewrite).
- Events go through `src/lib/analytics-events.ts` (`pageview`, `event`), both no-op unless `window.gtag` exists and the ID is set. Call sites: header, footer, bottom-action-bar, whatsapp-float, request-quote-wizard, contact form/aside/office-switcher.
- Known pre-existing bugs in `analytics.tsx`: the inline `gtag('config')` plus the `pageview()` effect both fire on first load (double initial pageview), and `pageview` builds `pathname + searchParams.toString()` with no `?` separator.
- Verified 2026-10-29 with headless Chromium: `gtm.js?id=GTM-W9QQBNDD` and `gtag/js?id=G-0DVNPC3ZC0` both request, `typeof window.gtag === 'function'`, dataLayer = `["gtm.js","js","config","config","config"]`.

## Blog
- `/blog` is paginated (2026-10-29): `?page=N`, 12 per page, `getPostsPage()` in `lib/wordpress.ts` reads `X-WP-Total`/`X-WP-TotalPages`. UI is `src/components/blog-pagination.tsx` (first/last + ±2 window + gaps), rendered inside `<main>` in `blog-client-page.tsx`. Page 1 and "no category" are dropped from the URL so the canonical stays bare.
- Paginated pages self-canonicalise (`/en/blog?page=2`) and carry the page param in hreflang; titles get `- Page N` via `BlogPage.pagination.pageTitle`.
- Out-of-range `?page=` → `notFound()`. WordPress answers **400 `rest_post_invalid_page_number`**, which `fetchWpPaginated` reports as `outOfRange` rather than an error.
- **`notFound()` answers HTTP 200 app-wide** (soft 404). Unmatched routes 404 correctly, but a `notFound()` thrown from a page renders the not-found page with status 200 and `x-nextjs-prerender: 1` — confirmed on `/en/blog/<bogus>` and `/en/blog?page=99`. Pre-existing, unrelated to pagination, needs a separate fix.
- `getPosts()` with no limit returns only WordPress' default **10**. The site has 108 published posts, so anything that needs "all posts" must page through — `getAllPostSlugs()` does this (used by `post-sitemap.xml`, which listed 20 of 216 URLs before).
- Category listings canonicalise to `/blog` (category param dropped), so they are treated as duplicates of the main listing and won't rank on their own. Deliberate-or-not, unconfirmed with the user.

## Conventions
- **No scroll-driven word/char animation on headings** (2026-10-29, user request): `ScrollFloat.tsx` was deleted and both call sites — the homepage process heading ("How Your Project Takes Shape") and the About page pull-quote — are now plain `<h2><span>`. Don't reintroduce word-splitting heading animation. Still animated by explicit choice: `BlurText` in the hero headings and `WarpText` in the statement band ("Results, engineered.").
- Motion: section entrances via `Reveal` / `lib/motion` (thesis easing); always respect `prefers-reduced-motion`. GSAP SplitText is club-only since 3.13+ — don't use.
- Registry components: `npx shadcn@latest add @react-bits/<Name>-TS-TW`; switch `motion/react` imports to `framer-motion` (v11). ReactBits is reached via the `shadcn` MCP server.
- 21st.dev: `mcp__21st__search` is free; code retrieval capped at **2/day**, shared counter with `npx shadcn add https://21st.dev/r/...?api_key=`, so a failed install burns one. Auth is query-param only (`?api_key=`); `x-api-key` header 403s. Key in `~/.workbuddy-ai/mcp.json` → `mcpServers["21st"]` (re-read, don't cache).
- Lenis sitewide, exposed as `window.__lenis`.
- Image assets are LOW-RES (616–1040px). Check dimensions before scale-based effects.
- `backdrop-filter` is the #1 jank source — never on large cards, fixed bars, or ≥90%-opaque surfaces; animate fixed bars with `transform`/`opacity` only.
- Any WebGL/rAF component must pause off-screen (`IntersectionObserver`) and on `document.hidden`.
- **No glow effects site-wide** (2026-10-25). `GlowCard` keeps `glowColor` for API compat but it does nothing — don't re-add without an explicit request.
- Accent is a bright blue: `text-accent` is ~2.7:1 on light. Use `text-accent-ink` for small text/labels/links; `--accent` for fills, rules, dark-mode text.
- The About page has no closing CTA band — `CtaFormSection` is in the root layout, so every page already ends with the quote form.
- `next/image` `quality` must be listed in `images.qualities` (default `[75]`), else silently 75 in dev and a build failure in prod.
- `npm uninstall <pkg>` fails repo-wide on a pre-existing peer conflict (`three-fluid-fx` wants `three >=0.183`, installed 0.165). Use `--legacy-peer-deps`; `--force` risks bumping `three`.

## WebGL
- **Live contexts: hero fluid sim** (`canvas/fluid-particles-canvas.tsx`) + **`WarpText`** in the statement band. `RippleImage` and `quality-experience-section` deleted 2026-10-27. The instanced hairline field (`src/lib/gl/`) was built 2026-10-27 and deleted 2026-10-28 by the user. No per-card canvases — `capability-groups.tsx` already learned that.
- **`WarpText` is the only `ogl` consumer and was restored 2026-10-28 on explicit request.** `ogl` was uninstalled 2026-10-27 — restore with `npm i ogl@^1.0.11 --legacy-peer-deps` or the import breaks. It was deleted upstream (`ad08aa3`), not by me.
- **Decorative GL behind translucent content is a trap.** Line/stripe fields at ~5px pitch read as CRT scanlines, hard-cut at section edges, and show through translucent `GlowCard`s and photos. User verdict: "it collapse the design". Rule: no line/stripe fields, never layer GL behind non-opaque content.
- The statement band's visible heading **is** WarpText's canvas; the real `<h2>` is `sr-only`. The visible-type variant (plain `<h2>`, no canvas) shipped 2026-10-27 and was **reverted by the user** — don't re-propose it.
- A stage hook must **create its own canvas**, never render one in JSX: `forceContextLoss()` on cleanup permanently kills a canvas, breaking the next mount (StrictMode/HMR/locale switch).
- A uniform shared by vertex + fragment shaders needs the **same precision** or `VALIDATE_STATUS` fails ("Precisions of uniform 'X' differ") and nothing renders. Keep both `highp`.
- Compute sub-pixel line coverage per-fragment from `gl_FragCoord`, not an interpolated varying — a 1px quad with an AA plateau integrates to ~0. Draw a quad ~4× the line width.
- Beware two fades cancelling: horizontal edge fade + text mask can leave the visible region at zero alpha.
- **Next dev HMR does not reliably propagate into `next/dynamic` chunks** — hard-reload (`ignoreCache: true`) before judging a visual change.

## i18n
- Bundles at **exact leaf-key parity (2789 each)**. Three guards in `scripts/`: `i18n-parity.mjs` (key diff + identical/empty values), `i18n-validate.mjs` (AST-walks `t('key')` call sites, 1986 static lookups), `i18n-scan.mjs` (hardcoded copy, noisy). Run all three before shipping copy changes.
- `A11y` = accessibility-only copy (breadcrumb, toggleTheme, close, sections, quoteProgress, caseStudies, caseStudyThumbnails, back, menu, prev/nextTestimonial, trustedBy, viewCaseStudy).
- `Meta` = root-layout fallback metadata; every route overrides with its own `seo` namespace.
- Homepage curation copy: `HomePage.ctaBanner*`, `gccCards.mock.*`, `servicesStack.<slug>.{tag,deliverable1..3}`, `blog{Badge,Tag}`, `industriesCustomEyebrow`, `processDeliverables`, `Testimonials.*`, `caseStudyEyebrow`, `caseStudyCategoryLabel`. Industry sector tags: `Industries.tags.<slug>`.
- `ServiceTemplate.duration.{ongoing,weeks,months}` localise English-only timeline strings from `serviceMetrics.json` via `localizeDuration(value, locale, labels.duration)`. Pass `ContentLabels.duration` (a plain object), **not** a translator — `Services.<slug>` has no `duration` block, so a translator throws `MISSING_MESSAGE` on every AR service page. Same for `serviceFacts(slug, locale, duration)`.
- **Never** reintroduce `isRtl ? "عربي" : "English"` pairs — remaining `isRtl` uses are structural only.

## Service & industry pages
- 17 service pages → `service/service-detail.tsx` + `lib/service-content.ts` (normalizer runs server-side). 14 industry pages → `industry/industry-detail.tsx` + `lib/industry-content.ts`.
- `TEMPLATE_SLUGS` covers **every** slug, so the bespoke `*-detail.tsx` fallback branch is unreachable (28 stale files with hardcoded English remain — deleting branch + files is the correct cleanup).
- **There is no `/services` index route** — it 404s. Link to `/contact` or a specific slug. `/industries` index does exist and is the breadcrumb parent.
- Arabic slugs are Arabic text (`arabicSlug` in `lib/services.ts`). `/ar/services/<english-slug>` → `notFound()`, which answers **HTTP 200**, so curl-testing AR pages with English slugs silently "passes". Resolve `arabicSlug` first.
- `Services.<slug>.metrics.label1..4` are stale/wrong — labels come from `ServiceTemplate.metricLabels`. `roiImprovement` missing on 7 of 17 services — always guard.
- Industry bundle shapes differ per slug: `hero`/`coreFeatures`/`techSolutions` optional; middle section has a unique key (`solutions`, `esg`, `booking`, `openHouse`…). Unknown top-level objects become a narrative (has `description`) or a numbered group (`e1..`, `u1..`). Oil & gas has 4 extra groups.
- Industry imagery is 616×462, mapped by slug in `industry-content.ts`, template caps ~520px. `retail-and-fb` is text-only.
- Tailwind has no scrollbar utility; `.scrollbar-none` lives in `globals.css`. Horizontal navs also carry `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden`.
- Editing `globals.css` or `tailwind.config.ts` does NOT hot-reload reliably — restart `npm run dev`, verify via `getComputedStyle`.

## Contact page
- `src/components/contact/` (`contact-form`, `contact-aside`, `office-switcher`, `contact-faq`). Hero CTAs are WhatsApp + `tel:`, deliberately not `HeroCTAButtons` (the quote modal would compete with the form).
- Short form → `submitContactForm` in `src/app/actions.ts`, separate from `submitQuoteForm`. Param type must be `z.input<typeof schema>`, not `z.infer` (`.optional().default("")` makes `phone` required in the output type).
- Office switcher mounts only the active tab's Maps iframe (one embed). Keep it.
- `page.tsx` emits `ContactPage` + `FAQPage` JSON-LD from the same keys it renders; do **not** add `BreadcrumbList` — `Breadcrumbs` already injects one.

## FAQs
- One design sitewide: `sections/faq-block.tsx` (`<FaqBlock>`) — homepage, service, industry, industries index, contact. Never hand-roll an `<Accordion>`.
- Presentation-only (strings are props), renders its own `<section id aria-labelledby>`; the call site owns outer padding/background. `footer` is an optional slot.
- `sections/section-heading.tsx` is the shared eyebrow→h2→lede heading; `service/service-section.tsx` keeps a near-duplicate because it also has an `actions` slot.

## Tooling gotchas
- `next lint` does not work: Next 16 removed it and eslint 9 wants `eslint.config.js` while the repo has `.eslintrc.json`. Gate with `npx tsc --noEmit` + a dev-server render.
- Chrome headless clamps `--window-size` to ~500px on Windows — verify mobile at ≥500px. Pages with `next/dynamic` never hydrate inside `--virtual-time-budget` and `whileInView` Reveals stay at `opacity:0`; temporarily hardcode `prefersReducedMotion = true` in `reveal.tsx`, capture, then `git checkout --`.
- **Mixed line endings — verify per file, never assume.** The Edit/Write tools emit CRLF, so any edit to an LF file rewrites the whole file unless you normalise afterwards. The reverse also bites. Measure with node (`(s.match(/\r\n/g)||[]).length` over `git show HEAD:<path>`) — **`grep -c $'\r'` in this Git Bash does not expand `$'\r'` and reports every line as a match**, which produced a completely wrong CRLF list once. Known CRLF-in-git: `bottom-action-bar.tsx`, `breadcrumbs.tsx`, `footer.tsx`, `request-quote-wizard.tsx`, `whatsapp-float.tsx`, `blog/blog-client-page.tsx`. Everything else checked so far is LF.
- Tailwind is **v4** (4.1.18), despite the `tailwind.config.ts` file. `rotate-*` sets the CSS `rotate` property, not `transform`, so `getComputedStyle(el).transform` reads `none` on a rotated icon — check `.rotate`. The `rtl:` variant does work.
