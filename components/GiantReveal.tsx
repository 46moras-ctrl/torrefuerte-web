"use client";

import { useRef, CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  text: string;
  className?: string;
  style?: CSSProperties;
}

/* Texto gigante que se revela de izquierda a derecha con clip-path al scroll */
export default function GiantReveal({ text, className = "", style }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <h2 ref={ref} className={className} style={style}>
      {text}
    </h2>
  );
}
