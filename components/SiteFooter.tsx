"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";

/* El Home y la sección Proyectos tienen su propio cierre; el resto usa el estándar */
export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/proyectos") || pathname === "/conozcanos") return null;
  return <Footer />;
}
