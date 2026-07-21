// Datos de proyectos — fuente única para /proyectos y /proyectos/[slug]

const IMG = {
  exterior: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
  interior: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
  fachada: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
  sala: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  balcon: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  cocina: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136",
  habitacion: "https://images.unsplash.com/photo-1522771739644-6d77b34e87b3",
  nocturno: "https://images.unsplash.com/photo-1577495508048-b635879837f1",
} as const;

const img = (base: string, w: number) => `${base}?auto=format&fit=crop&w=${w}&q=80`;

export interface Project {
  slug: string;
  name: string;
  location: string;
  card: string;
  story: string;
  gallery: string[];
  specs: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "las-violetas",
    name: "Edificio Las Violetas",
    location: "Carmen de Viboral, Antioquia",
    card: img(IMG.fachada, 1200),
    story:
      "En Carmen de Viboral, Las Violetas nace del equilibrio entre la serenidad del entorno y la firmeza de lo bien construido. Seis pisos de vida que respiran calma, con espacios pensados para crecer, compartir y permanecer. Un lugar donde cada apartamento es una raíz y cada rincón, una promesa de hogar.",
    gallery: [
      img(IMG.fachada, 1600),
      img(IMG.exterior, 1600),
      img(IMG.balcon, 1600),
      img(IMG.sala, 1600),
      img(IMG.nocturno, 1600),
    ],
    specs: ["6 Pisos", "18 Apartamentos", "2 Locales Comerciales", "8 Parqueaderos", "8 Cuartos Útiles"],
  },
  {
    slug: "atlantis",
    name: "Proyecto Atlantis",
    location: "Barrio Mojón, Copacabana",
    card: img(IMG.nocturno, 1200),
    story:
      "En el corazón de Copacabana, el proyecto Atlantis se eleva como una promesa cumplida. Una torre de seis pisos que combina diseño contemporáneo con la calidez del hogar. Cada detalle fue pensado para que las familias encuentren en este espacio su lugar en el mundo.",
    gallery: [
      img(IMG.nocturno, 1600),
      img(IMG.exterior, 1600),
      img(IMG.fachada, 1600),
      img(IMG.balcon, 1600),
      img(IMG.sala, 1600),
      img(IMG.cocina, 1600),
    ],
    specs: ["1 Torre", "6 Pisos", "15 Apartamentos", "1 Local Comercial"],
  },
  {
    slug: "apartamento-85",
    name: "Apartamento 85m²",
    location: "Copacabana, Antioquia",
    card: img(IMG.interior, 1200),
    story:
      "Ochenta y cinco metros cuadrados donde nada sobra y nada falta. Tres habitaciones bañadas de luz, dos balcones que dialogan con el paisaje y una distribución que convierte lo cotidiano en un placer. Un espacio diseñado a la medida de quienes entienden que el lujo verdadero es sentirse en casa.",
    gallery: [
      img(IMG.interior, 1600),
      img(IMG.sala, 1600),
      img(IMG.cocina, 1600),
      img(IMG.habitacion, 1600),
      img(IMG.balcon, 1600),
    ],
    specs: ["3 Habitaciones", "2 Baños", "2 Balcones", "Zona de Ropas", "Cocina", "Sala Comedor"],
  },
  {
    slug: "carmen-de-viboral",
    name: "Proyecto Carmen de Viboral",
    location: "Carmen de Viboral, Antioquia",
    card: img(IMG.exterior, 1200),
    story:
      "Sobre las lomas de Carmen de Viboral, este proyecto se levanta con la solidez de lo que está hecho para durar. Una torre de seis pisos que abraza la tradición del territorio y la proyecta hacia el futuro, ofreciendo a cada familia un espacio digno, luminoso y profundamente propio.",
    gallery: [
      img(IMG.exterior, 1600),
      img(IMG.fachada, 1600),
      img(IMG.nocturno, 1600),
      img(IMG.balcon, 1600),
      img(IMG.sala, 1600),
      img(IMG.habitacion, 1600),
    ],
    specs: ["1 Torre", "6 Pisos", "14 Apartamentos", "2 Locales Comerciales", "6 Parqueaderos", "6 Cuartos Útiles"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
