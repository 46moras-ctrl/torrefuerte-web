"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SLIDES = [
  { src: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1920&q=80", alt: "Edificio residencial moderno", caption: "Diseño a la medida" },
  { src: "https://images.unsplash.com/photo-1481253127861-534498168948?auto=format&fit=crop&w=1920&q=80", alt: "Fachada arquitectónica contemporánea", caption: "Arquitectura al detalle" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80", alt: "Arquitectura residencial al atardecer", caption: "Espacios que inspiran" },
  { src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1920&q=80", alt: "Sala de apartamento luminosa", caption: "Confort en cada rincón" },
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=80", alt: "Interior moderno de apartamento", caption: "Innovación en cada proyecto" },
  { src: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1920&q=80", alt: "Edificio de apartamentos con balcones", caption: "Vivienda que perdura" },
  { src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80", alt: "Equipo en obra de construcción", caption: "Solidez que trasciende" },
  { src: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1920&q=80", alt: "Sala de estar de apartamento", caption: "Hogares con alma" },
  { src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1920&q=80", alt: "Casa de arquitectura moderna", caption: "Donde la vida sucede" },
];

const DURATION = 3200; // ms por slide
const FADE = 1000;     // ms crossfade

export default function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    timer.current = setTimeout(() => setCurrent((c) => (c + 1) % SLIDES.length), DURATION);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [current]);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#0a0a0a]"
      style={{ height: "100svh" }}
      aria-label="Galería de proyectos"
    >
      {/* Imágenes con crossfade + Ken Burns */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE / 1000, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.055 }}
            transition={{ duration: (DURATION + FADE) / 1000, ease: "linear" }}
          >
            <img
              src={SLIDES[current].src}
              alt={SLIDES[current].alt}
              className="w-full h-full object-cover"
              draggable={false}
              loading={current === 0 ? "eager" : "lazy"}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Overlay para legibilidad de textos */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-[#0a0a0a]/10 to-[#0a0a0a]/40 pointer-events-none z-10" />

      {/* "TORRE FUERTE" — fijo arriba centrado durante todo el slider */}
      <div className="absolute top-6 md:top-7 left-0 right-0 z-20 flex justify-center pointer-events-none">
        <span
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            letterSpacing: "4px",
            color: "#c9a84c",
            textShadow: "0 2px 20px rgba(0,0,0,0.6)",
          }}
        >
          TORRE FUERTE
        </span>
      </div>

      {/* Frase por imagen — esquina inferior izquierda (estilo bamo) */}
      <div className="absolute bottom-16 md:bottom-20 left-6 md:left-16 lg:left-24 z-20 max-w-[80vw] pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.h2
            key={current}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(2rem, 5vw, 4rem)",
              color: "#f5f0e8",
              textShadow: "0 2px 24px rgba(0,0,0,0.7)",
              lineHeight: 1.1,
            }}
          >
            {SLIDES[current].caption}
          </motion.h2>
        </AnimatePresence>
      </div>
    </section>
  );
}
