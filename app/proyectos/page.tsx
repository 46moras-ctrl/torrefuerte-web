"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface Card {
  slug: string;
  name: string;
  location: string;
  details: string;
  images: [string, string, string]; // 3 imágenes horizontales del proyecto
}

const CARDS: Card[] = [
  {
    slug: "las-violetas",
    name: "Edificio Las Violetas",
    location: "Carmen de Viboral, Antioquia",
    details: "6 pisos · 18 apartamentos",
    images: [
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=520&fit=crop&q=80",
    ],
  },
  {
    slug: "atlantis",
    name: "Proyecto Atlantis",
    location: "Barrio Mojón, Copacabana",
    details: "6 pisos · 15 apartamentos",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522771739644-6d77b34e87b3?w=800&h=520&fit=crop&q=80",
    ],
  },
  {
    slug: "apartamento-85",
    name: "Apartamento 85m²",
    location: "Copacabana, Antioquia",
    details: "85m² · 3 habitaciones · 2 balcones",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=520&fit=crop&q=80",
    ],
  },
  {
    slug: "carmen-de-viboral",
    name: "Proyecto Carmen de Viboral",
    location: "Carmen de Viboral, Antioquia",
    details: "6 pisos · 14 unidades",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1522771739644-6d77b34e87b3?w=800&h=520&fit=crop&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=520&fit=crop&q=80",
    ],
  },
];

const WHEEL_MULT = 3; // rapidez del scroll horizontal

export default function ProyectosPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Desktop: rueda vertical → scroll horizontal (rápido). Móvil: scroll vertical normal.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const handleWheel = (e: WheelEvent) => {
      if (!window.matchMedia("(min-width: 768px)").matches) return;
      e.preventDefault();
      container.scrollLeft += (e.deltaY + e.deltaX) * WHEEL_MULT;
    };
    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <main className="bg-white w-full min-h-screen flex flex-col md:fixed md:inset-0 md:h-screen md:w-screen md:overflow-hidden">
      {/* ── FRANJA SUPERIOR: "PROYECTOS" en marquee horizontal ── */}
      <header
        className="flex-shrink-0 relative overflow-hidden min-h-[150px] flex items-center"
        aria-label="Proyectos"
      >
        <div className="animate-marquee flex" style={{ width: "max-content" }} aria-hidden="true">
          {[0, 1].map((k) => (
            <span
              key={k}
              style={{
                fontFamily: "var(--font-italiana)",
                fontSize: "clamp(60px, 11vw, 130px)",
                color: "rgba(26,26,26,0.14)",
                lineHeight: 1.1,
                whiteSpace: "nowrap",
              }}
            >
              PROYECTOS&nbsp;&nbsp;PROYECTOS&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </header>

      {/* ── FRANJA CENTRAL: carrusel horizontal ── */}
      <div
        ref={containerRef}
        className="no-scrollbar flex-1 flex flex-col md:flex-row md:items-center gap-10 md:gap-12 px-6 md:px-16 py-2 md:py-0 md:overflow-x-auto md:overflow-y-hidden"
      >
        {CARDS.map((card, i) => (
          <motion.div
            key={card.slug}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
            className="w-full aspect-[3/2] md:aspect-auto md:w-[680px] md:min-w-[560px] md:max-w-[720px] md:shrink-0 md:h-[70%]"
          >
            {/* Grilla 2×2: 3 imágenes horizontales (links) + texto abajo-derecha, sin recuadro */}
            <div className="grid grid-cols-2 grid-rows-2 gap-3 md:gap-4 h-full">
              {card.images.map((src, ii) => (
                <Link
                  key={ii}
                  href={`/proyectos/${card.slug}`}
                  aria-label={`Ver ${card.name}`}
                  className="group/cell relative overflow-hidden bg-[#f2f2f2] cursor-pointer"
                >
                  <img
                    src={src}
                    alt={card.name}
                    draggable={false}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover/cell:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover/cell:bg-black/15 transition-colors duration-300" />
                </Link>
              ))}

              {/* Celda de texto (abajo-derecha) */}
              <div className="flex flex-col justify-center px-2 md:px-3">
                <h2
                  style={{
                    fontFamily: "var(--font-italiana)",
                    fontSize: "clamp(1rem, 1.5vw, 1.35rem)",
                    color: "#1a1a1a",
                    lineHeight: 1.15,
                  }}
                >
                  {card.name}
                </h2>
                <p
                  className="mt-1.5"
                  style={{
                    fontFamily: "var(--font-raleway)",
                    fontWeight: 300,
                    fontSize: "12px",
                    color: "#9a8f80",
                    letterSpacing: "1px",
                  }}
                >
                  {card.location}
                </p>
                <p
                  className="mt-2"
                  style={{
                    fontFamily: "var(--font-raleway)",
                    fontWeight: 300,
                    fontSize: "12px",
                    color: "#6a6a6a",
                    letterSpacing: "0.5px",
                  }}
                >
                  {card.details}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── FRANJA INFERIOR: solo CONTÁCTANOS ── */}
      <footer className="flex-shrink-0 text-center pt-4 pb-8">
        <Link
          href="/contacto"
          className="group relative inline-block"
          style={{
            fontFamily: "var(--font-raleway)",
            fontSize: "13px",
            letterSpacing: "3px",
            color: "#1a1a1a",
          }}
        >
          <span className="transition-colors duration-300 group-hover:text-[#c9a84c]">
            CONTÁCTANOS
          </span>
          <span className="absolute left-0 -bottom-1 h-px w-full bg-[#c9a84c] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
        </Link>
      </footer>
    </main>
  );
}
