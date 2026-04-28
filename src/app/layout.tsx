import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "ChatBot Pro – Convierte tu web en una máquina de ventas con IA",
  description:
    "Chatbots inteligentes a medida para ecommerce, clínicas, inmobiliarias y servicios. Automatiza ventas, soporte y captación de leads 24/7.",
  keywords: [
    "chatbot IA para empresas",
    "chatbot para web",
    "automatización ventas",
    "soporte 24/7",
    "chatbot ecommerce",
    "chatbot clínica",
    "chatbot inmobiliaria",
  ],
  openGraph: {
    title: "ChatBot Pro – IA que vende por ti",
    description:
      "Chatbots personalizados que convierten visitas en clientes. Prueba gratis 14 días.",
    type: "website",
    locale: "es_ES",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
