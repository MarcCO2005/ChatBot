"use client";
import { useState, useEffect, useRef } from "react";
import { Bot, Send, User, RefreshCw } from "lucide-react";

type Message = { from: "bot" | "user"; text: string };

const scripts: { trigger: string; messages: Message[] }[] = [
  {
    trigger: "Hola",
    messages: [
      { from: "bot", text: "¡Hola! Soy el asistente virtual de TechStore. ¿En qué puedo ayudarte hoy? 👋" },
      { from: "user", text: "Busco un portátil para diseño gráfico, presupuesto 1.200€" },
      { from: "bot", text: "¡Perfecto! Para diseño gráfico te recomiendo algo con pantalla de alta resolución y buena GPU. Con 1.200€ tienes opciones excelentes. ¿Qué software usas principalmente? ¿Adobe, Figma, otro?" },
      { from: "user", text: "Adobe principalmente, Photoshop y Premiere" },
      { from: "bot", text: "Entonces necesitas mínimo 16GB RAM y una GPU dedicada. Te recomiendo el MacBook Pro M3 (1.199€) o el ASUS ProArt 16 (1.150€). Ambos están disponibles con entrega en 24h. ¿Quieres que reserve uno para ti o te mando la ficha técnica completa?" },
      { from: "user", text: "Mándame la ficha técnica" },
      { from: "bot", text: "Te la acabo de enviar al email 📧 También puedes ver ambos modelos en nuestra web. ¿Tienes alguna duda sobre características, garantía o financiación? También puedo ayudarte a elegir accesorios complementarios." },
    ],
  },
  {
    trigger: "Precio",
    messages: [
      { from: "bot", text: "Hola, soy el asistente de la Clínica Dental Smile. ¿En qué puedo ayudarte?" },
      { from: "user", text: "¿Cuánto cuesta una ortodoncia invisible?" },
      { from: "bot", text: "¡Buena pregunta! La ortodoncia invisible (Invisalign) tiene un coste que varía según cada caso. El rango habitual en nuestra clínica es 2.500€ – 4.500€. Incluye revisiones mensuales, retención y garantía de 2 años. ¿Quieres que un especialista evalúe tu caso sin compromiso?" },
      { from: "user", text: "Sí, ¿cuándo hay disponibilidad?" },
      { from: "bot", text: "Esta semana tenemos huecos el martes 29 a las 11h y el jueves 31 a las 17h. ¿Cuál te viene mejor? La primera visita de diagnóstico es gratuita." },
      { from: "user", text: "El jueves a las 17h" },
      { from: "bot", text: "¡Perfecto! He reservado tu cita para el jueves 31 a las 17:00h con la Dra. García. Recibirás una confirmación por WhatsApp y email. ¿Necesitas la dirección de la clínica o indicaciones para aparcar?" },
    ],
  },
];

export default function ChatDemo() {
  const [scriptIdx, setScriptIdx] = useState(0);
  const [messages, setMessages] = useState<Message[]>([]);
  const [msgIdx, setMsgIdx] = useState(0);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [started, setStarted] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);

  const script = scripts[scriptIdx].messages;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const advance = (idx: number) => {
    if (idx >= script.length) return;
    const msg = script[idx];
    if (msg.from === "bot") {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMessages((prev) => [...prev, msg]);
        setMsgIdx(idx + 1);
      }, 1000 + msg.text.length * 12);
    } else {
      setTimeout(() => {
        setMessages((prev) => [...prev, msg]);
        setMsgIdx(idx + 1);
        setTimeout(() => advance(idx + 1), 800);
      }, 600);
    }
  };

  const start = () => {
    setStarted(true);
    setMessages([]);
    setMsgIdx(0);
    advance(0);
  };

  useEffect(() => {
    if (started && msgIdx > 0 && msgIdx < script.length && script[msgIdx - 1].from === "bot") {
      const timer = setTimeout(() => advance(msgIdx), 1200);
      return () => clearTimeout(timer);
    }
  }, [msgIdx, started]);

  const reset = (idx: number) => {
    setScriptIdx(idx);
    setStarted(false);
    setMessages([]);
    setMsgIdx(0);
    setTyping(false);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".section-fade").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="demo" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-sky-500/5 blur-[80px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        <div className="section-fade text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-4"
            style={{ background: "rgba(56,189,248,0.1)", border: "1px solid rgba(56,189,248,0.2)" }}>
            <Bot className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-sky-300">Demo en vivo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Pruébalo tú mismo{" "}
            <span className="gradient-text">ahora mismo</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Así es como el chatbot habla con tus clientes. Elige un escenario y observa cómo convierte.
          </p>
        </div>

        <div className="section-fade max-w-xl mx-auto">
          <div className="flex gap-2 mb-4 justify-center">
            {scripts.map((s, i) => (
              <button
                key={s.trigger}
                onClick={() => reset(i)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  scriptIdx === i
                    ? "text-white"
                    : "text-white/50 hover:text-white/80"
                }`}
                style={
                  scriptIdx === i
                    ? { background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.35)" }
                    : { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }
                }
              >
                {i === 0 ? "🛒 Ecommerce" : "🏥 Clínica"}
              </button>
            ))}
          </div>

          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3"
              style={{ background: "rgba(20,20,35,0.9)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-sm font-medium text-white">Asistente IA</span>
                <span className="text-xs text-emerald-400">En línea</span>
              </div>
              <button
                onClick={() => reset(scriptIdx)}
                className="ml-auto text-white/30 hover:text-white/60 transition-colors"
                title="Reiniciar"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            <div
              className="h-96 overflow-y-auto flex flex-col gap-3 p-4"
              style={{ background: "#080813" }}
            >
              {!started && messages.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center animate-float">
                    <Bot className="w-7 h-7 text-white" />
                  </div>
                  <p className="text-white/40 text-sm text-center">
                    Mira cómo el chatbot convierte a un visitante en cliente
                  </p>
                  <button
                    onClick={start}
                    className="btn-primary text-white text-sm font-medium px-5 py-2.5 rounded-xl"
                  >
                    ▶ Iniciar demostración
                  </button>
                </div>
              )}

              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex gap-2 chat-message-appear ${m.from === "user" ? "justify-end" : ""}`}
                >
                  {m.from === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.from === "bot"
                        ? "rounded-tl-sm text-white/90"
                        : "rounded-tr-sm text-white"
                    }`}
                    style={
                      m.from === "bot"
                        ? { background: "rgba(30,30,50,0.9)", border: "1px solid rgba(255,255,255,0.07)" }
                        : { background: "linear-gradient(135deg,#7c3aed,#6366f1)" }
                    }
                  >
                    {m.text}
                  </div>
                  {m.from === "user" && (
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-3 h-3 text-white/70" />
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="flex gap-2 chat-message-appear">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3 h-3 text-white" />
                  </div>
                  <div
                    className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm"
                    style={{ background: "rgba(30,30,50,0.9)", border: "1px solid rgba(255,255,255,0.07)" }}
                  >
                    <div className="flex gap-1 items-center h-4">
                      {[0,1,2].map(n => (
                        <span
                          key={n}
                          className="w-1.5 h-1.5 rounded-full bg-violet-400"
                          style={{ animation: `float 1s ${n * 0.2}s ease-in-out infinite` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div
              className="flex gap-2 px-3 py-3"
              style={{ background: "rgba(14,14,26,0.9)", borderTop: "1px solid rgba(255,255,255,0.06)" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2 text-sm text-white placeholder-white/30 outline-none focus:border-violet-500/50 transition-colors"
              />
              <button
                className="btn-primary w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                onClick={() => setInput("")}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-center text-xs text-white/25 mt-3">
            Demo interactiva — el chatbot real se entrena con el contenido de tu web
          </p>
        </div>
      </div>
    </section>
  );
}
