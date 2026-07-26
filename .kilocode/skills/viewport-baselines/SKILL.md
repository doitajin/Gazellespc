---
name: viewport-baselines
description: Canonical responsive viewport baseline sizes for design, layout, and QA. Use whenever building, reviewing, or testing responsive React/Next.js frontends. Use these exact pixel values for Tailwind breakpoints and manual viewport testing.
license: MIT
---

# Viewport Baselines

## When to Use This Skill

Apply this skill when:
- Setting Tailwind breakpoints or custom CSS media queries.
- Designing layouts, grids, typography scales, or components.
- Reviewing or auditing responsive behavior across devices.
- Writing QA checklists or testing responsive sites.

These baselines are the **primary reference** for all responsive decisions in this project. Do not invent additional "standard" sizes without first checking them against these.

---

## Canonical Viewport Sizes

### Desktop
- **1920 × 1080** (Full HD — primary desktop baseline)
- **1536 × 864** (common laptop/desktop)
- **1440 × 900** (standard MacBook-size desktop)

### Tablet
- **768 × 1024** (portrait iPad baseline)

### Mobile
- **360 × 800**
- **390 × 844**
- **375 × 812**

---

## Tailwind Breakpoint Mapping

Align the project’s responsive tiers to these values so that every `sm:`, `md:`, `lg:`, `xl:`, and `2xl:` class maps to a real device class in the list above.

| Tailwind tier | Breakpoint | Covers / Rationale |
|---------------|-----------|--------------------|
| `sm`          | **390px** | Upper mobile baseline. Layouts switch from single-column to multi-column here. (360px and 375px phones must still render correctly below this.) |
| `md`          | **768px** | Tablet portrait. |
| `lg`          | **1024px** | Tablet landscape / small desktop. |
| `xl`          | **1440px** | Standard desktop. |
| `2xl`         | **1920px** | Full HD desktop. |

> **Note**: 1536×864 is not assigned its own breakpoint. Content and layout must degrade gracefully between `xl` (1440px) and `2xl` (1920px).

### Override Example (globals.css)

```css
@theme {
  --breakpoint-sm: 390px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1440px;
  --breakpoint-2xl: 1920px;
}
```

---

## Design & QA Rules

1. **Never assume “desktop = one size.”** Always verify at 1440px **and** 1920px. Content, containers, and typography must remain balanced at both.
2. **Mobile-first.** Base styles target the smallest mobile width (360px). Add `sm:` enhancements at 390px.
3. **Test every breakpoint.** Before signing off responsive work, check all listed viewports at minimum:
   - 360px · 390px · 375px (mobile)
   - 768px (tablet)
   - 1440px · 1920px · 1536px (desktop)
4. **Container widths.** Use sensible `max-w-*` constraints so wide desktops don’t stretch content beyond readable limits. `max-w-6xl` or `max-w-7xl` are generally safe for 1440–1920px.
5. **Touch targets.** On mobile/tablet viewports, interactive elements (buttons, links, inputs) must be at least ~44px tall and spaced enough to tap comfortably.
6. **Landscape vs portrait.** On tablet, test both 768×1024 (portrait) **and** 1024×768 (landscape). `md:` and `lg:` classes should handle both orientations cleanly.
7. **Fluid between breakpoints.** Between each pair of breakpoints, content must resize smoothly. Avoid hard layout jumps that only work at a single width.

---

## React / Next.js Notes

- Keep GSAP, scroll listeners, and resize observers **client-only** (`"use client"`).
- Recalculate layout-dependent animations on viewport resize (GSAP `ScrollTrigger.refresh()` or equivalent).
- Avoid fixed pixel widths for major layout containers when the design intent is fluid; prefer `max-width` + `width: 100%` so 1536px and 1920px share the same readable measure.

---

## Handoff / Review Checklist

- [ ] Tailwind breakpoints reflect the table above.
- [ ] Homepage, nav, hero, cards, and forms inspected at **all** canonical sizes.
- [ ] No horizontal scroll or clipped content at any size.
- [ ] Typography scale comfortable from 360px through 1920px.
- [ ] Touch targets ≥ 44px on mobile/tablet.
- [ ] 1536px desktop viewed explicitly (between `xl` and `2xl`).
