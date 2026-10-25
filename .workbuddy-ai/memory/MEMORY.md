# Gazelle Project Memory

## Conventions
- Motion: section entrances go through `Reveal` / `lib/motion` (thesis easing); always respect `prefers-reduced-motion`.
- GSAP SplitText is club-only since GSAP 3.13+ — do not use; free ScrollTrigger is fine.
- Registry components (ReactBits/21st.dev) install via `npx shadcn@latest add @react-bits/<Name>-TS-TW`. Components importing from `motion/react` must be switched to `framer-motion` (project uses framer-motion v11).
- i18n: any new UI string needs keys in both `src/messages/en.json` and `ar.json`.
- Lenis smooth scroll is active sitewide; instance exposed as `window.__lenis` for programmatic scrolling.
- Heavy WebGL backgrounds are a perf risk — prefer single-pass shaders (SoftAurora) over fluid sims (LiquidEther was removed 2026-10-22).
