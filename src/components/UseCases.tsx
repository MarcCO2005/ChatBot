"use client";
import { useEffect, useRef, useState } from "react";
import { ShoppingCart, Stethoscope, Building2, Briefcase, ArrowRight } from "lucide-react";

const cases = [
  {
    id: "ecommerce",
    icon: ShoppingCart,
    label: "Ecommerce",
    color: "from-sky-500/20 to-sky-500/5",
    accent: "sky",
    headline: "Recupera el 40% de carritos abandonados",
    subhead: "El chatbot detecta cuando un cliente está a punto de irse y le ofrece ayuda en tiempo real.",
    benefits: [
      "Recomienda productos según historial de navegación",
      "Resuelve dudas sobre tallas, envíos y devoluciones",
      "Aplica descuentos personalizados para cerrar la venta",
      "Sigue clientes post-compra para generar reseñas",
      "Gestiona cambios y devoluciones sin intervención humana",
    ],
    result: "+34% tasa de conversión media en nuestros clientes ecommerce",
  },
  {
    id: "clinicas",
    icon: Stethoscope,
    label: "Clínicas",
    color: "from-emerald-500/20 to-emerald-500/5",
    accent: "emerald",
    headline: "Agenda citas 24/7 sin secretaria",
    subhead: "Los pacientes reservan, cambian y cancelan citas automáticamente. Cero llamadas perdidas.",
    benefits: [
      "Booking automático integrado con tu calendario",
      "Recordatorios de cita para reducir no-shows",
      "Triaje inicial y derivación al especialista correcto",
      "Responde FAQs sobre seguros, tratamientos y precios",
      "Captura datos del paciente antes de la primera visita",
    ],
    result: "-65% llamadas recibidas en recepción, 0 citas perdidas",
  },
  {
    id: "inmobiliarias",
    icon: Building2,
    label: "Inmobiliarias",
    color: "from-amber-500/20 to-amber-500/5",
    accent: "amber",
    headline: "Califica compradores antes de invertir tu tiempo",
    subhead: "No más visitas con personas que no pueden comprar. El chatbot filtra y cualifica por ti.",
    benefits: [
      "Muestra propiedades según presupuesto y preferencias",
      "Programa visitas automáticamente con el agente correcto",
      "Responde sobre financiación, zonas y características",
      "Sigue leads fríos con mensajes automáticos",
      "Alerta a agentes solo con leads calificados",
    ],
    result: "+280% leads calificados, -50% tiempo de gestión",
  },
  {
    id: "servicios",
    icon: Briefcase,
    label: "Servicios profesionales",
    color: "from-violet-500/20 to-violet-500/5",
    accent: "violet",
    headline: "Cierra presupuestos mientras duermes",
    subhead: "Consultorías, agencias, bufetes. El chatbot pre-cualifica y agenda reuniones de ventas solo.",
    benefits: [
      "Explica servicios con claridad y sin ambigüedades",
      "Recoge requisitos del cliente antes del primer contacto",
      "Agenda calls de discovery automáticamente",
      "Envía propuestas y FAQs de forma personalizada",
      "Hace seguimiento automático hasta convertir",
    ],
    result: "+420% reuniones agendadas, ciclo de venta -30% más corto",
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const c = cases[active];

  return (
    <section ref={ref} id="casos" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)" }}>
            <Building2 className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-sky-300">Casos de uso</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Funciona para{" "}
            <span className="gradient-text">cualquier sector</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            No es un chatbot genérico. Lo entrenamos específicamente para tu industria.
          </p>
        </div>

        <div className="section-fade flex flex-wrap gap-2 justify-center mb-10">
          {cases.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === i
                  ? "text-white"
                  : "text-white/50 hover:text-white/80"
              }`}
              style={
                active === i
                  ? {
                      background: "rgba(139,92,246,0.15)",
                      border: "1px solid rgba(139,92,246,0.35)",
                    }
                  : {
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }
              }
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </div>

        <div
          className="section-fade rounded-2xl overflow-hidden"
          style={{ border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className={`bg-gradient-to-br ${c.color} p-8 md:p-10 relative`}
            style={{ background: "rgba(14,14,26,0.9)" }}>
            <div className={`absolute inset-0 bg-gradient-to-br ${c.color} opacity-50`} />
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.08)" }}>
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-white/60 text-sm font-medium">{c.label}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">{c.headline}</h3>
                <p className="text-white/60 mb-6">{c.subhead}</p>
                <a
                  href="#contacto"
                  className="btn-primary inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-lg"
                >
                  Ver caso real <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="space-y-2.5">
                {c.benefits.map((b) => (
                  <div
                    key={b}
                    className="flex items-start gap-3 px-4 py-3 rounded-xl text-sm"
                    style={{ background: "rgba(255,255,255,0.05)" }}
                  >
                    <span className="text-emerald-400 mt-0.5 flex-shrink-0">✓</span>
                    <span className="text-white/80">{b}</span>
                  </div>
                ))}

                <div
                  className="mt-4 px-4 py-3 rounded-xl text-sm font-medium text-emerald-300"
                  style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)" }}
                >
                  📈 {c.result}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
