import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

/* /proyectos es un componente cliente y no puede exportar metadata:
   este layout la aporta (y las galerías la sobrescriben con la suya). */
export const metadata: Metadata = pageMetadata({
  title: "Proyectos",
  description:
    "Proyectos residenciales de Constructora Torre Fuerte en Copacabana y Carmen de Viboral: apartamentos, torres y espacios pensados para durar.",
  path: "/proyectos",
});

export default function ProyectosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
