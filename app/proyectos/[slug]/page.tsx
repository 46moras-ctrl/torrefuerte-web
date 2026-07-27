import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS, getProject, getNextProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import RevealImage from "@/components/RevealImage";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Proyecto no encontrado" };
  return pageMetadata({
    title: project.name,
    description: `${project.name} en ${project.location}. ${project.specs.join(", ")}. Un proyecto de Constructora Torre Fuerte.`,
    path: `/proyectos/${project.slug}`,
    image: project.card,
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);

  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-[140px] md:pt-[170px] pb-24 md:pb-32">
      {/* Título + ubicación */}
      <ScrollReveal direction="up" className="text-center px-6 mb-14 md:mb-20">
        <h1
          className="mb-4"
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            color: "#f5f0e8",
            lineHeight: 1.05,
          }}
        >
          {project.name}
        </h1>
        <p
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "14px",
            color: "#888888",
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          {project.location}
        </p>
      </ScrollReveal>

      {/* Storytelling */}
      <ScrollReveal direction="up" delay={0.1} className="px-6">
        <p
          className="text-center"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "16px",
            lineHeight: 1.8,
            color: "#aaaaaa",
          }}
        >
          {project.story}
        </p>
      </ScrollReveal>

      {/* Galería de fotos */}
      <div className="mt-20 md:mt-28 flex flex-col items-center gap-10 md:gap-14 px-6">
        {project.gallery.map((src, i) => (
          <RevealImage
            key={src + i}
            src={src}
            alt={`${project.name} — imagen ${i + 1}`}
            className="w-full max-w-[1200px]"
          />
        ))}
      </div>

      {/* Especificaciones */}
      <ScrollReveal direction="up" className="px-6 mt-20 md:mt-28">
        <div
          className="flex flex-wrap justify-center items-center"
          style={{
            fontFamily: "var(--font-poiret)",
            fontSize: "14px",
            letterSpacing: "3px",
            color: "#c9a84c",
          }}
        >
          {project.specs.map((s, i) => (
            <span key={s} className="flex items-center whitespace-nowrap">
              {i > 0 && <span className="mx-4 opacity-40">|</span>}
              {s}
            </span>
          ))}
        </div>
      </ScrollReveal>

      {/* Siguiente proyecto */}
      <ScrollReveal direction="up" className="text-center px-6 mt-24 md:mt-32">
        <p
          className="mb-4"
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "12px",
            letterSpacing: "2px",
            color: "#888888",
            textTransform: "uppercase",
          }}
        >
          Siguiente proyecto
        </p>
        <Link href={`/proyectos/${next.slug}`} className="group inline-flex items-center gap-4">
          <span
            className="inline-flex items-center gap-4 transition-transform duration-300 group-hover:translate-x-2.5"
            style={{
              fontFamily: "var(--font-italiana)",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              color: "#c9a84c",
            }}
          >
            {next.name}
            <span aria-hidden>→</span>
          </span>
        </Link>
      </ScrollReveal>
    </main>
  );
}
