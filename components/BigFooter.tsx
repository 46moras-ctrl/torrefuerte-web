"use client";

import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import GiantReveal from "@/components/GiantReveal";
import TextScramble from "@/components/TextScramble";

/* Cierre grande de página — usado por Home y Conózcanos.
   "TORRE FUERTE" gigante + lema + CTA de contacto + copyright. */
export default function BigFooter() {
  return (
    <>
      {/* Divisor liquid-glass */}
      <div className="relative h-px w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent)",
            backdropFilter: "blur(2px)",
          }}
        />
      </div>

      <footer className="relative bg-[#0a0a0a] pt-20 md:pt-28 pb-12 md:pb-16 overflow-hidden">
        {/* Info de contacto — arriba, horizontal */}
        <ScrollReveal
          direction="up"
          className="flex flex-wrap justify-center gap-x-10 gap-y-3 mb-20 px-6"
        >
          {[
            "Copacabana, Antioquia",
            "+57 301 347 2179",
            "info@torrefuerte.com",
            "Instagram",
            "Facebook",
          ].map((item) => (
            <span
              key={item}
              className="text-[10px] tracking-[0.18em] uppercase"
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                color: "rgba(255,255,255,0.3)",
              }}
            >
              {item}
            </span>
          ))}
        </ScrollReveal>

        {/* Texto protagonista "TORRE FUERTE" — reveal GSAP clip-path izq→der */}
        <div className="px-2 md:px-6 overflow-hidden">
          <GiantReveal
            text="Torre Fuerte"
            className="text-center leading-none mb-6 whitespace-nowrap"
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(3rem, 14vw, 15rem)",
              background: "linear-gradient(135deg, #c9a84c 0%, #e9c176 50%, #a07830 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              color: "transparent",
              letterSpacing: "0.02em",
            }}
          />
        </div>

        <ScrollReveal direction="up" delay={0.2} className="px-6">
          <p
            className="text-center mb-14 tracking-[0.22em] uppercase"
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "clamp(0.85rem, 2vw, 1.2rem)",
              color: "rgba(201,168,76,0.55)",
            }}
          >
            Edificando sueños con firmeza
          </p>
        </ScrollReveal>

        {/* Botón Contacto con scramble */}
        <ScrollReveal direction="up" delay={0.3} className="flex justify-center mb-16">
          <Link
            href="/contacto"
            className="group relative px-12 py-5 border border-[#c9a84c]/50 hover:border-[#c9a84c] transition-all duration-300 overflow-hidden"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            {/* Fondo que se expande en hover */}
            <span
              className="absolute inset-0 bg-[#c9a84c] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              aria-hidden
            />
            <TextScramble
              text="CONTACTO"
              className="relative z-10 tracking-[0.28em] text-[12px] text-[#c9a84c] group-hover:text-[#0a0a0a] transition-colors duration-200"
            />
          </Link>
        </ScrollReveal>

        {/* Copyright */}
        <p
          className="text-center text-[10px] tracking-widest"
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            color: "rgba(255,255,255,0.18)",
          }}
        >
          © {new Date().getFullYear()} Constructora Torrefuerte — Todos los derechos reservados
        </p>
      </footer>
    </>
  );
}
