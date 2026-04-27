"use client";
import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const guarantees = [
  "Setup completo en 48h",
  "14 días gratis sin tarjeta",
  "Sin permanencia",
  "Soporte en español incluido",
];

export default function CTAFinal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.2 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/10 blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div
          className="section-fade rounded-3xl p-10 md:p-16 relative overflow-hidden"
          style={{ background: "rgba(18,14,36,0.95)", border: "1px solid rgba(139,92,246,0.25)" }}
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
