"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

const N = PROJECTS.length; // paneles de proyecto (además del intro)

/* Descripción corta: primera frase de la historia del proyecto */
function shortDesc(story: string) {
  const first = story.split(". ")[0];
  return first.endsWith(".") ? first : first + ".";
}

export default function ProyectosPage() {
  const outerRef = useRef<HTMLDivElement>(null);

  // El scroll vertical mueve los paneles horizontalmente
  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${N * 100}vw`]);

  // En celular/tablet: el swipe HORIZONTAL también mueve los paneles
  // (se mapea el arrastre horizontal a scroll vertical, que controla la animación).
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let horizontal = false;

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      startScroll = window.scrollY;
      horizontal = false;
    };
    const onMove = (e: TouchEvent) => {
      const t = e.touches[0];
      const dx = startX - t.clientX; // arrastre a la izquierda → avanza
      const dy = startY - t.clientY;
      if (!horizontal && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
        horizontal = true;
      }
      if (horizontal) {
        e.preventDefault(); // evita el scroll vertical mientras se arrastra en horizontal
        window.scrollTo(0, startScroll + dx * 1.5);
      }
    };
    window.addEventListener("touchstart", onStart, { passive: true });
    window.addEventListener("touchmove", onMove, { passive: false });
    return () => {
      window.removeEventListener("touchstart", onStart);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return (
    <div ref={outerRef} style={{ height: `${(N + 1) * 100}vh` }}>
      {/* Contenedor fijo que ocupa la pantalla mientras los paneles se deslizan */}
      <div
        className="sticky top-0 h-screen w-screen overflow-hidden bg-[#0a0a0a]"
        style={{ isolation: "isolate" }}
      >
        {/* Fila de paneles (intro + proyectos) */}
        <motion.div className="flex h-full" style={{ width: `${(N + 1) * 100}vw`, x }}>
          {/* ── Panel 0: INTRO ── */}
          <section className="flex-shrink-0 w-screen h-full flex flex-col justify-center px-10 md:px-24 bg-[#0a0a0a]">
            <h1
              style={{
                fontFamily: "var(--font-italiana)",
                fontSize: "clamp(2.6rem, 6vw, 6rem)",
                lineHeight: 1.08,
                letterSpacing: "0.01em",
                maxWidth: "18ch",
                background: "linear-gradient(135deg, #c9a84c 0%, #e9c176 50%, #a07830 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
            >
              Proyectos que edifican sueños con firmeza
            </h1>
            <p
              className="mt-8"
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "clamp(15px, 1.5vw, 18px)",
                color: "#9a9a9a",
                lineHeight: 1.9,
                maxWidth: "48ch",
              }}
            >
              Cada obra de Torre Fuerte redefine el espacio: arquitectura sólida,
              diseño atemporal y hogares pensados para perdurar.
            </p>

            {/* Indicador: desliza → */}
            <div className="flex items-center gap-3 mt-12">
              <span
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontWeight: 300,
                  fontSize: "12px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "#e9c176",
                }}
              >
                Desliza
              </span>
              <motion.div
                animate={{ x: [0, 9, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowRight size={22} color="#e9c176" strokeWidth={1.4} />
              </motion.div>
            </div>
          </section>

          {/* ── Paneles de proyecto ── */}
          {PROJECTS.map((p) => (
            <section
              key={p.slug}
              className="flex-shrink-0 w-screen h-full flex flex-col md:flex-row"
            >
              {/* Foto (una por proyecto) */}
              <div className="relative w-full h-1/2 md:h-full md:w-[60%] overflow-hidden">
                <img
                  src={p.card}
                  alt={p.name}
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info */}
              <div className="w-full h-1/2 md:h-full md:w-[40%] bg-[#ece5d8] flex flex-col justify-center px-8 md:px-14">
                <p
                  style={{
                    fontFamily: "var(--font-raleway)",
                    fontWeight: 300,
                    fontSize: "11px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                    color: "#a07830",
                    marginBottom: "18px",
                  }}
                >
                  {p.location}
                </p>
                <h2
                  style={{
                    fontFamily: "var(--font-italiana)",
                    fontSize: "clamp(2rem, 3.6vw, 3.8rem)",
                    color: "#1a1a1a",
                    lineHeight: 1.1,
                  }}
                >
                  {p.name}
                </h2>
                <div style={{ width: "48px", height: "1px", background: "#a07830", margin: "22px 0" }} />
                <p
                  style={{
                    fontFamily: "var(--font-raleway)",
                    fontWeight: 300,
                    fontSize: "clamp(14px, 1.1vw, 15px)",
                    color: "#5a5750",
                    lineHeight: 1.8,
                    maxWidth: "42ch",
                  }}
                >
                  {shortDesc(p.story)}
                </p>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: "var(--font-raleway)",
                    fontWeight: 300,
                    fontSize: "12px",
                    letterSpacing: "1px",
                    color: "#8a8578",
                  }}
                >
                  {p.specs.slice(0, 4).join("  ·  ")}
                </p>

                <Link
                  href={`/proyectos/${p.slug}`}
                  className="group inline-flex items-center gap-3 mt-9 w-fit"
                  style={{ fontFamily: "var(--font-raleway)" }}
                >
                  <span
                    className="px-8 py-3.5 border border-[#1a1a1a]/40 group-hover:border-[#1a1a1a] transition-colors duration-300"
                    style={{
                      fontSize: "11px",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "#1a1a1a",
                    }}
                  >
                    El proyecto
                  </span>
                </Link>
              </div>
            </section>
          ))}
        </motion.div>

        {/* ── "PROYECTOS" fijo con adaptación al fondo (mix-blend) ── */}
        <div
          className="absolute top-5 left-6 md:top-7 md:left-10 z-30 pointer-events-none"
          style={{ mixBlendMode: "difference" }}
        >
          <span
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(20px, 2.6vw, 36px)",
              color: "#ffffff",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Proyectos
          </span>
        </div>

        {/* Indicador de progreso (contador de proyecto) con adaptación al fondo */}
        <div
          className="absolute bottom-6 right-8 z-30 pointer-events-none"
          style={{ mixBlendMode: "difference" }}
        >
          <span
            style={{
              fontFamily: "var(--font-raleway)",
              fontWeight: 300,
              fontSize: "12px",
              letterSpacing: "2px",
              color: "#ffffff",
            }}
          >
            {String(N).padStart(2, "0")} proyectos
          </span>
        </div>
      </div>
    </div>
  );
}
