"use client";
import { useState, useEffect, useRef } from "react";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";

const sectors = [
  "Ecommerce / Tienda online",
  "Clínica / Centro médico",
  "Inmobiliaria / Agencia",
  "Servicios profesionales",
  "Restaurante / Hostelería",
  "Educación / Academia",
  "Otro",
];

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", sector: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("sent");
  };

  return (
    <section ref={ref} id="contacto" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="section-fade">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6"
              style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)" }}>
              <Send className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-violet-300">Demo gratuita</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
              Habla con un experto{" "}
              <span className="gradient-text">hoy mismo</span>
            </h2>
            <p className="text-white/50 text-lg mb-8 leading-relaxed">
              Cuéntanos tu negocio y te mostraremos exactamente cómo quedaría tu chatbot.
              Sin presiones, sin vendedores agresivos.
            </p>

            <div className="space-y-4">
              {[
                { emoji: "⚡", title: "Respuesta en menos de 2 horas", desc: "Un experto real, no un bot" },
                { emoji: "🎯", title: "Demo personalizada para tu sector", desc: "Ves el chatbot con tu logo y contenido" },
                { emoji: "📋", title: "Plan de acción sin coste", desc: "Estrategia concreta para tu negocio" },
              ].map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="text-xl">{item.emoji}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="section-fade">
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {status === "sent" ? (
                <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white">¡Mensaje enviado!</h3>
                  <p className="text-white/50 max-w-xs">
                    Te contactaremos en menos de 2 horas con tu demo personalizada. Revisa tu bandeja de entrada.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/50 mb-1.5">Nombre *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Tu nombre"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 mb-1.5">Email *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="tu@empresa.com"
                        className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-colors"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                        onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Empresa</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Nombre de tu empresa"
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-colors"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">Sector *</label>
                    <select
                      required
                      value={form.sector}
                      onChange={(e) => setForm({ ...form, sector: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white outline-none transition-colors"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <option value="" disabled style={{ background: "#0e0e1a" }}>Selecciona tu sector</option>
                      {sectors.map((s) => (
                        <option key={s} value={s} style={{ background: "#0e0e1a" }}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-white/50 mb-1.5">¿Qué quieres automatizar?</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Cuéntanos brevemente tu situación actual..."
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm text-white placeholder-white/25 outline-none transition-colors resize-none"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "rgba(139,92,246,0.5)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full flex items-center justify-center gap-2 text-white font-semibold py-3.5 rounded-xl text-sm glow-btn disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      <>
                        Solicitar demo gratuita
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-white/25">
                    Sin spam. Tus datos están seguros. Política de privacidad →
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
