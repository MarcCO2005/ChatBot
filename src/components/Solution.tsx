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
