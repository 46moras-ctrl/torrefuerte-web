"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/* Flecha sutil abajo-izquierda → página anterior. Oculta en el Home. */
export default function BackArrow() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/") return null;

  return (
    <button
      onClick={() => router.back()}
      aria-label="Volver a la página anterior"
      className="group fixed bottom-6 left-6 z-[9980] flex items-center gap-2 text-[#888888] hover:text-[#c9a84c] transition-colors duration-300 cursor-pointer"
    >
      <ArrowLeft size={20} strokeWidth={1.5} className="transition-transform duration-300 group-hover:-translate-x-1" />
      <span
        className="text-[11px] tracking-[0.22em] uppercase opacity-60 group-hover:opacity-100 transition-opacity duration-300"
        style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
      >
        Atrás
      </span>
    </button>
  );
}
