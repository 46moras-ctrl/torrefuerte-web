"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete: () => void;
}

type Phase = "building" | "fading" | "text";

const BUILD_MS = 2200; // construcción ~2.2s (video acelerado); intro total < 3s

export default function IntroSplash({ onComplete }: Props) {
  const [phase, setPhase] = useState<Phase>("building");
  const videoRef = useRef<HTMLVideoElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    // Acelerar la reproducción para que la construcción dure ~3s
    const apply = () => {
      if (v && v.duration) {
        v.playbackRate = Math.min(4, Math.max(1, v.duration / (BUILD_MS / 1000)));
      }
    };
    if (v) {
      if (v.readyState >= 1) apply();
      v.addEventListener("loadedmetadata", apply);
      v.play?.().catch(() => {});
    }
    // Pequeño hold al completarse, luego fade y textos
    const t1 = setTimeout(() => setPhase("fading"), BUILD_MS + 150);
    const t2 = setTimeout(() => setPhase("text"), BUILD_MS + 600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      v?.removeEventListener("loadedmetadata", apply);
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
      className="fixed inset-0 z-[9999] bg-black cursor-pointer flex flex-col items-center justify-center select-none overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.85, ease: "easeInOut" }}
      onClick={handleClick}
    >
      {/* ─── Video: construcción del edificio ─── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center bg-black"
        animate={{ opacity: phase === "building" ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* mix-blend-mode: screen sobre negro → el fondo oscuro del video desaparece
            y solo queda lo brillante: el edificio dorado */}
        <div className="relative" style={{ width: "min(760px, 82vw)" }}>
          <video
            ref={videoRef}
            src="/inicio-web.mp4"
            autoPlay
            muted
            playsInline
            preload="auto"
            className="object-contain w-full"
            style={{
              maxHeight: "68vh",
              mixBlendMode: "screen",
              // Aplasta los grises tenues del fondo sin apagar el dorado
              filter: "brightness(1.1) contrast(1.16)",
            }}
          />

          {/* Parche: oculta la estrella/destello que trae el video original (esquina inf-der) */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: "84%",
              top: "72%",
              width: "16%",
              height: "26%",
              background: "#000",
            }}
          />

          {/* Parche superior: cubre el halo gris del fondo del video (encima del techo) */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: 0,
              top: 0,
              width: "100%",
              height: "14%",
              background: "#000",
            }}
          />

          {/* Fundido inferior: apaga el resplandor del piso antes del borde del video
              (evita la línea dura entre el dorado y el negro de la página) */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: 0,
              right: 0,
              bottom: 0,
              height: "26%",
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 55%, #000 88%)",
            }}
          />
        </div>

        {/* Viñeteado suave: limpia cualquier resto tenue del fondo del video */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 64% 66% at 50% 50%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.5) 74%, #000 92%)",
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
