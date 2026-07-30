"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { isoRaw, type Seg } from "@/lib/iso";

const STROKE = "#f5f0e8";

/* Boceto isométrico 3D que se dibuja trazo a trazo, por etapas, atado al scroll.
   - progress: MotionValue externo (opcional). Si no, usa el scroll de su propio contenedor.
   - range: sub-rango del progreso [a,b] donde ocurre todo el dibujado.
   - stageCount: cuántas etapas (máx 8). Cada etapa se reparte dentro de range. */
export default function IsoWireframe({
  segments,
  stageCount,
  opacity = 0.13,
  className = "",
  progress: progressProp,
  range = [0, 1],
  strokeWidth = 1.1,
  svgClassName = "w-[135%] md:w-[92%] max-w-[1100px] h-auto",
}: {
  segments: Seg[];
  stageCount: number;
  opacity?: number;
  className?: string;
  progress?: MotionValue<number>;
  range?: [number, number];
  strokeWidth?: number;
  svgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(m.matches);
    const on = () => setReduced(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);

  const own = useScroll({ target: ref, offset: ["start end", "end start"] });
  const progress = progressProp ?? own.scrollYProgress;

  const [a, b] = range;
  const span = b - a;
  const n = Math.max(1, stageCount);
  const rng = (i: number): [number, number] => {
    const lo = a + (Math.min(i, n) / n) * span;
    const hi = a + (Math.min(i + 1, n) / n) * span;
    return [lo, hi <= lo ? lo + 0.0001 : hi];
  };

  // 8 etapas fijas (número de hooks estable); solo se usan las primeras `stageCount`.
  const s0 = useTransform(progress, rng(0), [0, 1]);
  const s1 = useTransform(progress, rng(1), [0, 1]);
  const s2 = useTransform(progress, rng(2), [0, 1]);
  const s3 = useTransform(progress, rng(3), [0, 1]);
  const s4 = useTransform(progress, rng(4), [0, 1]);
  const s5 = useTransform(progress, rng(5), [0, 1]);
  const s6 = useTransform(progress, rng(6), [0, 1]);
  const s7 = useTransform(progress, rng(7), [0, 1]);
  const stages = [s0, s1, s2, s3, s4, s5, s6, s7];

  const { paths, viewBox } = useMemo(() => {
    const proj = segments.map((s) => ({ stage: s.stage, pts: s.pts.map(isoRaw) }));
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    proj.forEach((s) =>
      s.pts.forEach(([x, y]) => {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      })
    );
    const pad = 24;
    const vb = `${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${(maxX - minX + 2 * pad).toFixed(1)} ${(maxY - minY + 2 * pad).toFixed(1)}`;
    const ps = proj.map((s) => {
      let d = `M ${s.pts[0][0].toFixed(1)} ${s.pts[0][1].toFixed(1)}`;
      for (let i = 1; i < s.pts.length; i++) d += ` L ${s.pts[i][0].toFixed(1)} ${s.pts[i][1].toFixed(1)}`;
      return { stage: s.stage, d };
    });
    return { paths: ps, viewBox: vb };
  }, [segments]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center ${className}`}
    >
      <svg viewBox={viewBox} className={svgClassName} style={{ opacity }} preserveAspectRatio="xMidYMid meet">
        {paths.map((p, i) => (
          <motion.path
            key={i}
            d={p.d}
            fill="none"
            stroke={STROKE}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: reduced ? 1 : stages[Math.min(p.stage, 7)] }}
          />
        ))}
      </svg>
    </div>
  );
}
