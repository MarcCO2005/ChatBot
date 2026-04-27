"use client";
import { useEffect, useRef } from "react";
import { Clock, TrendingDown, PhoneOff, UserX, AlertTriangle } from "lucide-react";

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 relative overflow-hidden" id="problemas">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)" }}>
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
              className="section-fade card-hover rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: "rgba(14,14,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-40 pointer-events-none rounded-2xl`}
              />
              <div className="relative flex gap-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0`}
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
