import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/site";

export default function WhatsAppFab() {
  return (
    <a
      aria-label="Hablar por WhatsApp"
      className="fixed bottom-8 right-8 rounded-full h-16 w-16 bg-primary text-on-primary flex items-center justify-center z-50 shadow-lg hover:scale-110 hover:bg-primary-container transition-transform group"
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle size={28} />
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-surface-container-high text-on-surface px-4 py-2 ghost-border">
        <span className="font-label-sm text-label-sm uppercase tracking-widest block text-primary">
          Contacto Directo
        </span>
        <span className="text-xs text-on-surface-variant">Hable con un asesor</span>
      </div>
    </a>
  );
}
