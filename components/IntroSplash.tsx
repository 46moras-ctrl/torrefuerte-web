"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

type Phase = "building" | "fading" | "text";

export default function IntroSplash({ onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>("building");
  const [shine, setShine] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    // 0–2s: edificio se revela · 2–2.8s: pausa · 2.8s: fade-out · 3.4s: textos
    const tShine = setTimeout(() => setShine(true), 2050);
    const t1 = setTimeout(() => setPhase("fading"), 2800);
    const t2 = setTimeout(() => setPhase("text"), 3400);
    return () => { clearTimeout(tShine); clearTimeout(t1); clearTimeout(t2); };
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
      {/* ─── Edificio 3D (se revela de abajo hacia arriba) ─── */}
      <motion.div
        className="relative flex-shrink-0"
        style={{ width: "min(300px, 62vw)" }}
        animate={{ opacity: phase === "building" ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* Resplandor dorado detrás */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            width: "150%",
            height: "150%",
            background: "radial-gradient(ellipse at center, rgba(201,168,76,0.16) 0%, transparent 65%)",
            filter: "blur(12px)",
          }}
        />

        {/* Contenedor con revelado clip-path (2s) */}
        <motion.div
          className="relative overflow-hidden"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
        >
          <img
            src="/edificio-3d.png"
            alt="Edificio Torre Fuerte"
            className="w-full h-auto object-contain block"
            draggable={false}
          />

          {/* Shine: barrido de luz una vez completado el revelado */}
          <AnimatePresence>
            {shine && (
              <motion.div
                key="shine"
                className="absolute inset-0 pointer-events-none"
                initial={{ x: "-120%", opacity: 0.65 }}
                animate={{ x: "220%", opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                style={{
                  background:
                    "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.28) 50%, transparent 60%)",
                  width: "55%",
                }}
              />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Reflejo tenue bajo el edificio */}
        <div
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            bottom: "-6%",
            width: "70%",
            height: "10%",
            background: "radial-gradient(ellipse at center, rgba(201,168,76,0.14) 0%, transparent 70%)",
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
              Click para edificar tus sueños a tu medida
            </motion.p>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
