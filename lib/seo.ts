import type { Metadata } from "next";

/* URL del sitio. Cuando la empresa conecte su dominio, basta con definir
   NEXT_PUBLIC_SITE_URL en el hosting (Vercel/Cloudflare) — no hay que tocar código. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://torrefuerte-web-chi.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Constructora Torre Fuerte";
export const DEFAULT_OG_IMAGE = "/og.jpg";

interface PageSeo {
  /** Título de la página (se le agrega la marca automáticamente) */
  title: string;
  description: string;
  /** Ruta absoluta desde la raíz, p. ej. "/proyectos" */
  path?: string;
  image?: string;
  /** Para el home: título completo sin sufijo de marca */
  absoluteTitle?: string;
}

/** Construye metadata completa: description, canonical, Open Graph y Twitter. */
export function pageMetadata({
  title,
  description,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  absoluteTitle,
}: PageSeo): Metadata {
  const url = `${SITE_URL}${path}`;
  const ogTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_CO",
      url,
      title: ogTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
  };
}
