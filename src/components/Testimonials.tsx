"use client";
import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.05 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="testimonios" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.2)" }}>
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
              className="section-fade card-hover rounded-2xl p-6 flex flex-col gap-4"
              style={{
                background: "rgba(14,14,26,0.8)",
                border: "1px solid rgba(255,255,255,0.06)",
                transitionDelay: `${i * 80}ms`,
              }}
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
