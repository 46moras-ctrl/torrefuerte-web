"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Props {
  onComplete: () => void;
}

const BUILD_MS = 2200; // construcción ~2.2s
const FADE_MS = 600; // desvanecido antes de entrar al home

export default function IntroSplash({ onComplete }: Props) {
  const [fading, setFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const done = useRef(false);

  // Entra al Home automáticamente (sin pedir click)
  const finish = () => {
    if (done.current) return;
    done.current = true;
    onComplete();
  };

  useEffect(() => {
    const v = videoRef.current;
    // Acelerar la reproducción para que la construcción dure ~BUILD_MS
    const apply = () => {
      if (v && v.duration) {
        v.playbackRate = Math.min(4, Math.max(1, v.duration / (BUILD_MS / 1000)));
      }
    };
    if (v) {
      // iOS/Safari: el autoplay requiere el ATRIBUTO muted + playsinline (React solo
      // pone la propiedad). Los forzamos para que reproduzca en celular.
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
      if (v.readyState >= 1) apply();
      v.addEventListener("loadedmetadata", apply);
      v.play?.().catch(() => {});
    }
    const t1 = setTimeout(() => setFading(true), BUILD_MS);
    const t2 = setTimeout(finish, BUILD_MS + FADE_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      v?.removeEventListener("loadedmetadata", apply);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      key="intro"
      // aria-hidden: es decorativo; el contenido real ya está en el DOM para buscadores
      aria-hidden
      className="fixed inset-0 z-[9999] bg-black flex items-center justify-center select-none overflow-hidden cursor-pointer"
      initial={{ opacity: 1 }}
      animate={{ opacity: fading ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
      onClick={finish}
    >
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
            filter: "brightness(1.1) contrast(1.16)",
          }}
        />

        {/* Parche: oculta la estrella/destello que trae el video original */}
        <div
          className="absolute pointer-events-none"
          style={{ left: "84%", top: "72%", width: "16%", height: "26%", background: "#000" }}
        />

        {/* Parche superior: cubre el halo gris del fondo del video */}
        <div
          className="absolute pointer-events-none"
          style={{ left: 0, top: 0, width: "100%", height: "14%", background: "#000" }}
        />

        {/* Fundido inferior: evita la línea dura entre el dorado y el negro */}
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

      {/* Viñeteado suave */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 64% 66% at 50% 50%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.5) 74%, #000 92%)",
        }}
      />
    </motion.div>
  );
}
