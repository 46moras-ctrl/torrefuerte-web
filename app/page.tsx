"use client";

import Link from "next/link";
import ImageSlider from "@/components/ImageSlider";
import ScrollReveal from "@/components/ScrollReveal";
import TextScramble from "@/components/TextScramble";
import GiantReveal from "@/components/GiantReveal";

/* ─── Proyectos destacados ─────────────────────────── */
const PROJECTS = [
  {
    name: "Apolo",
    location: "Copacabana, Antioquia",
    badge: "En construcción",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Las Violetas",
    location: "Carmen de Viboral",
    badge: "Residencial",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Atlantis",
    location: "Copacabana, Antioquia",
    badge: "Entregado",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Torre Bonaire",
    location: "Carmen de Viboral",
    badge: "Residencial",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
  },
];

/* ─── Divisor liquid-glass ──────────────────────────── */
function GlassDivider() {
  return (
    <div className="relative h-px w-full my-0">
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
  );
}

/* ─── Home ──────────────────────────────────────────── */
export default function Home() {
  return (
    <>
      {/* ── Contenido del Home (la intro la gestiona IntroProvider) ── */}
      <main>
        {/* ═══ 1. HERO SLIDER ═══════════════════════════ */}
        <ImageSlider />

        {/* ═══ 2. ABOUT (Quiénes Somos) ═════════════════ */}
        <GlassDivider />
        <section className="relative bg-[#0a0a0a] py-24 md:py-32 flex flex-col items-center overflow-hidden gap-12 md:gap-20">
          {/* ARRIBA: párrafo descriptivo */}
          <ScrollReveal direction="up" className="w-full flex justify-center px-6">
            <p
              className="text-center leading-relaxed"
              style={{
                maxWidth: "700px",
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "clamp(0.9rem, 1.6vw, 1.05rem)",
                color: "#aaaaaa",
                letterSpacing: "0.04em",
              }}
            >
              Más de 8 años construyendo con rigor, honestidad y visión en Antioquia. Cada proyecto
              es una promesa cumplida: estructuras que resisten el tiempo y espacios que elevan la
              calidad de vida.
            </p>
          </ScrollReveal>

          {/* CENTRO (protagonista): "TORRE FUERTE" gigante en marquee horizontal */}
          <ScrollReveal direction="none" className="w-full">
            <div className="w-full overflow-hidden" aria-hidden="true">
              <div className="animate-marquee flex" style={{ width: "max-content" }}>
                {[0, 1].map((k) => (
                  <span
                    key={k}
                    style={{
                      fontFamily: "var(--font-italiana)",
                      fontSize: "clamp(90px, 20vw, 420px)",
                      color: "rgba(201,168,76,0.32)",
                      lineHeight: 1.1,
                      whiteSpace: "nowrap",
                    }}
                  >
                    TORRE&nbsp;FUERTE&nbsp;&nbsp;TORRE&nbsp;FUERTE&nbsp;&nbsp;
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ABAJO: botón */}
          <ScrollReveal direction="up" className="px-6">
            <Link
              href="/conozcanos"
              className="group relative px-10 py-4 border border-[#c9a84c] text-[#c9a84c] tracking-[0.22em] uppercase text-[11px] transition-all duration-300 hover:bg-[#c9a84c] hover:text-[#0a0a0a] overflow-hidden"
              style={{ fontFamily: "var(--font-raleway)", fontWeight: 400 }}
            >
              <span className="relative z-10">Quiénes somos</span>
            </Link>
          </ScrollReveal>
        </section>

        {/* ═══ 3. PROYECTOS ═════════════════════════════ */}
        <GlassDivider />
        <section className="bg-[#0a0a0a] py-24 md:py-36 overflow-hidden">
          <div className="px-6 md:px-16 lg:px-24 max-w-[1440px] mx-auto">
            <ScrollReveal direction="up">
              <h2
                className="mb-20 md:mb-28"
                style={{
                  fontFamily: "var(--font-italiana)",
                  fontSize: "clamp(2.8rem, 7vw, 6rem)",
                  color: "rgba(255,255,255,0.88)",
                  letterSpacing: "0.06em",
                }}
              >
                Proyectos Destacados
              </h2>
            </ScrollReveal>

            <div className="flex flex-col gap-20 md:gap-32">
              {PROJECTS.map((p, i) => {
                const isOdd = i % 2 !== 0;
                return (
                  <div
                    key={p.name}
                    className={`flex flex-col ${isOdd ? "md:flex-row-reverse" : "md:flex-row"} gap-8 md:gap-12 items-center`}
                  >
                    {/* Imagen con parallax sutil y hover */}
                    <ScrollReveal
                      direction={isOdd ? "right" : "left"}
                      delay={0}
                      className="w-full md:w-3/5 flex-shrink-0"
                    >
                      <div className="group relative overflow-hidden aspect-[16/10]">
                        <img
                          src={p.img}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          loading="lazy"
                          draggable={false}
                        />
                        {/* Overlay en hover */}
                        <div className="absolute inset-0 bg-[#0a0a0a]/0 group-hover:bg-[#0a0a0a]/50 transition-colors duration-300 flex items-center justify-center">
                          <span
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center px-4"
                            style={{
                              fontFamily: "var(--font-italiana)",
                              fontSize: "clamp(1.8rem, 4vw, 3rem)",
                            }}
                          >
                            {p.name}
                          </span>
                        </div>
                        {/* Badge */}
                        <div
                          className="absolute top-5 left-5 px-3 py-1 text-[10px] tracking-[0.18em] uppercase"
                          style={{
                            fontFamily: "var(--font-raleway)",
                            border: "1px solid rgba(201,168,76,0.45)",
                            color: "#c9a84c",
                            background: "rgba(10,10,10,0.6)",
                            backdropFilter: "blur(6px)",
                          }}
                        >
                          {p.badge}
                        </div>
                      </div>
                    </ScrollReveal>

                    {/* Texto del proyecto */}
                    <ScrollReveal
                      direction={isOdd ? "left" : "right"}
                      delay={0.18}
                      className="w-full md:w-2/5"
                    >
                      <p
                        className="mb-3 tracking-[0.2em] uppercase text-[10px]"
                        style={{ color: "#c9a84c", fontFamily: "var(--font-raleway)", fontWeight: 300 }}
                      >
                        {p.location}
                      </p>
                      <h3
                        className="text-white/90 mb-5"
                        style={{
                          fontFamily: "var(--font-italiana)",
                          fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                        }}
                      >
                        {p.name}
                      </h3>
                      <div className="w-10 h-px mb-6" style={{ background: "#c9a84c", opacity: 0.5 }} />
                      <Link
                        href="/proyectos"
                        className="text-[11px] tracking-[0.2em] uppercase text-[#c9a84c]/60 hover:text-[#c9a84c] transition-colors"
                        style={{ fontFamily: "var(--font-raleway)" }}
                      >
                        Ver proyecto →
                      </Link>
                    </ScrollReveal>
                  </div>
                );
              })}
            </div>

            {/* CTA ver todos */}
            <ScrollReveal direction="up" delay={0.1} className="mt-20 md:mt-28 flex justify-center">
              <Link
                href="/proyectos"
                className="px-10 py-4 border border-[#c9a84c]/40 text-[#c9a84c]/70 tracking-[0.2em] uppercase text-[11px] hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-300"
                style={{ fontFamily: "var(--font-raleway)" }}
              >
                Ver todos los proyectos
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* ═══ 4. FOOTER-HOME: "TORRE FUERTE" gigante ══ */}
        <GlassDivider />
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
      </main>
    </>
  );
}
