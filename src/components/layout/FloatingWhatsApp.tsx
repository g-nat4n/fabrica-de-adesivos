import { MessageCircle } from "lucide-react";
import { WHATSAPP_ORCAMENTO_URL, hasWhatsApp } from "@/lib/links";

export default function FloatingWhatsApp() {
  return (
    <a
      href={hasWhatsApp ? WHATSAPP_ORCAMENTO_URL : "#contato"}
      target={hasWhatsApp ? "_blank" : undefined}
      rel={hasWhatsApp ? "noopener noreferrer" : undefined}
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-5 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#25d366] px-4 py-3.5 text-sm font-bold text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 sm:bottom-8 sm:right-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" fill="white" strokeWidth={1.5} />
      <span className="hidden sm:inline">Orçamento</span>
    </a>
  );
}
