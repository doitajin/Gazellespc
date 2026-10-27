# Gazelle Project Memory

## Conventions
- Motion: section entrances go through `Reveal` / `lib/motion` (thesis easing); always respect `prefers-reduced-motion`. GSAP SplitText is club-only since 3.13+ — don't use.
- Registry components: `npx shadcn@latest add @react-bits/<Name>-TS-TW`. Files importing `motion/react` must be switched to `framer-motion` (project is on v11). ReactBits is reached through the `shadcn` MCP server (no standalone reactbits MCP).
- 21st.dev: ships real section-level blocks. `mcp__21st__search` is free; **code retrieval is capped at 2/day** and the same counter is shared by `mcp__21st__get_component` and the `npx shadcn add https://21st.dev/r/...?api_key=` URL, so a failed install also burns one. Auth is query-param only (`?api_key=`); an `x-api-key` header 403s. Key lives in `~/.workbuddy-ai/mcp.json` → `mcpServers["21st"].headers["x-api-key"]` (swapped between accounts — re-read, don't cache).
- Lenis smooth scroll sitewide, exposed as `window.__lenis`.
- Heavy WebGL backgrounds are a perf risk — prefer single-pass shaders (SoftAurora) over fluid sims (LiquidEther removed 2026-10-22).
- Image assets are LOW-RES (616–1040px). Check dimensions before adopting scale-based effects — upscaling a 616px source reads as a bug.
- `backdrop-filter` is the #1 jank source. Never on large cards, fixed bars, or ≥90%-opaque surfaces. Animate fixed bars with `transform`/`opacity` only.
- Any WebGL/rAF component must pause off-screen (`IntersectionObserver`) and when `document.hidden`.
- **No glow effects site-wide** (2026-10-25): homepage `SoftAurora`, hero `drop-shadow-lg`, and every `data-glow` spotlight on `GlowCard` were removed. `GlowCard` keeps `glowColor` for API compat but it does nothing — don't re-add without an explicit request.
- Accent is a bright blue: `text-accent` is ~2.7:1 on light. Use `text-accent-ink` for small text/labels/links; `--accent` is for fills, rules and dark-mode text.
- The About page has no closing CTA band — `CtaFormSection` is mounted in the root layout, so every page already ends with the quote form.

## WebGL
- **Exactly one live context sitewide: the homepage hero fluid sim** (`canvas/fluid-particles-canvas.tsx`). Everything else is CSS/type. `RippleImage`, `WarpText`, `quality-experience-section` deleted 2026-10-27. The instanced **hairline field** (`src/lib/gl/`, `src/components/gl/`) was built 2026-10-27 and **deleted 2026-10-28 at the user's request** — see the lesson below. `ogl` uninstalled. Do not reintroduce per-card canvases — `capability-groups.tsx` already learned that lesson once.
- **Decorative GL behind a translucent-content section is a trap.** The statement band at 56 lines over a 276px band = ~5px pitch, which stops reading as a rule pattern and becomes CRT scanline noise, hard-cut at the section edges. In the process section the vertical lines showed straight through the translucent `GlowCard`s and across the `next/image` photos, so the layout read as broken. Rule: no line/stripe fields, and never layer GL behind content that isn't fully opaque. The user's verdict was blunt — "it collapse the design".
- **Prefer real text over canvas-rasterised text.** Promoting the statement band's `sr-only` `<h2>` to visible type removed 790 lines of `WarpText` plus its RTL glyph-rasteriser patches; Arabic now shapes natively. That win stands independently of any effect.
- **A stage hook must create its own canvas** — never render one in JSX. `forceContextLoss()` on cleanup permanently kills a canvas, so a React-rendered canvas breaks on the next mount (StrictMode/HMR/locale switch).
- **A uniform shared by vertex and fragment shaders must use the same precision**, or `VALIDATE_STATUS` fails with "Precisions of uniform 'X' differ" and nothing renders. Keep both `highp`.
- **Compute sub-pixel line coverage per-fragment from `gl_FragCoord`**, not an interpolated varying. A 1px quad with an interpolated AA plateau integrates to ~0 and disappears; draw a quad ~4× the line width instead.
- Beware two fades cancelling: a horizontal edge fade plus a text mask can leave the only visible region at zero alpha.
- **Next dev HMR does not reliably propagate into `next/dynamic` chunks** — always hard-reload (`ignoreCache: true`) before judging a visual change, or you will "fix" the same non-bug repeatedly.
- `next/image` `quality` must be in `images.qualities` (default `[75]`); anything else is silently served as 75 in dev and fails a production build.
- `npm uninstall <pkg>` fails repo-wide on a pre-existing peer conflict (`three-fluid-fx` wants `three >=0.183`, installed 0.165). Use `--legacy-peer-deps`; plain `--force` risks bumping `three`.

## i18n
- Both bundles at **exact leaf-key parity (2789 each)**. Three guards in `scripts/`: `i18n-parity.mjs` (key diff + identical/empty values), `i18n-validate.mjs` (AST-walks every `t('key')` call site, 1986 static lookups after the 2026-10-27 deletions), `i18n-scan.mjs` (AST-scans for hardcoded copy — noisy, needs manual triage). Run all three before shipping copy changes.
- `A11y` namespace holds accessibility-only copy: `breadcrumb`, `toggleTheme`, `close`, `sections`, `quoteProgress`, `caseStudies`, `caseStudyThumbnails`, `back`, `menu`, `previousTestimonial`, `nextTestimonial`, `trustedBy`, `viewCaseStudy`.
- `Meta` namespace = root-layout fallback metadata (title/description/og*/keywords, keywords read via `t.raw()`). Every route overrides with its own `seo` namespace.
- `WhatsApp.floatMessage` / `quoteMessage` = pre-filled chat text; `Header.chatOnWhatsApp` is the shared label; `Header.switchToArabic`/`switchToEnglish` label the language toggle.
- Homepage curation copy: `HomePage.ctaBanner*`, `gccCards.mock.*`, `servicesStack.<slug>.{tag,deliverable1..3}`, `blog{Badge,Tag}`, `industriesCustomEyebrow`, `processDeliverables`, `Testimonials.*`, `caseStudyEyebrow`, `caseStudyCategoryLabel`.
- Industry sector tags live in `Industries.tags.<slug>`; `src/lib/industry-categories.ts` now holds only the `category` bucket.
- `ServiceTemplate.duration.{ongoing,weeks,months}` localise the English-only timeline strings in `serviceMetrics.json` via `localizeDuration(value, locale, labels.duration)`. They arrive as `ContentLabels.duration` (a plain object), **not** a translator — `Services.<slug>` has no `duration` block, so passing it the per-slug translator throws `MISSING_MESSAGE` on every AR service page. Same for `serviceFacts(slug, locale, duration)`.
- **Never** reintroduce `isRtl ? "عربي" : "English"` pairs — remaining `isRtl` uses are structural only (direction, slug, initial tab).

## Service & industry pages
- All 17 service pages render through `src/components/service/service-detail.tsx`, fed by `src/lib/service-content.ts` (normalizer runs server-side in `page.tsx`). All 14 industry pages use `src/components/industry/industry-detail.tsx` + `src/lib/industry-content.ts`.
- `TEMPLATE_SLUGS = new Set(services.map(s => s.slug))` — covers **every** slug, so the bespoke `*-detail.tsx` fallback branch is mathematically unreachable (kept as an escape hatch). 28 such files remain, still full of hardcoded English; they also carry stale metric labels. Deleting the branch + files is the correct cleanup if ever wanted.
- **There is no `/services` index route** — `/services` 404s. Link to `/contact` or a specific slug.
- Arabic slugs are Arabic text (`arabicSlug` in `src/lib/services.ts`, e.g. `وكالة-تسويق-رقمي-مسقط`). Requesting `/ar/services/<english-slug>` does **not** match → `notFound()`, which answers **HTTP 200** with the not-found page. So curl-testing AR pages with English slugs silently "passes" while proving nothing — always resolve `arabicSlug` first (same for industries).
- `Services.<slug>.metrics.label1..4` are stale/wrong ("Projects Delivered / Happy Clients / …") and don't describe the values. Labels come from `ServiceTemplate.metricLabels`. `roiImprovement` is missing on 7 of 17 services — always guard.
- Industry bundle shapes differ per slug: `hero`/`coreFeatures`/`techSolutions` optional; the middle section has a unique key per slug (`solutions`, `esg`, `booking`, `openHouse`, …). Unknown top-level objects become either a single narrative (has `description`) or a numbered group (`e1..`, `u1..`). Oil & gas is the only page with 4 extra groups.
- `/industries` index exists (`industries/page.tsx` + `industries-page-client.tsx`) and is the breadcrumb parent for every sector page.
- Industry imagery is 616×462 (4:3), mapped by slug in `industry-content.ts`, template caps width ~520px. `retail-and-fb` has no asset (text-only).
- Tailwind has no scrollbar utility; `.scrollbar-none` is in `globals.css` (`@layer utilities`). Horizontal navs also carry `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden`.
- Editing `globals.css` or `tailwind.config.ts` does NOT hot-reload reliably — restart `npm run dev` and verify via `getComputedStyle`.

## Contact page
- Composed from `src/components/contact/` (`contact-form`, `contact-aside`, `office-switcher`, `contact-faq`). Hero CTAs are WhatsApp + `tel:`, deliberately not `HeroCTAButtons` — the quote modal would compete with the form below.
- Short form posts to `submitContactForm` in `src/app/actions.ts`, separate from `submitQuoteForm`. Its param type must be `z.input<typeof schema>`, not `z.infer` (`.optional().default("")` makes `phone` required in the output type).
- The office switcher mounts only the active tab's Maps iframe (one embed, not two). Keep it that way.
- `page.tsx` emits `ContactPage` + `FAQPage` JSON-LD from the same message keys the page renders; do **not** add a `BreadcrumbList` — `Breadcrumbs` already injects one.

## FAQs
- One design sitewide: `src/components/sections/faq-block.tsx` (`<FaqBlock>`), used by homepage, service pages, industry pages, industries index and contact. Never hand-roll an `<Accordion>` for FAQs — extend `FaqBlock`.
- It is presentation-only (strings are props) and renders its own `<section id aria-labelledby>`; the call site owns outer padding/background. `footer` is an optional slot.
- `src/components/sections/section-heading.tsx` is the shared eyebrow→h2→lede heading; `service/service-section.tsx` keeps a near-duplicate because it also has an `actions` slot.

## Tooling gotchas
- `next lint` does not work: Next 16 removed it, and eslint 9 wants `eslint.config.js` while the repo only has `.eslintrc.json`. Gate with `npx tsc --noEmit` + a dev-server render.
- Chrome headless clamps `--window-size` to ~500px wide on Windows; captures below that are cropped from a 500px layout (looks like overflow, isn't). Verify mobile at ≥500px. Pages with `next/dynamic` sections never hydrate inside `--virtual-time-budget` and `whileInView` Reveals stay at `opacity:0` — temporarily hardcode `prefersReducedMotion = true` in `reveal.tsx`, capture, then `git checkout --`.
- This repo has **mixed** line endings. `bottom-action-bar.tsx`, `breadcrumbs.tsx`, `footer.tsx`, `request-quote-wizard.tsx`, `whatsapp-float.tsx` are CRLF *in git*; everything else is LF. The Edit/Write tools emit CRLF, so check `git show HEAD:<file>` and match per file, or the diff shows the whole file as rewritten.
