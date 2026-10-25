# Gazelle Project Memory

## Conventions
- Motion: section entrances go through `Reveal` / `lib/motion` (thesis easing); always respect `prefers-reduced-motion`.
- GSAP SplitText is club-only since GSAP 3.13+ — do not use; free ScrollTrigger is fine.
- Registry components (ReactBits/21st.dev) install via `npx shadcn@latest add @react-bits/<Name>-TS-TW`. Components importing from `motion/react` must be switched to `framer-motion` (project uses framer-motion v11).
- i18n: any new UI string needs keys in both `src/messages/en.json` and `ar.json`.
- Lenis smooth scroll is active sitewide; instance exposed as `window.__lenis` for programmatic scrolling.
- Heavy WebGL backgrounds are a perf risk — prefer single-pass shaders (SoftAurora) over fluid sims (LiquidEther was removed 2026-10-22).
- Image assets are LOW-RES (most about/service images are ~616-1040px wide). Check dimensions before adopting any scale-based effect (ScrollExpand, full-bleed heroes, large parallax) — upscaling a 616px source to viewport width looks soft and reads as a bug, not a feature.
- The About page intentionally has no closing CTA band: `CtaFormSection` is mounted in the root layout, so every page already ends with the "Let's Discuss Your Project" quote form.
- Scroll perf: `backdrop-filter` is the #1 jank source here. Never put it on large cards, fixed bars, or elements already ≥90% opaque — the blur is invisible and costs a full backdrop re-sample per frame. Animate fixed bars with `transform`/`opacity` only (never `clip-path`, `background-color`, or `backdrop-filter`).
- Any WebGL/`requestAnimationFrame` component must pause when off-screen (`IntersectionObserver`) and when `document.hidden`. `SoftAurora` does this; `ripple-image` was fixed 2026-10-25.
- **No glow effects site-wide** (2026-10-25): the homepage `SoftAurora` WebGL aurora, the hero `drop-shadow-lg`, and every `data-glow` pointer-following spotlight border on `GlowCard` have all been removed. `GlowCard` (`src/components/ui/spotlight-card.tsx`) still accepts a `glowColor` prop for API compatibility but it has no visual effect — do not re-add glow without an explicit user request. The `mobile-glow-*` keyframes and `--glow-*` CSS vars are also gone.

## Service pages
- All 17 service pages render through one template: `src/components/service/service-detail.tsx`, fed by the normalizer in `src/lib/service-content.ts` (server-side, in `page.tsx`). `TEMPLATE_SLUGS` in `page.tsx` controls rollout; the 14 bespoke `*-detail.tsx` files stay wired as fallback but are no longer used.
- **There is no `/services` index route** — only `[slug]`. `/services` returns 404. Link to `/contact` or a specific slug instead.
- `Services.<slug>.metrics.label1..4` are stale/wrong copy ("Projects Delivered / Happy Clients / Client Retention / Team Members") and do NOT describe the values in `serviceMetrics.json`. Labels come from `ServiceTemplate.metricLabels` instead. `roiImprovement` is missing on 7 of 17 services — always guard.
- Accent is a bright blue: `text-accent` is only ~2.7:1 on light backgrounds. Use `text-accent-ink` (`--accent-ink`) for any small text, label, icon or link. `--accent` stays for fills, rules and dark-mode text.
- Tailwind has no scrollbar utility here; `.scrollbar-none` is defined in `globals.css` (`@layer utilities`). Horizontal navs also carry `[scrollbar-width:none] [&::-webkit-scrollbar]:hidden` as a belt-and-braces.
- Editing `globals.css` or `tailwind.config.ts` does NOT hot-reload reliably in this dev server — restart `npm run dev` and verify the token landed (`getComputedStyle`) before assuming a style change failed.

## Industry pages
- All 14 industry pages now render through one template: `src/components/industry/industry-detail.tsx`, fed by `src/lib/industry-content.ts` (normalizer runs server-side in `[slug]/page.tsx` via `getMessages()`). `TEMPLATE_SLUGS` controls rollout; the 14 bespoke `*-industry-detail.tsx` files stay wired as fallback.
- Bundle shapes differ per industry: `hero`, `coreFeatures`, `techSolutions` are optional; the "middle" section has a unique key per slug (`solutions`, `esg`, `booking`, `openHouse`, …). The normalizer treats any unknown top-level object as either a single narrative (has `description`) or a numbered group (`e1..`, `u1..`). Oil & gas is the only page with 4 extra groups.
- `/industries` index route now exists (`src/app/[locale]/industries/page.tsx` + `industries-page-client.tsx`) — it is the breadcrumb parent for every sector page and is linked from the header's Industries dropdown ("All Industries"). Sector categories live in `src/lib/industry-categories.ts` (shared with the homepage section).
- Industry imagery is 616×462 (4:3) and mapped by slug in `industry-content.ts`; the template caps width at ~520px. `retail-and-fb` has no asset and renders text-only.
