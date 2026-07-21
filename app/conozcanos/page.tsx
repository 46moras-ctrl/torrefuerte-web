"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import ScrollReveal from "@/components/ScrollReveal";
import GiantReveal from "@/components/GiantReveal";
import TextScramble from "@/components/TextScramble";

gsap.registerPlugin(ScrollTrigger);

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

const TEAM_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80",
    alt: "Equipo de Torre Fuerte en obra",
  },
  {
    src: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
    alt: "Profesionales revisando planos de construcción",
  },
  {
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=600&q=80",
    alt: "Reunión profesional del equipo Torre Fuerte",
  },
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
        const radius = 120;

        charsRef.current.forEach((el, i) => {
          if (!el) return;
          const pos = positionsRef.current[i];
          if (!pos) return;

          const dx = pos.x - mx;
          const dy = pos.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radius) {
            const force = (1 - dist / radius) * 20;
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
          {line.split("").map((char, ci) => {
            const idx = globalIdx++;
            return (
              <span
                key={`${li}-${ci}`}
                ref={(el) => {
                  if (el) charsRef.current[idx] = el;
                }}
                className="inline-block will-change-transform"
                style={{ whiteSpace: char === " " ? "pre" : undefined }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/* ═══ COUNTER — animación 0 → target ═══ */
function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useSpring(count, { stiffness: 40, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) {
      animate(count, target, { duration: 2, ease: "easeOut" });
    }
  }, [inView, count, target]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      setDisplay(Math.round(v));
    });
    return unsubscribe;
  }, [rounded]);

  return <span ref={ref}>{display}</span>;
}

/* ═══ PARALLAX IMAGE con slide-in ═══ */
function SlideInImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden w-full"
      style={{ aspectRatio: "4/5" }}
      initial={{ opacity: 0, x: 120 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={scrollRef} className="absolute inset-0 overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y }}
          loading="lazy"
          draggable={false}
        />
      </div>
    </motion.div>
  );
}

/* ═══ TEAM IMAGE con parallax y stagger ═══ */
function TeamImage({ src, alt, delay }: { src: string; alt: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden"
      style={{ aspectRatio: "3/2" }}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={imgRef} className="absolute inset-0 overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ y }}
          loading="lazy"
          draggable={false}
        />
      </div>
    </motion.div>
  );
}

/* ═══ HORIZONTAL TIMELINE ═══ */
function HorizontalTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  /* Animar la línea y los items al scroll */
  useGSAP(
    () => {
      if (!trackRef.current) return;

      /* Línea se dibuja de izq a der */
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 80%",
              end: "bottom 60%",
              scrub: 0.5,
            },
          }
        );
      }

      /* Cada milestone aparece al scroll */
      const items = trackRef.current.querySelectorAll(".tl-milestone");
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
            delay: i * 0.1,
          }
        );
      });
    },
    { scope: trackRef }
  );

  return (
    <div ref={trackRef} className="relative w-full overflow-x-auto no-scrollbar">
      {/* Scrollable track */}
      <div
        className="relative flex items-start"
        style={{
          minWidth: `${TIMELINE.length * 320}px`,
          paddingTop: "40px",
          paddingBottom: "60px",
        }}
      >
        {/* Línea horizontal */}
        <div
          ref={lineRef}
          className="absolute left-0 right-0"
          style={{
            top: "140px",
            height: "1px",
            background: "rgba(201,168,76,0.35)",
            transformOrigin: "left",
          }}
        />

        {/* Milestones */}
        {TIMELINE.map((item, i) => {
          const isLast = i === TIMELINE.length - 1;
          return (
            <div
              key={item.year}
              className="tl-milestone relative flex-shrink-0 flex flex-col items-start"
              style={{ width: "320px", paddingLeft: "40px", paddingRight: "40px" }}
            >
              {/* Número de fondo grande */}
              <span
                className="absolute pointer-events-none select-none"
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontSize: "clamp(160px, 18vw, 240px)",
                  color: "rgba(255,255,255,0.04)",
                  lineHeight: 0.85,
                  top: "-10px",
                  right: "0px",
                  zIndex: 0,
                }}
                aria-hidden
              >
                {item.bg}
              </span>

              {/* Año */}
              <p
                className="relative z-10"
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontSize: "clamp(32px, 4vw, 48px)",
                  color: "#c9a84c",
                  lineHeight: 1.1,
                  marginBottom: "20px",
                }}
              >
                {item.year}
              </p>

              {/* Dot en la línea */}
              <div className="relative z-10 mb-5" style={{ height: "24px" }}>
                <div
                  className="absolute left-0"
                  style={{
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "14px",
                    height: "14px",
                    borderRadius: "50%",
                    border: "2px solid #c9a84c",
                    background: isLast ? "#c9a84c" : "transparent",
                  }}
                >
                  {/* Inner dot */}
                  <div
                    className="absolute"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "4px",
                      height: "4px",
                      borderRadius: "50%",
                      background: "#ffffff",
                    }}
                  />
                </div>
              </div>

              {/* Título */}
              <p
                className="relative z-10"
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontSize: "18px",
                  color: "#ffffff",
                  lineHeight: 1.4,
                  marginBottom: "10px",
                }}
              >
                {item.title}
              </p>

              {/* Descripción */}
              <p
                className="relative z-10"
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontWeight: 300,
                  fontSize: "13px",
                  color: "#888888",
                  lineHeight: 1.7,
                  maxWidth: "260px",
                }}
              >
                {item.text}
              </p>
            </div>
          );
        })}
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
          className="mb-6"
        />
        {/* Aplicar estilos vía CSS al contenedor MorphText — se hereda */}
        <style jsx global>{`
          .cursor-default span {
            font-family: var(--font-italiana);
            font-size: clamp(2.8rem, 7vw, 6.5rem);
            color: #ffffff;
            line-height: 1.1;
            letter-spacing: 0.02em;
          }
        `}</style>

        {/* Subtítulo sutil */}
        <ScrollReveal direction="up" delay={0.3}>
          <p
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "16px",
              color: "#888888",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Diseñamos hogares, entregamos sueños
          </p>
        </ScrollReveal>
      </section>

      {/* ═══ 2. FILOSOFÍA (2 columnas) ═════════════════ */}
      <section className="px-6 md:px-16 lg:px-24 py-20 md:py-28 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Columna izquierda — Texto */}
          <div>
            <ScrollReveal direction="up">
              <p
                style={{
                  fontFamily: "var(--font-poiret)",
                  fontSize: "12px",
                  color: "#c9a84c",
                  letterSpacing: "3px",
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
                  fontSize: "28px",
                  color: "#ffffff",
                  lineHeight: 1.3,
                  marginBottom: "24px",
                }}
              >
                Del concepto a la realidad: construcción con propósito
              </h2>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.2}>
              <p
                style={{
                  fontFamily: "var(--font-raleway)",
                  fontWeight: 300,
                  fontSize: "15px",
                  color: "#aaaaaa",
                  lineHeight: 1.8,
                }}
              >
                Especializados en el diseño, construcción y venta de viviendas
                exclusivas, cuidamos cada detalle con precisión técnica y un
                enfoque integral. Desde la primera consulta hasta la entrega de
                llaves, cada proyecto refleja nuestra pasión por la excelencia y
                nuestro compromiso con quienes confían en nosotros.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.3}>
              <p
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontStyle: "italic",
                  fontSize: "20px",
                  color: "#c9a84c",
                  marginTop: "24px",
                  lineHeight: 1.5,
                }}
              >
                &ldquo;Intuición creativa para objetivos claros&rdquo;
              </p>
            </ScrollReveal>
          </div>

          {/* Columna derecha — Imagen con slide-in desde la derecha */}
          <SlideInImage
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
            alt="Equipo de profesionales en sitio de construcción"
          />
        </div>
      </section>

      {/* ═══ 3. CIFRA 8+ — 3 columnas ═════════════════ */}
      <section className="py-28 md:py-36 px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-12 items-center">
          {/* Texto izquierdo */}
          <ScrollReveal direction="left" className="flex items-center justify-end">
            <p
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "15px",
                color: "#888888",
                lineHeight: 1.8,
                maxWidth: "340px",
                textAlign: "right",
              }}
            >
              En más de 8 años, hemos redefinido el concepto de hogar en
              Antioquia, creando espacios que combinan diseño y solidez
              estructural.
            </p>
          </ScrollReveal>

          {/* Número central gigante */}
          <ScrollReveal direction="up" className="flex flex-col items-center">
            <p
              style={{
                fontFamily: "var(--font-italiana)",
                fontSize: "clamp(8rem, 22vw, 18rem)",
                color: "#c9a84c",
                lineHeight: 0.85,
              }}
            >
              <AnimatedCounter target={8} />
            </p>
            <p
              style={{
                fontFamily: "var(--font-poiret)",
                fontSize: "11px",
                letterSpacing: "4px",
                color: "rgba(255,255,255,0.4)",
                textTransform: "uppercase",
                marginTop: "12px",
              }}
            >
              Años de pasión por construir
            </p>
          </ScrollReveal>

          {/* Texto derecho */}
          <ScrollReveal direction="right" className="flex items-center">
            <p
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "15px",
                color: "#888888",
                lineHeight: 1.8,
                maxWidth: "340px",
                textAlign: "left",
              }}
            >
              Gracias a la calidad, innovación y dedicación total a nuestros
              clientes, seguimos construyendo un legado en cada proyecto.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ 4. TIMELINE HORIZONTAL ═══════════════════ */}
      <section className="py-20 md:py-28">
        <HorizontalTimeline />
      </section>

      {/* ═══ 5. EQUIPO ════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
        <ScrollReveal direction="up" className="text-center mb-8">
          <h2
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "28px",
              color: "#ffffff",
              lineHeight: 1.3,
            }}
          >
            Artesanos locales, maestría antioqueña
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1} className="text-center mb-16 flex justify-center">
          <p
            style={{
              fontFamily: "var(--font-raleway)",
              fontWeight: 300,
              fontSize: "15px",
              color: "#aaaaaa",
              maxWidth: "700px",
              lineHeight: 1.7,
            }}
          >
            Somos un equipo de arquitectos, ingenieros civiles, diseñadores y
            maestros de obra respaldados por los mejores profesionales de
            Antioquia. Unimos creatividad y rigor técnico para garantizar en cada
            proyecto un servicio completo y de altísima calidad.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {TEAM_IMAGES.map((img, i) => (
            <TeamImage
              key={img.src}
              src={img.src}
              alt={img.alt}
              delay={i * 0.15}
            />
          ))}
        </div>
      </section>

      {/* ═══ 6. FOOTER — igual que Home ═══════════════ */}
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
        {/* Info de contacto */}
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

        {/* TORRE FUERTE gigante */}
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

        {/* Botón Contacto */}
        <ScrollReveal direction="up" delay={0.3} className="flex justify-center mb-16">
          <Link
            href="/contacto"
            className="group relative px-12 py-5 border border-[#c9a84c]/50 hover:border-[#c9a84c] transition-all duration-300 overflow-hidden"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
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
    </main>
  );
}
