import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Quiénes somos",
  description:
    "Más de 8 años construyendo vivienda en Antioquia. Conoce la historia, la filosofía y el equipo de Constructora Torre Fuerte, y resuelve tus dudas frecuentes.",
  path: "/conozcanos",
});

export default function ConozcaNosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
