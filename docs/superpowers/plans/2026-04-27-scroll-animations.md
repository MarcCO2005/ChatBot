# Scroll Animations Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Lenis smooth scroll, parallax, staggered fade-up, sticky Solution section, and per-section accent color transitions to the existing Next.js landing page.

**Architecture:** A `SmoothScrollProvider` client component wraps the layout, initializes Lenis, and runs `useScrollAccent` globally. Each animated section calls `useFadeUp` for entrance animations. `Hero` uses `useParallax` on its decorative blobs. `Solution` is fully rewritten with a sticky 400vh wrapper driven by `useStickyCards`. Per-section accent color changes are triggered by `data-accent` attributes observed by `useScrollAccent`.

**Tech Stack:** Lenis v1 (`lenis` npm package), React `IntersectionObserver`, `requestAnimationFrame`, CSS custom properties, Next.js App Router (v16), TypeScript, Tailwind CSS v4.

---

## File Map

**New files:**
- `src/components/SmoothScrollProvider.tsx` — Lenis init, RAF loop, LenisContext, scroll progress bar, runs useScrollAccent
- `src/hooks/useFadeUp.ts` — IntersectionObserver on `[data-fade-up]` within a section ref
- `src/hooks/useScrollAccent.ts` — IntersectionObserver on `[data-accent]` sections → updates `--accent` CSS var
- `src/hooks/useParallax.ts` — window scroll listener → returns translateY offset
- `src/hooks/useStickyCards.ts` — scroll progress within sticky wrapper → returns active card index

**Modified files:**
- `src/app/layout.tsx` — wrap children in `<SmoothScrollProvider>`
- `src/app/globals.css` — `--accent` var, fade-up CSS classes, scroll progress bar styles, `will-change`, reduced-motion
- `src/components/Hero.tsx` — apply `useParallax` to decorative blobs and grid
- `src/components/Problems.tsx` — replace `.section-fade` with `data-fade-up`, add `data-accent="#ef4444"` to section
- `src/components/Solution.tsx` — full rewrite: sticky wrapper + `useStickyCards`
- `src/components/Pricing.tsx` — replace `.section-fade` with `data-fade-up`, add `data-accent="#38bdf8"`
- `src/components/Testimonials.tsx` — replace `.section-fade` with `data-fade-up`
- `src/components/CTAFinal.tsx` — replace `.section-fade` with `data-fade-up`

---

## Task 1: Install Lenis

**Files:**
- Modify: `package.json` (via npm)

- [ ] **Step 1: Install the lenis package**

```bash
npm install lenis
```

Expected output: `added 1 package` (lenis has no dependencies).

- [ ] **Step 2: Verify installation**

```bash
node -e "require('lenis'); console.log('lenis ok')"
```

Expected: `lenis ok`

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "feat: install lenis for smooth scroll"
```

---

## Task 2: Update globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add the new CSS blocks at the bottom of `src/app/globals.css`**

Append the following after the last existing rule (after `.radial-fade`):

```css
/* ── Accent color system ── */
:root {
  --accent: #8b5cf6;
  --accent-rgb: 139, 92, 246;
}

/* ── Scroll progress bar ── */
#scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 2px;
  width: 0%;
  background: var(--accent);
  z-index: 9999;
  transition: background 0.6s ease;
  pointer-events: none;
}

/* ── Fade-up entrance animation ── */
[data-fade-up] {
  opacity: 0;
  transform: translateY(28px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}
[data-fade-up].is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ── Parallax targets: GPU compositing ── */
.parallax-target {
  will-change: transform;
}

/* ── Sticky solution section ── */
.solution-wrapper {
  position: relative;
}
@media (min-width: 768px) {
  .solution-wrapper {
    height: 400vh;
  }
}
.solution-sticky {
  display: flex;
  align-items: center;
}
@media (min-width: 768px) {
  .solution-sticky {
    position: sticky;
    top: 0;
    height: 100vh;
    overflow: hidden;
  }
}

/* ── Reduced motion: kill all animations ── */
@media (prefers-reduced-motion: reduce) {
  [data-fade-up] {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .parallax-target {
    transform: none !important;
  }
  #scroll-progress {
    display: none;
  }
  .solution-card {
    opacity: 1 !important;
    transform: none !important;
  }
}
```

- [ ] **Step 2: Start dev server and confirm no CSS errors**

```bash
npm run dev
```

Open http://localhost:3000 in the browser. The page should look identical to before (no visible changes yet). Stop the server after confirming.

- [ ] **Step 3: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add accent vars, fade-up classes, and sticky solution CSS"
```

---

## Task 3: Create useFadeUp hook

**Files:**
- Create: `src/hooks/useFadeUp.ts`

- [ ] **Step 1: Create the hook file**

Create `src/hooks/useFadeUp.ts` with this content:

```ts
"use client";
import { RefObject, useEffect } from "react";

export function useFadeUp(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const targets = Array.from(
      container.querySelectorAll<HTMLElement>("[data-fade-up]")
    );
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = el.dataset.delay ?? "0";
          setTimeout(() => el.classList.add("is-visible"), Number(delay));
          observer.unobserve(el);
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ref]);
}
```

- [ ] **Step 2: Verify the file was created without TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: no output (no errors).

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useFadeUp.ts
git commit -m "feat: add useFadeUp hook for staggered entrance animations"
```

---

## Task 4: Create useScrollAccent hook

**Files:**
- Create: `src/hooks/useScrollAccent.ts`

- [ ] **Step 1: Create the hook file**

Create `src/hooks/useScrollAccent.ts` with this content:

```ts
"use client";
import { useEffect } from "react";

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "139, 92, 246";
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16),
  ].join(", ");
}

export function useScrollAccent() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-accent]")
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const accent = (entry.target as HTMLElement).dataset.accent;
          if (!accent) return;
          document.documentElement.style.setProperty("--accent", accent);
          document.documentElement.style.setProperty(
            "--accent-rgb",
            hexToRgb(accent)
          );
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
}
```

- [ ] **Step 2: Verify no TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useScrollAccent.ts
git commit -m "feat: add useScrollAccent hook for per-section accent color transitions"
```

---

## Task 5: Create useParallax hook

**Files:**
- Create: `src/hooks/useParallax.ts`

- [ ] **Step 1: Create the hook file**

Create `src/hooks/useParallax.ts` with this content:

```ts
"use client";
import { useEffect, useState } from "react";

export function useParallax(speed: number): number {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      setOffset(window.scrollY * speed);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return offset;
}
```

- [ ] **Step 2: Verify no TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useParallax.ts
git commit -m "feat: add useParallax hook for RAF-based parallax offsets"
```

---

## Task 6: Create useStickyCards hook

**Files:**
- Create: `src/hooks/useStickyCards.ts`

- [ ] **Step 1: Create the hook file**

Create `src/hooks/useStickyCards.ts` with this content:

```ts
"use client";
import { RefObject, useEffect, useState } from "react";

export function useStickyCards(
  wrapperRef: RefObject<HTMLElement | null>,
  cardCount: number
): number {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const isDesktopMq = window.matchMedia("(min-width: 768px)");
    if (!isDesktopMq.matches) return;

    const handleScroll = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const wrapperTop =
        wrapper.getBoundingClientRect().top + window.scrollY;
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (window.scrollY - wrapperTop) / scrollable)
      );
      setActiveIndex(Math.min(cardCount - 1, Math.floor(progress * cardCount)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    const onResize = () => {
      if (!isDesktopMq.matches) setActiveIndex(0);
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [wrapperRef, cardCount]);

  return activeIndex;
}
```

- [ ] **Step 2: Verify no TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useStickyCards.ts
git commit -m "feat: add useStickyCards hook for sticky section progress tracking"
```

---

## Task 7: Create SmoothScrollProvider

**Files:**
- Create: `src/components/SmoothScrollProvider.tsx`

- [ ] **Step 1: Create the provider component**

Create `src/components/SmoothScrollProvider.tsx` with this content:

```tsx
"use client";
import Lenis from "lenis";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useScrollAccent } from "@/hooks/useScrollAccent";

const LenisContext = createContext<Lenis | null>(null);

export function useLenis() {
  return useContext(LenisContext);
}

function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrolled = window.scrollY;
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      bar.style.width = `${pct}%`;
    };

    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div id="scroll-progress" ref={barRef} />;
}

function AccentWatcher() {
  useScrollAccent();
  return null;
}

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const lenisInstance = new Lenis({
      lerp: 0.1,
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    setLenis(lenisInstance);

    let rafId: number;
    function raf(time: number) {
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenisInstance.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <ScrollProgressBar />
      <AccentWatcher />
      {children}
    </LenisContext.Provider>
  );
}
```

- [ ] **Step 2: Verify no TypeScript errors**

```bash
npx tsc --noEmit
```

Expected: no output.

- [ ] **Step 3: Commit**

```bash
git add src/components/SmoothScrollProvider.tsx
git commit -m "feat: add SmoothScrollProvider with Lenis, progress bar, and accent watcher"
```

---

## Task 8: Wire SmoothScrollProvider into layout.tsx

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Update `src/app/layout.tsx`**

Replace the entire content of `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "ChatBot Pro – Convierte tu web en una máquina de ventas con IA",
  description:
    "Chatbots inteligentes a medida para ecommerce, clínicas, inmobiliarias y servicios. Automatiza ventas, soporte y captación de leads 24/7.",
  keywords: [
    "chatbot IA para empresas",
    "chatbot para web",
    "automatización ventas",
    "soporte 24/7",
    "chatbot ecommerce",
    "chatbot clínica",
    "chatbot inmobiliaria",
  ],
  openGraph: {
    title: "ChatBot Pro – IA que vende por ti",
    description:
      "Chatbots personalizados que convierten visitas en clientes. Prueba gratis 14 días.",
    type: "website",
    locale: "es_ES",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Run dev server and verify Lenis is active**

```bash
npm run dev
```

Open http://localhost:3000. Scroll the page — it should feel noticeably smoother (momentum/easing on scroll). The 2px progress bar should appear at the top of the viewport and fill as you scroll. Stop the server.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: wire SmoothScrollProvider into root layout"
```

---

## Task 9: Apply parallax to Hero

**Files:**
- Modify: `src/components/Hero.tsx`

- [ ] **Step 1: Replace `src/components/Hero.tsx` with the updated version**

```tsx
"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, Play, CheckCircle2, Star } from "lucide-react";
import { useParallax } from "@/hooks/useParallax";

const badges = [
  "Sin tarjeta de crédito",
  "Setup en 48h",
  "Soporte incluido",
];

const stats = [
  { value: "+340%", label: "más leads capturados" },
  { value: "24/7", label: "disponibilidad total" },
  { value: "< 2s", label: "tiempo de respuesta" },
  { value: "+500", label: "empresas activas" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const blobLeftOffset = useParallax(0.12);
  const blobRightOffset = useParallax(-0.08);
  const gridOffset = useParallax(0.04);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fade = () => {
      const items = el.querySelectorAll<HTMLElement>(".hero-item");
      items.forEach((item, i) => {
        setTimeout(() => {
          item.style.opacity = "1";
          item.style.transform = "translateY(0)";
        }, i * 120);
      });
    };
    fade();
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-grid pt-16"
      data-accent="#8b5cf6"
    >
      <div className="radial-fade absolute inset-0 pointer-events-none" />

      {/* Parallax blobs */}
      <div
        className="parallax-target absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-violet-600/10 blur-[80px] pointer-events-none"
        style={{ transform: `translateY(${blobLeftOffset}px)` }}
      />
      <div
        className="parallax-target absolute top-1/3 -right-32 w-64 h-64 rounded-full bg-sky-500/10 blur-[80px] pointer-events-none"
        style={{ transform: `translateY(${blobRightOffset}px)` }}
      />

      {/* Parallax grid overlay */}
      <div
        className="parallax-target absolute inset-0 hero-grid pointer-events-none"
        style={{ transform: `translateY(${gridOffset}px)` }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center py-20">
        <div
          className="hero-item inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
            background: "rgba(139,92,246,0.12)",
            border: "1px solid rgba(139,92,246,0.25)",
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping-slow inline-block" />
          <span className="text-violet-300">Nuevo: integración con WhatsApp Business</span>
          <span className="text-violet-400">→</span>
        </div>

        <h1
          className="hero-item text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease" }}
        >
          Convierte tu web en una{" "}
          <span className="gradient-text">máquina de ventas</span>{" "}
          con chatbots IA
        </h1>

        <p
          className="hero-item text-lg sm:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease" }}
        >
          Tu equipo comercial no puede estar disponible las 24h. Tu chatbot sí.
          Automatiza ventas, soporte y captación de leads con IA entrenada
          específicamente para tu negocio.
        </p>

        <div
          className="hero-item flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease" }}
        >
          <a
            href="#contacto"
            className="btn-primary group flex items-center gap-2 text-white font-semibold px-6 py-3.5 rounded-xl text-base glow-btn"
          >
            Solicitar demo gratuita
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#demo"
            className="btn-secondary flex items-center gap-2 text-white/80 font-medium px-6 py-3.5 rounded-xl text-base"
          >
            <Play className="w-4 h-4" />
            Ver demo en vivo
          </a>
        </div>

        <div
          className="hero-item flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-16"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease" }}
        >
          {badges.map((b) => (
            <span key={b} className="flex items-center gap-1.5 text-sm text-white/40">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {b}
            </span>
          ))}
        </div>

        <div
          className="hero-item grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl overflow-hidden"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "all 0.6s ease",
            background: "rgba(255,255,255,0.04)",
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="py-6 px-4 flex flex-col items-center"
              style={{ background: "rgba(14,14,26,0.8)" }}
            >
              <span className="text-2xl sm:text-3xl font-bold gradient-text">{s.value}</span>
              <span className="text-xs sm:text-sm text-white/40 mt-1">{s.label}</span>
            </div>
          ))}
        </div>

        <div
          className="hero-item flex items-center justify-center gap-3 mt-8"
          style={{ opacity: 0, transform: "translateY(20px)", transition: "all 0.6s ease" }}
        >
          <div className="flex -space-x-2">
            {["A", "B", "C", "D", "E"].map((l, i) => (
              <div
                key={l}
                className="w-7 h-7 rounded-full border-2 border-[#08080f] flex items-center justify-center text-xs font-bold"
                style={{ background: `hsl(${240 + i * 30}, 60%, 50%)`, zIndex: 5 - i }}
              >
                {l}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-white/50">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span>4.9/5 de más de 200 reseñas</span>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Run dev server and verify parallax**

```bash
npm run dev
```

Open http://localhost:3000. Scroll slowly past the Hero — the two purple/sky blobs should move at slightly different speeds from the content, creating a depth effect. Stop the server.

- [ ] **Step 3: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "feat: add parallax blobs to Hero section"
```

---

## Task 10: Rewrite Solution as sticky section

**Files:**
- Modify: `src/components/Solution.tsx`

- [ ] **Step 1: Replace `src/components/Solution.tsx` with the sticky version**

```tsx
"use client";
import { useRef } from "react";
import { Zap, Brain, Target, RefreshCw, Shield, BarChart3 } from "lucide-react";
import { useStickyCards } from "@/hooks/useStickyCards";

const features = [
  {
    icon: Brain,
    title: "IA entrenada con tu negocio",
    desc: "Le das tu web, catálogo, FAQs y documentos. En 48h tienes un chatbot que conoce tu producto mejor que un empleado nuevo.",
  },
  {
    icon: Target,
    title: "Convierte leads en tiempo real",
    desc: "Califica leads, recoge datos de contacto y agenda citas automáticamente. Sin intervención humana hasta que el lead está caliente.",
  },
  {
    icon: Zap,
    title: "Respuestas en menos de 2 segundos",
    desc: "Sin esperas, sin colas. Tu cliente recibe la respuesta perfecta al instante, a las 3am del domingo si hace falta.",
  },
  {
    icon: RefreshCw,
    title: "Se actualiza solo",
    desc: "Cambias tus precios o productos y el chatbot lo sabe al momento. Sin reprogramar, sin intervención técnica.",
  },
  {
    icon: Shield,
    title: "100% personalizado a tu marca",
    desc: "Tu tono, tus colores, tu nombre. Nadie sabrá que es IA a menos que lo quieras. Integración nativa en tu web existente.",
  },
  {
    icon: BarChart3,
    title: "Analytics de conversación",
    desc: "Sabe qué preguntan más, dónde abandona la gente y qué frena las ventas. Datos reales para mejorar tu negocio.",
  },
];

export default function Solution() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const activeIndex = useStickyCards(wrapperRef, features.length);

  return (
    <div
      ref={wrapperRef}
      className="solution-wrapper"
      id="solucion"
      data-accent="#8b5cf6"
    >
      <div className="solution-sticky py-20 md:py-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">

          {/* Mobile: plain stacked layout */}
          <div className="md:hidden">
            <div className="text-center mb-12">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
                style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}
              >
                <Zap className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-violet-300">La solución</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Un empleado digital que{" "}
                <span className="gradient-text">nunca falla, nunca duerme</span>
              </h2>
              <p className="text-white/50 text-lg max-w-2xl mx-auto">
                Nuestros chatbots no son respuestas enlatadas. Son agentes de IA que
                entienden contexto, mantienen conversaciones naturales y cierran ventas.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl p-6"
                  style={{ background: "rgba(14,14,26,0.8)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)" }}
                  >
                    <f.icon className="w-5 h-5 text-violet-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: sticky two-column layout */}
          <div className="hidden md:flex gap-16 items-center h-screen">
            {/* Left: static title panel */}
            <div className="w-2/5 flex-shrink-0">
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
                style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}
              >
                <Zap className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-violet-300">La solución</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                Un empleado digital que{" "}
                <span className="gradient-text">nunca falla, nunca duerme</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed">
                Nuestros chatbots no son respuestas enlatadas. Son agentes de IA que
                entienden contexto, mantienen conversaciones naturales y cierran ventas.
              </p>

              {/* Progress dots */}
              <div className="flex gap-2 mt-10">
                {features.map((_, i) => (
                  <div
                    key={i}
                    className="h-1 rounded-full"
                    style={{
                      width: i === activeIndex ? "28px" : "8px",
                      background:
                        i === activeIndex
                          ? "var(--accent)"
                          : "rgba(255,255,255,0.15)",
                      transition: "width 0.3s ease, background 0.3s ease",
                    }}
                  />
                ))}
              </div>

              <p className="text-xs text-white/25 mt-3">
                {activeIndex + 1} / {features.length}
              </p>
            </div>

            {/* Right: card stack */}
            <div className="flex-1 relative" style={{ height: "360px" }}>
              {features.map((f, i) => {
                const isActive = i === activeIndex;
                const isPast = i < activeIndex;
                return (
                  <div
                    key={f.title}
                    className="solution-card absolute inset-0 rounded-2xl p-8"
                    style={{
                      background: "rgba(14,14,26,0.9)",
                      border: `1px solid ${isActive ? "rgba(139,92,246,0.35)" : "rgba(255,255,255,0.06)"}`,
                      opacity: isActive ? 1 : isPast ? 0.15 : 0,
                      transform: `scale(${isActive ? 1 : isPast ? 0.94 : 0.96}) translateX(${isActive ? 0 : isPast ? -24 : 40}px)`,
                      transition: "opacity 0.4s ease, transform 0.4s ease, border-color 0.4s ease",
                      zIndex: isActive ? 2 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                      boxShadow: isActive ? "0 0 40px rgba(139,92,246,0.12)" : "none",
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                      style={{ background: "rgba(139,92,246,0.12)", border: "1px solid rgba(139,92,246,0.2)" }}
                    >
                      <f.icon className="w-6 h-6 text-violet-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{f.title}</h3>
                    <p className="text-white/55 leading-relaxed">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Run dev server and verify sticky section**

```bash
npm run dev
```

Open http://localhost:3000 and scroll past the Hero and Problems sections. On desktop (≥768px wide), the Solution section should occupy roughly 4 screens of scroll. As you scroll through it, the panel should stay fixed while the cards transition one by one (Brain → Target → Zap → RefreshCw → Shield → BarChart3). The progress dots on the left should update. On mobile, it should render as a simple card grid.

- [ ] **Step 3: Commit**

```bash
git add src/components/Solution.tsx
git commit -m "feat: rewrite Solution as sticky scroll section with progressive card reveal"
```

---

## Task 11: Apply fade-up to Problems

**Files:**
- Modify: `src/components/Problems.tsx`

- [ ] **Step 1: Replace `src/components/Problems.tsx`**

```tsx
"use client";
import { useRef } from "react";
import { Clock, TrendingDown, PhoneOff, UserX, AlertTriangle } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";

const problems = [
  {
    icon: Clock,
    title: "Pierdes clientes fuera de horario",
    desc: "El 62% de las consultas llegan por la noche o los fines de semana. Sin respuesta inmediata, se van a la competencia en segundos.",
    color: "from-rose-500/20 to-rose-500/5",
    accent: "text-rose-400",
  },
  {
    icon: TrendingDown,
    title: "Tu equipo no escala con la demanda",
    desc: "Contratar más agentes de soporte cuesta 35.000€/año por persona. Tu chatbot hace el trabajo de 5 personas por menos de lo que pagas en café.",
    color: "from-orange-500/20 to-orange-500/5",
    accent: "text-orange-400",
  },
  {
    icon: PhoneOff,
    title: "Leads que nunca convierten",
    desc: "Capturas emails pero nadie hace seguimiento. Los leads fríos mueren solos. Un chatbot califica, educa y convierte en tiempo real.",
    color: "from-yellow-500/20 to-yellow-500/5",
    accent: "text-yellow-400",
  },
  {
    icon: UserX,
    title: "Preguntas repetidas que drenan recursos",
    desc: "El 80% de las preguntas son siempre las mismas: precios, horarios, disponibilidad. Tu equipo pierde 3 horas al día respondiendo lo mismo.",
    color: "from-violet-500/20 to-violet-500/5",
    accent: "text-violet-400",
  },
];

export default function Problems() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
      id="problemas"
      data-accent="#ef4444"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16" data-fade-up data-delay="0">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
            <span className="text-red-300">El coste del inmovilismo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Cada día sin chatbot,{" "}
            <span className="gradient-text-warm">pierdes dinero</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Los negocios que responden en menos de 5 minutos tienen un 100x más
            de probabilidades de convertir. ¿Cuántos estás dejando escapar?
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {problems.map((p, i) => (
            <div
              key={p.title}
              className="card-hover rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: "rgba(14,14,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-fade-up
              data-delay={i * 100}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-40 pointer-events-none rounded-2xl`}
              />
              <div className="relative flex gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  <p.icon className={`w-5 h-5 ${p.accent}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Run dev server and verify fade-up + accent**

```bash
npm run dev
```

Scroll to the Problems section. The heading and cards should fade up from below as they enter the viewport, staggered by 100ms each. The progress bar color should shift toward red (`#ef4444`) when this section is 40% visible. Stop the server.

- [ ] **Step 3: Commit**

```bash
git add src/components/Problems.tsx
git commit -m "feat: add staggered fade-up and red accent to Problems section"
```

---

## Task 12: Apply fade-up to Pricing

**Files:**
- Modify: `src/components/Pricing.tsx`

- [ ] **Step 1: Replace `src/components/Pricing.tsx`**

```tsx
"use client";
import { useRef } from "react";
import { Check, Zap, Star } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";

const plans = [
  {
    name: "Starter",
    price: "149",
    period: "/mes",
    desc: "Para negocios que empiezan con IA",
    features: [
      "1 chatbot personalizado",
      "Hasta 500 conversaciones/mes",
      "Entrenamiento con tu web",
      "Integración en tu web",
      "Panel de analytics básico",
      "Soporte por email",
    ],
    cta: "Empezar gratis 14 días",
    popular: false,
  },
  {
    name: "Growth",
    price: "349",
    period: "/mes",
    desc: "Para equipos que quieren escalar",
    features: [
      "3 chatbots personalizados",
      "Conversaciones ilimitadas",
      "Entrenamiento avanzado (docs, PDFs)",
      "Integraciones CRM (HubSpot, Salesforce)",
      "WhatsApp Business incluido",
      "Analytics avanzado + exportación",
      "A/B testing de mensajes",
      "Soporte prioritario 24/7",
    ],
    cta: "Empezar gratis 14 días",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Para grandes empresas con necesidades especiales",
    features: [
      "Chatbots ilimitados",
      "Volumen personalizado",
      "Integraciones a medida",
      "SLA garantizado 99.9%",
      "Onboarding dedicado",
      "Account manager asignado",
      "Implementación white-label",
      "Contrato anual con descuento",
    ],
    cta: "Hablar con ventas",
    popular: false,
  },
];

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);

  return (
    <section
      ref={ref}
      id="precios"
      className="py-24 relative overflow-hidden"
      data-accent="#38bdf8"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[200px] rounded-full bg-violet-600/5 blur-[80px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12" data-fade-up data-delay="0">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}
          >
            <Zap className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-violet-300">Precios transparentes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Elige el plan que{" "}
            <span className="gradient-text">se adapta a ti</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto mb-2">
            Sin permanencia. Sin letras pequeñas. Cancela cuando quieras.
          </p>
          <p className="text-sm text-emerald-400">✓ 14 días de prueba gratis en todos los planes</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`card-hover rounded-2xl p-6 flex flex-col relative overflow-hidden ${plan.popular ? "glow-purple" : ""}`}
              style={{
                background: plan.popular ? "rgba(20,16,40,0.95)" : "rgba(14,14,26,0.8)",
                border: plan.popular
                  ? "1px solid rgba(139,92,246,0.4)"
                  : "1px solid rgba(255,255,255,0.06)",
              }}
              data-fade-up
              data-delay={i * 100}
            >
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/5 pointer-events-none rounded-2xl" />
              )}
              {plan.popular && (
                <div
                  className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)" }}
                >
                  <Star className="w-3 h-3 text-violet-400 fill-violet-400" />
                  <span className="text-violet-300">Popular</span>
                </div>
              )}

              <div className="relative mb-5">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-white/40 mb-4">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  {plan.price !== "Custom" ? (
                    <>
                      <span className="text-4xl font-bold text-white">{plan.price}€</span>
                      <span className="text-white/40 pb-1">{plan.period}</span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-white">A medida</span>
                  )}
                </div>
              </div>

              <ul className="relative space-y-2.5 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-white/70">{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className={`relative text-sm font-semibold text-center py-3 rounded-xl transition-all ${plan.popular ? "btn-primary text-white" : "btn-secondary text-white/80"}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-white/30" data-fade-up data-delay="300">
          Todos los precios sin IVA · Pago mensual o anual (ahorra 20%) · Soporte en español
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Pricing.tsx
git commit -m "feat: add staggered fade-up and sky accent to Pricing section"
```

---

## Task 13: Apply fade-up to Testimonials and CTAFinal

**Files:**
- Modify: `src/components/Testimonials.tsx`
- Modify: `src/components/CTAFinal.tsx`

- [ ] **Step 1: Replace `src/components/Testimonials.tsx`**

```tsx
"use client";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";

const testimonials = [
  {
    name: "Carlos Martínez",
    role: "CEO · TiendaDeporte.es",
    avatar: "CM",
    color: "from-sky-600 to-blue-700",
    rating: 5,
    text: "En el primer mes el chatbot capturó 184 leads que antes se iban sin dejar datos. Ahora el 60% de nuestras ventas nocturnas las gestiona él solo. La inversión se amortizó en 3 semanas.",
    metric: "+184 leads/mes",
  },
  {
    name: "Laura Pérez",
    role: "Directora · Clínica Dental Smile",
    avatar: "LP",
    color: "from-emerald-600 to-teal-700",
    rating: 5,
    text: "Teníamos a la recepcionista desbordada con llamadas. Ahora el chatbot gestiona el 75% de las citas automáticamente. Nuestros pacientes lo usan a las 11pm y se quedan encantados.",
    metric: "-65% llamadas a recepción",
  },
  {
    name: "Miguel Sánchez",
    role: "Socio Gerente · Inmobiliaria Prime",
    avatar: "MS",
    color: "from-amber-600 to-orange-700",
    rating: 5,
    text: "El chatbot filtra los leads mejor que mi mejor agente. Solo me llegan solicitudes de personas realmente interesadas y con presupuesto. Cerré 3 ventas en el primer mes gracias a él.",
    metric: "3 ventas en 30 días",
  },
  {
    name: "Ana Torres",
    role: "Fundadora · Asesoría Torres & Asociados",
    avatar: "AT",
    color: "from-violet-600 to-purple-700",
    rating: 5,
    text: "Pensaba que implementarlo sería complicado pero en 48 horas ya estaba funcionando. Ahora tengo reuniones de ventas agendadas automáticamente mientras duermo. Literalmente.",
    metric: "+420% reuniones agendadas",
  },
  {
    name: "Roberto Gómez",
    role: "E-commerce Manager · ModoModa",
    avatar: "RG",
    color: "from-rose-600 to-pink-700",
    rating: 5,
    text: "Llevaba meses probando chatbots genéricos que no funcionaban. ChatBot Pro entendió nuestro catálogo de 2.000 productos desde el primer día. Los clientes no saben que es IA.",
    metric: "ROI 11x en 60 días",
  },
  {
    name: "Sofia Ruiz",
    role: "CEO · Academia Lingua",
    avatar: "SR",
    color: "from-indigo-600 to-blue-700",
    rating: 5,
    text: "Tenemos estudiantes en 12 países con husos horarios distintos. El chatbot resuelve dudas sobre matrículas y programas a cualquier hora. Las inscripciones aumentaron un 45%.",
    metric: "+45% inscripciones",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} id="testimonios" className="py-24 relative overflow-hidden" data-accent="#38bdf8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12" data-fade-up data-delay="0">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" }}
          >
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-amber-300">+500 empresas confían en nosotros</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Resultados reales de{" "}
            <span className="gradient-text">empresas reales</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No son promesas. Son resultados documentados de clientes que llevan usando
            ChatBot Pro más de 6 meses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="card-hover rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: "rgba(14,14,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              data-fade-up
              data-delay={i * 80}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
                <Quote className="w-5 h-5 text-violet-400/40 flex-shrink-0" />
              </div>

              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, n) => (
                  <Star key={n} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-sm text-white/60 leading-relaxed flex-1">{t.text}</p>

              <div
                className="px-3 py-2 rounded-lg text-xs font-semibold text-emerald-300"
                style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.15)" }}
              >
                📈 {t.metric}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Replace `src/components/CTAFinal.tsx`**

```tsx
"use client";
import { useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useFadeUp } from "@/hooks/useFadeUp";

const guarantees = [
  "Setup completo en 48h",
  "14 días gratis sin tarjeta",
  "Sin permanencia",
  "Soporte en español incluido",
];

export default function CTAFinal() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden" data-accent="#38bdf8">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="rounded-3xl p-10 md:p-16 relative overflow-hidden"
          style={{ background: "rgba(18,14,36,0.95)", border: "1px solid rgba(139,92,246,0.25)" }}
          data-fade-up
          data-delay="0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/12 via-transparent to-sky-500/8 pointer-events-none rounded-3xl" />

          <div className="relative">
            <p className="text-violet-300 text-sm font-medium mb-3 tracking-wider uppercase">
              ¿A qué esperas?
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
              Tu competencia ya usa IA.{" "}
              <span className="gradient-text">¿Y tú?</span>
            </h2>
            <p className="text-white/55 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              Cada semana que pasa sin chatbot son cientos de leads que se escapan.
              Empieza hoy, sin riesgos, sin compromisos. Solo resultados.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mb-8">
              {guarantees.map((g) => (
                <span key={g} className="flex items-center gap-1.5 text-sm text-white/50">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {g}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contacto"
                className="btn-primary group flex items-center gap-2 text-white font-semibold px-8 py-4 rounded-xl text-base glow-btn"
              >
                Solicitar demo gratuita
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#demo"
                className="btn-secondary text-white/70 font-medium px-8 py-4 rounded-xl text-base"
              >
                Ver cómo funciona
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Run full dev server and do a complete scroll-through**

```bash
npm run dev
```

Open http://localhost:3000 and scroll the full page top to bottom. Verify:
- [ ] Progress bar fills as you scroll
- [ ] Hero blobs move at different speeds (parallax)
- [ ] Problems cards fade up with stagger; progress bar shifts to red
- [ ] Solution stays sticky on desktop; cards transition one by one; progress dots update
- [ ] Pricing cards fade up with stagger; progress bar shifts to sky blue
- [ ] Testimonials fade up with stagger
- [ ] CTA box fades up

- [ ] **Step 4: Verify TypeScript build passes**

```bash
npx tsc --noEmit
```

Expected: no output.

- [ ] **Step 5: Commit**

```bash
git add src/components/Testimonials.tsx src/components/CTAFinal.tsx
git commit -m "feat: add staggered fade-up to Testimonials and CTAFinal"
```

---

## Task 14: Final build verification

**Files:** none (verification only)

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: build completes successfully with no errors. Warnings about bundle size are acceptable.

- [ ] **Step 2: Test reduced-motion preference**

In Chrome DevTools → Rendering tab → check "Emulate CSS media feature prefers-reduced-motion: reduce". Reload http://localhost:3000. All elements should appear immediately without animation. The scroll progress bar should be hidden.

- [ ] **Step 3: Test mobile layout**

In Chrome DevTools → toggle device toolbar → select iPhone 14 Pro (393px width). Scroll through the page:
- Solution section should render as a plain card grid (NOT sticky)
- All fade-up elements should appear at full opacity immediately (since reduced-motion isn't set, they should fade up normally as you scroll)

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete scroll animation system with Lenis, parallax, sticky Solution, and fade-up"
```
