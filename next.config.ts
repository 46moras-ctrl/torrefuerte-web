import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportación estática: genera /out con HTML/CSS/JS puro (sin servidor)
  output: "export",
  // next/image sin optimización de servidor (requerido en export estático)
  images: { unoptimized: true },
};

export default nextConfig;
