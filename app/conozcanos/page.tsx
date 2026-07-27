"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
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

/* Imagen de fondo del hero: persona trabajando en un proyecto de arquitectura
   con lápiz (placeholder de Unsplash — reemplazar por foto real). */
const HERO_IMG =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2400&q=80";

/* Imágenes del slider de la sección Filosofía */
const PHILOSOPHY_IMAGES = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80",
  "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80",
  "https://images.unsplash.com/photo-1591588582259-e675bd2e6088?w=800&q=80",
];

/* ═══ HERO FLUID — imagen de fondo + panel de vidrio + transición de scroll ═══ */
function HeroFluid() {
  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 900], [1, 1.14]);
  const bgY = useTransform(scrollY, [0, 900], ["0%", "6%"]);
  const contentOpacity = useTransform(scrollY, [0, 460], [1, 0]);
  const contentY = useTransform(scrollY, [0, 460], [0, -60]);
  const contentBlur = useTransform(scrollY, [0, 460], ["blur(0px)", "blur(6px)"]);
  const cueOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section className="sticky top-0 h-screen w-full overflow-hidden">
      {/* Imagen de fondo con parallax + zoom */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale, y: bgY }}>
        <img
          src={HERO_IMG}
          alt="Arquitectura contemporánea"
          className="w-full h-full object-cover"
          draggable={false}
        />
      </motion.div>

      {/* Velo oscuro para legibilidad */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.32) 45%, rgba(10,10,10,0.88) 100%)",
        }}
      />

      {/* Contenido — panel de vidrio centrado */}
      <motion.div
        className="relative z-10 h-full flex items-center justify-center px-6"
        style={{ opacity: contentOpacity, y: contentY, filter: contentBlur }}
      >
        <div
          className="text-center"
          style={{
            maxWidth: "680px",
            padding: "clamp(40px, 6vw, 68px) clamp(28px, 6vw, 72px)",
            background: "rgba(255,255,255,0.055)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 20px 80px rgba(0,0,0,0.45)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "12px",
              letterSpacing: "5px",
              color: "#e9c176",
              textTransform: "uppercase",
              marginBottom: "22px",
            }}
          >
            Conózcanos
          </p>
          <h1
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(1.9rem, 4vw, 3.4rem)",
              color: "#ffffff",
              lineHeight: 1.18,
              letterSpacing: "0.01em",
            }}
          >
            El arte de construir espacios que trascienden
          </h1>
          <div
            style={{
              width: "56px",
              height: "1px",
              background: "#c9a84c",
              margin: "26px auto",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-poiret)",
              fontSize: "clamp(13px, 1.6vw, 16px)",
              letterSpacing: "3px",
              color: "rgba(245,240,232,0.75)",
              textTransform: "uppercase",
            }}
          >
            Diseñamos hogares, entregamos sueños
          </p>
        </div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ opacity: cueOpacity }}
      >
        <span
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "10px",
            letterSpacing: "3px",
            color: "rgba(255,255,255,0.55)",
            textTransform: "uppercase",
          }}
        >
          Desliza
        </span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} color="rgba(233,193,118,0.8)" strokeWidth={1.4} />
        </motion.div>
      </motion.div>
    </section>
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

/* ═══ FAQ — preguntas frecuentes (acordeón) ═══ */
const FAQS = [
  {
    q: "¿Dónde están ubicados los proyectos?",
    a: "Actualmente construimos en Copacabana y Carmen de Viboral, Antioquia. Cada proyecto se elige por su entorno, conectividad y potencial de valorización.",
  },
  {
    q: "¿Puedo comprar sobre planos?",
    a: "Sí. Vender sobre planos te permite asegurar precio de preventa y un plan de pagos cómodo durante la etapa de construcción, hasta la entrega.",
  },
  {
    q: "¿Qué formas de pago manejan?",
    a: "Cuota inicial diferida durante la obra, crédito hipotecario con entidades aliadas y aplicación de subsidios de vivienda cuando el proyecto lo permite.",
  },
  {
    q: "¿Los apartamentos aplican a subsidio de vivienda?",
    a: "Algunos de nuestros proyectos aplican a subsidios como Mi Casa Ya, según el valor de la vivienda y tu perfil. Te asesoramos para saber si calificas.",
  },
  {
    q: "¿Con qué acabados se entregan?",
    a: "Entregamos con acabados de calidad listos para habitar. Los detalles específicos varían por proyecto y los encuentras en la ficha de cada uno.",
  },
  {
    q: "¿Cómo agendo una visita o asesoría?",
    a: "Escríbenos por WhatsApp desde el botón de contacto: coordinamos una asesoría personalizada y, si quieres, una visita a sala de ventas u obra.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-6 text-left py-6 cursor-pointer group"
      >
        <span
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
            color: open ? "#e9c176" : "#f5f0e8",
            lineHeight: 1.3,
            transition: "color .2s",
          }}
        >
          {q}
        </span>
        <ChevronDown
          size={22}
          className="flex-shrink-0 transition-transform duration-300"
          style={{ color: "#e9c176", transform: open ? "rotate(180deg)" : "none" }}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <p
              className="pb-7 pr-10"
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "15px",
                lineHeight: 1.8,
                color: "#b0aca3",
                maxWidth: "60ch",
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FaqSection() {
  return (
    <section className="px-6 md:px-16 lg:px-24 py-16 md:py-28">
      <div className="max-w-[900px] mx-auto">
        <p
          className="mb-4"
          style={{
            fontFamily: "var(--font-poiret)",
            fontSize: "12px",
            letterSpacing: "5px",
            color: "#c9a84c",
            textTransform: "uppercase",
          }}
        >
          Preguntas frecuentes
        </p>
        <h2
          className="mb-12"
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
            color: "#ffffff",
            lineHeight: 1.1,
          }}
        >
          Resolvemos tus dudas
        </h2>
        <div>
          {FAQS.map((f) => (
            <FaqItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════ */
/* ═══ PAGE ═════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════ */
export default function Conozcanos() {
  return (
    <main style={{ background: "#0a0a0a" }}>
      {/* ═══ 1. HERO — imagen de fondo + panel de vidrio (sticky) ═══ */}
      <HeroFluid />

      {/* El resto del contenido sube por encima del hero al hacer scroll */}
      <div className="relative z-10 bg-[#0a0a0a]">
        {/* ═══ 2. FILOSOFÍA (imagen izq · texto der) ═════ */}
        <section className="md:min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-16 md:py-24 max-w-[1440px] mx-auto">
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
        <section className="min-h-[58vh] md:min-h-screen flex flex-col items-center justify-center px-6 py-16 md:py-0">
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

        {/* ═══ 5. FAQ — preguntas frecuentes ════════════ */}
        <FaqSection />

        {/* ═══ 6. FOOTER (igual que el Home) ════════════ */}
        <BigFooter />
      </div>
    </main>
  );
}
