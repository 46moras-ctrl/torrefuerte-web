"use client";

import { useRef, useCallback } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

interface Props {
  text: string;
  className?: string;
}

export default function TextScramble({ text, className = "" }: Props) {
  const ref = useRef<HTMLElement>(null);
  const animRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const scramble = useCallback(() => {
    if (!ref.current) return;
    if (animRef.current) clearInterval(animRef.current);
    const el = ref.current;
    let iteration = 0;

    animRef.current = setInterval(() => {
      el.textContent = text
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < Math.floor(iteration)) return text[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      iteration += 0.35;

      if (iteration >= text.length) {
        clearInterval(animRef.current!);
        el.textContent = text;
      }
    }, 28);
  }, [text]);

  const reset = useCallback(() => {
    if (!ref.current) return;
    if (animRef.current) clearInterval(animRef.current);
    ref.current.textContent = text;
  }, [text]);

  return (
    <span
      ref={ref}
      className={className}
      onMouseEnter={scramble}
      onMouseLeave={reset}
    >
      {text}
    </span>
  );
}
