"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import BigFooter from "@/components/BigFooter";

/* ─── Timeline data ─────────────────────────────────── */
const TIMELINE = [
  {
    year: "2017",
    bg: "17",
    title: "La fundación: una visión clara",
    text: "Nace Constructora Torrefuerte en Copacabana, Antioquia. Con la visión de ofrecer viviendas de calidad a familias que merecen más que cuatro paredes.",
  },
  {
    year: "2018",
    bg: "18",
    title: "Primeros proyectos propios",
    text: "La confianza de nuestros primeros clientes nos impulsa a dar el salto: diseñar y ejecutar nuestros propios proyectos residenciales desde cero.",
  },
  {
    year: "2020",
    bg: "20",
    title: "Crecimiento en tiempos difíciles",
    text: "Mientras el mundo se detuvo, nosotros seguimos construyendo. Completamos nuestro primer edificio multifamiliar.",
  },
  {
    year: "2022",
    bg: "22",
    title: "Expansión territorial",
    text: "Llegamos a Carmen de Viboral con el proyecto Las Violetas: 18 apartamentos que marcaron nuestra presencia fuera de Copacabana.",
  },
  {
    year: "2023",
    bg: "23",
    title: "Proyecto Atlantis",
    text: "15 familias confiaron en nosotros para construir su hogar ideal. Atlantis: diseño contemporáneo con calidad estructural impecable.",
  },
  {
    year: "2025",
    bg: "25",
    title: "Hoy: una promotora en crecimiento",
    text: "Con más de 60 viviendas entregadas y nuevos proyectos en desarrollo, Torre Fuerte se posiciona como una de las más sólidas de Antioquia.",
  },
];

/* Imágenes del slider de la sección Filosofía */
const PHILOSOPHY_IMAGES = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
  "https://images.unsplash.com/photo-1591588582259-e675bd2e6088?w=800&q=80",
];

/* ═══ MORPH TEXT — efecto repulsión de letras al cursor ═══ */
function MorphText({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const positionsRef = useRef<{ x: number; y: number }[]>([]);
  const rafRef = useRef<number>(0);

  /* Recalcular posiciones de caracteres */
  const updatePositions = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    positionsRef.current = charsRef.current.map((el) => {
      if (!el) return { x: 0, y: 0 };
      const r = el.getBoundingClientRect();
      return {
        x: r.left + r.width / 2 - rect.left,
        y: r.top + r.height / 2 - rect.top,
      };
    });
  }, []);

  useEffect(() => {
    updatePositions();
    window.addEventListener("resize", updatePositions);
    return () => window.removeEventListener("resize", updatePositions);
  }, [updatePositions]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = container.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const radius = 140;

        charsRef.current.forEach((el, i) => {
          if (!el) return;
          const pos = positionsRef.current[i];
          if (!pos) return;

          const dx = pos.x - mx;
          const dy = pos.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius) {
            const force = (1 - dist / radius) * 24;
            const angle = Math.atan2(dy, dx);
            gsap.to(el, {
              x: Math.cos(angle) * force,
              y: Math.sin(angle) * force,
              duration: 0.3,
              ease: "power2.out",
              overwrite: true,
            });
          } else {
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: "elastic.out(1, 0.4)",
              overwrite: true,
            });
          }
        });
      });
    };

    const handleMouseLeave = () => {
      charsRef.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.3)",
          overwrite: true,
        });
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* Dividir texto en líneas, luego en caracteres */
  const lines = text.split("\n");
  let globalIdx = 0;

  return (
    <div ref={containerRef} className={`cursor-default select-none ${className}`}>
      {lines.map((line, li) => (
        <div key={li} className="flex flex-wrap justify-center">
          {/* Cada palabra es un bloque que NO se parte a la mitad */}
          {line.split(" ").map((word, wi) => (
            <span
              key={`${li}-${wi}`}
              className="inline-flex whitespace-nowrap"
              style={{ marginRight: "0.28em" }}
            >
              {word.split("").map((char, ci) => {
                const idx = globalIdx++;
                return (
                  <span
                    key={`${li}-${wi}-${ci}`}
                    ref={(el) => {
                      if (el) charsRef.current[idx] = el;
                    }}
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ═══ PHILOSOPHY SLIDER — carrusel automático con crossfade ═══ */
function PhilosophySlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % PHILOSOPHY_IMAGES.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative w-full overflow-hidden bg-[#111]"
      style={{ aspectRatio: "3/4", height: "100%" }}
    >
      {PHILOSOPHY_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Equipo de Torre Fuerte trabajando en obra"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-in-out"
          style={{ opacity: i === index ? 1 : 0 }}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}
    </div>
  );
}

/* ═══ COUNTER — conteo 0 → target al entrar al viewport ═══ */
function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= target) clearInterval(interval);
    }, 180); // 180ms × target ≈ 1.5s hasta 8
    return () => clearInterval(interval);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

/* ═══ TIMELINE SLIDER — un hito a la vez, a pantalla completa ═══ */
function TimelineSlider() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const item = TIMELINE[index];

  const go = useCallback((d: number) => {
    setDir(d);
    setIndex((i) => (i + d + TIMELINE.length) % TIMELINE.length);
  }, []);

  const enterX = dir >= 0 ? 60 : -60;

  return (
    <div className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-16 lg:px-24 py-24">
      {/* Overline */}
      <p
        className="absolute top-24 left-6 md:left-16 lg:left-24"
        style={{
          fontFamily: "var(--font-poiret)",
          fontSize: "12px",
          letterSpacing: "5px",
          color: "#c9a84c",
          textTransform: "uppercase",
        }}
      >
        Nuestra trayectoria
      </p>

      {/* Número gigante de fondo (derecha) */}
      <motion.span
        key={`bg-${index}`}
        className="absolute pointer-events-none select-none"
        style={{
          right: "-3%",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "var(--font-italiana)",
          fontSize: "clamp(18rem, 44vw, 46rem)",
          color: "rgba(255,255,255,0.045)",
          lineHeight: 0.8,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        aria-hidden
      >
        {item.bg}
      </motion.span>

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto">
        {/* Año grande */}
        <motion.p
          key={`year-${index}`}
          initial={{ opacity: 0, x: enterX }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(5rem, 13vw, 12rem)",
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          {item.year}
        </motion.p>

        {/* Línea con marcadores */}
        <div className="relative w-full my-10 md:my-14" style={{ height: "40px" }}>
          <div
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px"
            style={{ background: "rgba(255,255,255,0.15)" }}
          />
          {/* Anillo marcador (izquierda) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 left-0 rounded-full flex items-center justify-center"
            style={{
              width: "40px",
              height: "40px",
              border: "1px solid rgba(255,255,255,0.45)",
              background: "#0a0a0a",
            }}
          >
            <div className="rounded-full" style={{ width: "11px", height: "11px", background: "#ffffff" }} />
          </div>
          {/* Punto (derecha) */}
          <div
            className="absolute top-1/2 -translate-y-1/2 rounded-full"
            style={{ right: "22%", width: "10px", height: "10px", background: "rgba(255,255,255,0.6)" }}
          />
        </div>

        {/* Título + descripción */}
        <motion.div
          key={`txt-${index}`}
          initial={{ opacity: 0, x: enterX }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(1.9rem, 4.5vw, 3.4rem)",
              color: "#ffffff",
              lineHeight: 1.15,
              marginBottom: "24px",
            }}
          >
            {item.title}
          </h3>
          <p
            style={{
              fontFamily: "var(--font-raleway)",
              fontWeight: 300,
              fontSize: "clamp(15px, 1.6vw, 18px)",
              color: "#aaaaaa",
              lineHeight: 1.9,
              maxWidth: "640px",
            }}
          >
            {item.text}
          </p>
        </motion.div>
      </div>

      {/* Controles de navegación (abajo-derecha) */}
      <div className="absolute bottom-16 right-6 md:right-16 lg:right-24 z-20 flex items-center gap-8">
        <span
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "13px",
            letterSpacing: "2px",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          {String(index + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")}
        </span>
        <div className="flex items-center gap-5">
          <button
            onClick={() => go(-1)}
            aria-label="Hito anterior"
            className="text-white/50 hover:text-[#c9a84c] transition-colors duration-200 cursor-pointer"
          >
            <ArrowLeft size={30} strokeWidth={1.2} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Hito siguiente"
            className="text-white/50 hover:text-[#c9a84c] transition-colors duration-200 cursor-pointer"
          >
            <ArrowRight size={30} strokeWidth={1.2} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════ */
/* ═══ PAGE ═════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════ */
export default function Conozcanos() {
  return (
    <main style={{ background: "#0a0a0a" }}>
      {/* ═══ 1. HERO — Full-screen con texto morph ═════ */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 min-h-screen">
        {/* Título con efecto morph */}
        <MorphText
          text={"El arte de construir\nespacios que trascienden"}
          className="mb-10"
        />
        {/* Estilos del título morph */}
        <style jsx global>{`
          .cursor-default span {
            font-family: var(--font-italiana);
            font-size: clamp(3rem, 8.3vw, 7rem);
            color: #ffffff;
            line-height: 1.08;
            letter-spacing: 0.02em;
          }
        `}</style>

        {/* Subtítulo */}
        <ScrollReveal direction="up" delay={0.3}>
          <p
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "clamp(16px, 2.2vw, 22px)",
              color: "#999999",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Diseñamos hogares, entregamos sueños
          </p>
        </ScrollReveal>
      </section>

      {/* ═══ 2. FILOSOFÍA (imagen izq · texto der) ═════ */}
      <section className="min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-20 md:py-24 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-stretch w-full">
          {/* Columna izquierda — slider de imágenes */}
          <ScrollReveal direction="left" className="w-full">
            <div className="w-full h-full min-h-[440px] md:min-h-[620px]">
              <PhilosophySlider />
            </div>
          </ScrollReveal>

          {/* Columna derecha — texto */}
          <div className="flex flex-col justify-center">
            <ScrollReveal direction="up">
              <p
                style={{
                  fontFamily: "var(--font-poiret)",
                  fontSize: "12px",
                  color: "#c9a84c",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                  marginBottom: "20px",
                }}
              >
                Nuestra filosofía
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.1}>
              <h2
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
                  color: "#ffffff",
                  lineHeight: 1.1,
                }}
              >
                Del concepto a la realidad: construcción con propósito
              </h2>
            </ScrollReveal>

            {/* Separador dorado */}
            <ScrollReveal direction="up" delay={0.15}>
              <div
                style={{
                  width: "60px",
                  height: "1px",
                  background: "#c9a84c",
                  margin: "24px 0",
                }}
              />
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <p
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontWeight: 300,
                  fontSize: "clamp(16px, 1.5vw, 18px)",
                  color: "#aaaaaa",
                  lineHeight: 1.9,
                }}
              >
                Especializados en el diseño, construcción y venta de viviendas
                exclusivas, cuidamos cada detalle con precisión técnica y un
                enfoque integral. Desde la primera consulta hasta la entrega de
                llaves, cada proyecto refleja nuestra pasión por la excelencia.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <p
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontStyle: "italic",
                  fontSize: "clamp(22px, 2.4vw, 28px)",
                  color: "#c9a84c",
                  marginTop: "32px",
                  lineHeight: 1.5,
                }}
              >
                &ldquo;Intuición creativa para objetivos claros&rdquo;
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ 3. CIFRA 8+ — full-screen ════════════════ */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6">
        <ScrollReveal direction="up" className="flex flex-col items-center w-full">
          <p
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(10rem, 38vw, 32rem)",
              color: "#c9a84c",
              lineHeight: 0.8,
            }}
          >
            <AnimatedCounter target={8} />+
          </p>
          <p
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "clamp(13px, 1.8vw, 18px)",
              letterSpacing: "6px",
              color: "#c9a84c",
              textTransform: "uppercase",
              marginTop: "32px",
            }}
          >
            Años de pasión por construir
          </p>
        </ScrollReveal>
      </section>

      {/* ═══ 4. TIMELINE — slider a pantalla completa ═══ */}
      <TimelineSlider />

      {/* ═══ 5. FOOTER (igual que el Home) ════════════ */}
      <BigFooter />
    </main>
  );
}
