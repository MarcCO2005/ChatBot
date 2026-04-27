import { Bot, ExternalLink } from "lucide-react";

const nav = {
  Producto: ["Características", "Precios", "Demo", "Integraciones", "Changelog"],
  Empresa: ["Sobre nosotros", "Blog", "Casos de éxito", "Prensa", "Contacto"],
  Legal: ["Términos de servicio", "Política de privacidad", "Cookies", "RGPD"],
  Soporte: ["Centro de ayuda", "Documentación", "Status", "Comunidad"],
};

export default function Footer() {
  return (
    <footer
      className="pt-16 pb-8"
      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 font-bold text-lg mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="gradient-text">ChatBot Pro</span>
            </a>
            <p className="text-sm text-white/40 mb-5 leading-relaxed max-w-xs">
              La plataforma de chatbots IA más completa para empresas que quieren
              vender más sin contratar más.
            </p>
            <div className="flex gap-3">
              {["X (Twitter)", "LinkedIn", "GitHub"].map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white transition-colors text-xs font-bold"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                  title={label}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(nav).map(([section, items]) => (
            <div key={section}>
              <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-3">{section}</p>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-white/35 hover:text-white/70 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="flex flex-col md:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-xs text-white/25">
            © 2025 ChatBot Pro. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/25">
            Hecho con ❤️ en España · Servidores en la UE · RGPD compliant
          </p>
        </div>
      </div>
    </footer>
  );
}
