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
