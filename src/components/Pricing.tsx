"use client";
import { useEffect, useRef } from "react";
import { Check, Zap, Star } from "lucide-react";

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="precios" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[200px] rounded-full bg-violet-600/5 blur-[80px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}>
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
              className={`section-fade card-hover rounded-2xl p-6 flex flex-col relative overflow-hidden ${
                plan.popular ? "glow-purple" : ""
              }`}
              style={{
                background: plan.popular ? "rgba(20,16,40,0.95)" : "rgba(14,14,26,0.8)",
                border: plan.popular
                  ? "1px solid rgba(139,92,246,0.4)"
                  : "1px solid rgba(255,255,255,0.06)",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 to-indigo-600/5 pointer-events-none rounded-2xl" />
              )}
              {plan.popular && (
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)" }}>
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
                className={`relative text-sm font-semibold text-center py-3 rounded-xl transition-all ${
                  plan.popular ? "btn-primary text-white" : "btn-secondary text-white/80"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="section-fade mt-8 text-center text-sm text-white/30">
          Todos los precios sin IVA · Pago mensual o anual (ahorra 20%) · Soporte en español
        </div>
      </div>
    </section>
  );
}
