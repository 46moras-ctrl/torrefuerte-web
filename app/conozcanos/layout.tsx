import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quiénes Somos | Constructora Torre Fuerte",
  description:
    "Más de 8 años construyendo viviendas exclusivas en Antioquia. Conoce nuestra historia, filosofía y el equipo detrás de cada proyecto.",
};

export default function ConozcaNosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
