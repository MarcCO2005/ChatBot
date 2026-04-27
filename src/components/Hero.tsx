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
