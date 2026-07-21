"use client";

import { useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
  duration?: number;
  threshold?: number;
}

export default function ScrollReveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
  duration = 0.7,
  threshold = 0.2,
}: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold });

  const offsets = {
    up:    { y: 36, x: 0 },
    left:  { y: 0,  x: -48 },
    right: { y: 0,  x: 48 },
    none:  { y: 0,  x: 0 },
  };

  const { x, y } = offsets[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
