"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

type Phase = "building" | "fading" | "text";

/* El edificio 3D original se ensambla por "pisos" (franjas horizontales) que
   caen y se apilan; al asentarse se funde la imagen completa y continua encima
   para que el resultado quede perfecto, sin marcas de los recortes. */
const BANDS = 8;
const ASSEMBLE_MS = 1250; // cuándo empieza a fundirse la imagen final (ms)
const IMG_W = 497;
const IMG_H = 696;

export default function IntroSplash({ onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>("building");
  const done = useRef(false);

  useEffect(() => {
    // 0–1.8s: el edificio se compone franja por franja · 1.8–2.8s: pausa · 2.8s: fade · 3.4s: textos
    const t1 = setTimeout(() => setPhase("fading"), 2800);
    const t2 = setTimeout(() => setPhase("text"), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  function handleClick() {
    if (done.current) return;
    done.current = true;
    onComplete();
  }

  return (
    <motion.div
      key="intro"
      className="fixed inset-0 z-[9999] bg-[#0a0a0a] cursor-pointer flex flex-col items-center justify-center select-none overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: "easeInOut" }}
      onClick={handleClick}
    >
      {/* ─── Edificio 3D compuesto por franjas que caen y se apilan ─── */}
      <motion.div
        className="relative flex-shrink-0"
        style={{ width: "min(240px, 62vw)" }}
        animate={{ opacity: phase === "building" ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Resplandor dorado detrás */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "160%",
            height: "150%",
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.16) 0%, transparent 65%)",
            filter: "blur(14px)",
          }}
        />

        {/* Torre: franjas (pisos) que caen y se apilan + imagen final continua */}
        <div
          className="relative"
          style={{ width: "100%", aspectRatio: `${IMG_W} / ${IMG_H}` }}
        >
          {/* Franjas del ensamblaje (visibles solo mientras caen) */}
          <div className="absolute inset-0 flex flex-col">
            {Array.from({ length: BANDS }).map((_, i) => {
              const fromBottom = BANDS - 1 - i; // 0 = piso más bajo → cae primero
              const sign = i % 2 === 0 ? -1 : 1;
              const startX = sign * (14 + ((i * 5) % 12));
              const startRot = sign * (2 + (i % 2) * 2);
              return (
                <motion.div
                  key={i}
                  style={{
                    flex: 1,
                    backgroundImage: "url(/edificio-3d.png)",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: `100% ${BANDS * 100}%`,
                    backgroundPosition: `50% ${(i / (BANDS - 1)) * 100}%`,
                    willChange: "transform",
                  }}
                  initial={{ y: -460, x: startX, rotate: startRot, opacity: 0 }}
                  animate={{ y: 0, x: 0, rotate: 0, opacity: 1 }}
                  transition={{
                    delay: fromBottom * 0.12,
                    duration: 0.55,
                    ease: [0.34, 1.25, 0.5, 1],
                  }}
                />
              );
            })}
          </div>

          {/* Imagen completa y continua: se funde encima al asentarse → sin costuras */}
          <motion.img
            src="/edificio-3d.png"
            alt="Edificio Torre Fuerte"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: ASSEMBLE_MS / 1000, duration: 0.6, ease: "easeInOut" }}
          />
        </div>

        {/* Reflejo tenue bajo el edificio */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            bottom: "-7%",
            width: "70%",
            height: "10%",
            background:
              "radial-gradient(ellipse at center, rgba(201,168,76,0.16) 0%, transparent 70%)",
            filter: "blur(6px)",
          }}
        />
      </motion.div>

      {/* ─── Fase texto: pantalla negra con dos frases ─── */}
      <AnimatePresence>
        {phase === "text" && (
          <>
            <motion.p
              key="line1"
              className="absolute inset-0 flex items-center justify-center text-center px-8"
              style={{
                fontFamily: "var(--font-poiret)",
                fontSize: "clamp(1.3rem, 4vw, 2.4rem)",
                letterSpacing: "0.16em",
                color: "#c9a84c",
                textTransform: "uppercase",
              }}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              Click para ir a Torre Fuerte
            </motion.p>

            <motion.p
              key="line2"
              className="absolute bottom-12 left-0 right-0 text-center px-8"
              style={{
                fontFamily: "var(--font-raleway)",
                fontWeight: 300,
                fontSize: "clamp(0.72rem, 1.7vw, 0.9rem)",
                letterSpacing: "0.22em",
                color: "rgba(245,240,232,0.55)",
                textTransform: "uppercase",
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
            >
              Edifica tus sueños con nosotros
            </motion.p>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
