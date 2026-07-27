// Datos de proyectos — fuente única para /proyectos y /proyectos/[slug]

/* Set curado (verificado) — construcción, arquitectura e interiores de apto.
   Placeholders de Unsplash; reemplazables por fotos reales de cada proyecto. */
const IMG = {
  edificio: "https://images.unsplash.com/photo-1460317442991-0ec209397118", // edificio residencial con balcones
  edificioNoche: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00", // torre residencial
  fachada: "https://images.unsplash.com/photo-1481253127861-534498168948", // fachada moderna
  casa: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c", // arquitectura al atardecer
  casa2: "https://images.unsplash.com/photo-1518780664697-55e3ad937233", // casa moderna
  sala: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688", // sala apto
  salaLuz: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2", // sala luminosa
  interiorMod: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c", // interior moderno
  interior: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914", // interior con ventanales
  obra: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5", // obra con equipo
  estructura: "https://images.unsplash.com/photo-1587582423116-ec07293f0395", // estructura en construcción
  planos: "https://images.unsplash.com/photo-1503387762-592deb58ef4e", // planos arquitectónicos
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
    card: img(IMG.edificio, 1200),
    story:
      "En Carmen de Viboral, Las Violetas nace del equilibrio entre la serenidad del entorno y la firmeza de lo bien construido. Seis pisos de vida que respiran calma, con espacios pensados para crecer, compartir y permanecer. Un lugar donde cada apartamento es una raíz y cada rincón, una promesa de hogar.",
    gallery: [
      img(IMG.edificio, 1600),
      img(IMG.fachada, 1600),
      img(IMG.obra, 1600),
      img(IMG.sala, 1600),
      img(IMG.planos, 1600),
    ],
    specs: ["6 Pisos", "18 Apartamentos", "2 Locales Comerciales", "8 Parqueaderos", "8 Cuartos Útiles"],
  },
  {
    slug: "atlantis",
    name: "Proyecto Atlantis",
    location: "Barrio Mojón, Copacabana",
    card: img(IMG.casa, 1200),
    story:
      "En el corazón de Copacabana, el proyecto Atlantis se eleva como una promesa cumplida. Una torre de seis pisos que combina diseño contemporáneo con la calidez del hogar. Cada detalle fue pensado para que las familias encuentren en este espacio su lugar en el mundo.",
    gallery: [
      img(IMG.casa, 1600),
      img(IMG.edificioNoche, 1600),
      img(IMG.salaLuz, 1600),
      img(IMG.estructura, 1600),
      img(IMG.interiorMod, 1600),
      img(IMG.interior, 1600),
    ],
    specs: ["1 Torre", "6 Pisos", "15 Apartamentos", "1 Local Comercial"],
  },
  {
    slug: "apartamento-85",
    name: "Apartamento 85m²",
    location: "Copacabana, Antioquia",
    card: img(IMG.interiorMod, 1200),
    story:
      "Ochenta y cinco metros cuadrados donde nada sobra y nada falta. Tres habitaciones bañadas de luz, dos balcones que dialogan con el paisaje y una distribución que convierte lo cotidiano en un placer. Un espacio diseñado a la medida de quienes entienden que el lujo verdadero es sentirse en casa.",
    gallery: [
      img(IMG.interiorMod, 1600),
      img(IMG.sala, 1600),
      img(IMG.salaLuz, 1600),
      img(IMG.interior, 1600),
      img(IMG.casa2, 1600),
    ],
    specs: ["3 Habitaciones", "2 Baños", "2 Balcones", "Zona de Ropas", "Cocina", "Sala Comedor"],
  },
  {
    slug: "carmen-de-viboral",
    name: "Proyecto Carmen de Viboral",
    location: "Carmen de Viboral, Antioquia",
    card: img(IMG.fachada, 1200),
    story:
      "Sobre las lomas de Carmen de Viboral, este proyecto se levanta con la solidez de lo que está hecho para durar. Una torre de seis pisos que abraza la tradición del territorio y la proyecta hacia el futuro, ofreciendo a cada familia un espacio digno, luminoso y profundamente propio.",
    gallery: [
      img(IMG.fachada, 1600),
      img(IMG.edificioNoche, 1600),
      img(IMG.obra, 1600),
      img(IMG.casa2, 1600),
      img(IMG.salaLuz, 1600),
      img(IMG.estructura, 1600),
    ],
    specs: ["1 Torre", "6 Pisos", "14 Apartamentos", "2 Locales Comerciales", "6 Parqueaderos", "6 Cuartos Útiles"],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getNextProject = (slug: string) => {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
};
