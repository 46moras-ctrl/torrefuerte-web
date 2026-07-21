"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
  src: string;
  alt: string;
  className?: string;
}

export default function RevealImage({ src, alt, className = "" }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        loading="lazy"
        className="w-full h-auto object-cover"
      />
    </motion.div>
  );
}
