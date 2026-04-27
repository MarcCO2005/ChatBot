# Scroll Animations Design

**Date:** 2026-04-27
**Project:** Next.js landing (chatbot AI SaaS)
**Status:** Approved

## Context

Existing landing has basic animations: `section-fade` with `IntersectionObserver`, CSS keyframes (`fade-up`, `float`, `ping-slow`), and inline style transitions on Hero items. The goal is to upgrade to a premium feel — Lenis smooth scroll + advanced scroll-linked effects — without introducing licensing costs or breaking the existing dark-violet design system.

## Tech Decisions

- **Lenis** (`@studio-freight/lenis`) for smooth scroll — replaces native scroll with lerp-eased scroll, the key ingredient for the "Apple/Stripe" feel
- **IntersectionObserver** for fade-in triggers (already in use, extended with stagger support)
- **requestAnimationFrame** for parallax (read Lenis scroll position, apply `translateY` via inline style)
- **CSS custom property `--accent`** updated via JS for per-section color transitions
- No GSAP, no Framer Motion — minimal bundle impact
- `@media (prefers-reduced-motion: reduce)` guard on all animations

## Architecture

### New files

| File | Purpose |
|---|---|
| `src/components/SmoothScrollProvider.tsx` | Client component — initializes Lenis, exposes scroll via Context |
| `src/hooks/useScrollAccent.ts` | IntersectionObserver per section → updates `--accent` CSS var on `<html>` |
| `src/hooks/useFadeUp.ts` | IntersectionObserver on `[data-fade-up]` elements → adds `is-visible` class with stagger delay |
| `src/hooks/useParallax.ts` | RAF loop reads Lenis scroll Y → returns offset for `translateY` |
| `src/hooks/useStickyCards.ts` | Reads scroll progress within Solution's sticky wrapper → returns active card index (0–5) |

### Modified files

| File | Change |
|---|---|
| `src/app/layout.tsx` | Wrap children in `<SmoothScrollProvider>` |
| `src/app/globals.css` | Add `--accent` var + transition, `will-change` on parallax targets, reduced-motion override, scroll progress bar styles |
| `src/components/Hero.tsx` | Apply `useParallax` to the two decorative blobs and hero-grid |
| `src/components/Problems.tsx` | Staggered fade-up via IntersectionObserver + `data-accent="#ef4444"` |
| `src/components/Solution.tsx` | Full sticky rewrite: `height: 400vh` wrapper, sticky inner panel, `useStickyCards` drives active card |
| `src/components/Pricing.tsx` | Staggered fade-up + `data-accent="#38bdf8"` |
| `src/components/Testimonials.tsx` | Staggered fade-up |
| `src/components/CTAFinal.tsx` | Staggered fade-up |

## Effect Specifications

### 1. Smooth scroll (global)

- Lenis config: `lerp: 0.1`, `duration: 1.2`, `easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))`
- Lenis RAF loop runs inside `SmoothScrollProvider` via `useEffect`
- Lenis instance exposed via Context so hooks can subscribe to scroll events without re-initializing

### 2. Scroll progress bar (global)

- Fixed 2px bar at top of viewport
- Width: `calc(scrollY / (documentHeight - viewportHeight) * 100%)`
- Color: `var(--accent)` — inherits color transitions automatically
- Implemented as a client component inside `SmoothScrollProvider`

### 3. Parallax — Hero blobs

- `useParallax(speed)` hook: subscribes to Lenis scroll, returns `offsetY = scrollY * speed`
- Left blob: `speed = 0.12` (moves down slower than scroll — appears to float behind)
- Right blob: `speed = -0.08` (moves up — opposite direction for depth)
- Hero grid background: `speed = 0.04` (very subtle)
- Applied via `style={{ transform: \`translateY(\${offset}px)\` }}`
- `will-change: transform` set in CSS for GPU compositing

### 4. Fade-up stagger — all sections except Hero and Solution

- Elements marked with `data-fade-up` and `data-delay="0|100|200|..."` (ms)
- `useFadeUp(ref)` hook — dedicated IntersectionObserver scoped to a section ref, observes all `[data-fade-up]` descendants
- On intersection: add class `is-visible` → `opacity: 1; transform: translateY(0)`
- CSS transition: `opacity 0.65s ease, transform 0.65s ease`
- Initial state: `opacity: 0; transform: translateY(28px)`
- Threshold: `0.12` — triggers when 12% of element is visible

### 5. Accent color transitions (per-section)

- `useScrollAccent` observes section elements that carry `data-accent="<hex>"` attribute
- When a section crosses 40% viewport visibility, updates `document.documentElement.style.setProperty('--accent', hex)`
- CSS `transition: color 0.6s ease, border-color 0.6s ease, box-shadow 0.6s ease` on elements using `--accent`
- Accent schedule:
  - Hero, Solution: `#8b5cf6` (violet — default)
  - Problems: `#ef4444` (red — pain/problem)
  - Pricing, Testimonials, CTA: `#38bdf8` (sky blue — trust/action)

### 6. Sticky Solution section

- Outer wrapper: `position: relative; height: 400vh` (6 cards × ~60vh each + padding)
- Inner sticky panel: `position: sticky; top: 0; height: 100vh; overflow: hidden`
- `useStickyCards` reads `(scrollY - wrapperTop) / wrapperHeight` → progress `[0, 1]`
- Active card index = `Math.floor(progress * 6)` clamped to `[0, 5]`
- Layout: left panel (title + subtitle, fixed) / right panel (card stack)
- Card states:
  - **Active**: `opacity: 1; transform: scale(1) translateX(0); z-index: 2`
  - **Upcoming**: `opacity: 0; transform: scale(0.96) translateX(40px)`
  - **Past**: `opacity: 0.2; transform: scale(0.94) translateX(-20px)`
- CSS transition: `opacity 0.4s ease, transform 0.4s ease`
- Mobile fallback: sticky disabled below `768px` — falls back to standard staggered fade-up

## CSS Variables (additions to globals.css)

```css
:root {
  --accent: #8b5cf6;           /* replaces hardcoded --purple where possible */
  --accent-rgb: 139, 92, 246;  /* for rgba usage */
}

/* Only elements that visually use --accent get the transition */
.accent-transition {
  transition: color 0.6s ease, border-color 0.6s ease, box-shadow 0.6s ease;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
  .lenis { scroll-behavior: auto !important; }
}
```

## Dependencies

```bash
npm install @studio-freight/lenis
```

No other new dependencies.

## Out of Scope

- GSAP / ScrollTrigger
- Framer Motion
- CSS `animation-timeline` / `view-timeline` (poor Safari support)
- Full page redesign or new sections
- Any effect on Navbar or Footer
