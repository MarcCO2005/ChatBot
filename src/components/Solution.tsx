"use client";
import { useEffect, useRef } from "react";
import { Zap, Brain, Target, RefreshCw, Shield, BarChart3 } from "lucide-react";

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
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="solucion" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/5 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}>
            <Zap className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-violet-300">La solución</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Un empleado digital que{" "}
            <span className="gradient-text">nunca falla, nunca duerme</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Nuestros chatbots no son respuestas enlatadas. Son agentes de IA que
            entienden contexto, mantienen conversaciones naturales y cierran ventas.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="section-fade card-hover rounded-2xl p-6"
              style={{
                background: "rgba(14,14,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                transitionDelay: `${i * 80}ms`,
              }}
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

        <div
          className="section-fade mt-16 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden"
          style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-sky-500/5 pointer-events-none rounded-2xl" />
          <div className="relative">
            <p className="text-4xl md:text-5xl font-bold gradient-text mb-3">ROI promedio: 8x</p>
            <p className="text-white/60 text-lg">
              Nuestros clientes recuperan la inversión en menos de 60 días.
              El chatbot medio genera 3x más leads que el formulario de contacto anterior.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
