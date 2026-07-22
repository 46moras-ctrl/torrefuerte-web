"use client";

import { usePathname } from "next/navigation";
import BigFooter from "./BigFooter";

/* El Home, Proyectos y Conózcanos tienen su propio cierre inline;
   el resto (p. ej. Contacto) usa el mismo footer grande del Home. */
export default function SiteFooter() {
  const pathname = usePathname();
  if (
    pathname === "/" ||
    pathname.startsWith("/proyectos") ||
    pathname === "/conozcanos"
  )
    return null;
  return <BigFooter />;
}
