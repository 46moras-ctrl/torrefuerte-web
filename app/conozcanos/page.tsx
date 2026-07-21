import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Conózcanos | Constructora Torre Fuerte",
  description:
    "Más de 8 años de trayectoria construyendo en Antioquia. Conozca nuestra historia, misión, visión y valores.",
};

const TIMELINE = [
  {
    year: "2016 - Los Cimientos",
    icon: "foundation",
    text: "Fundación de Constructora Torrefuerte. Iniciamos con la visión de elevar los estándares de construcción en Copacabana, enfocándonos en proyectos residenciales de alta exigencia.",
    highlight: false,
  },
  {
    year: "2019 - Expansión Corporativa",
    icon: "domain",
    text: "Consolidación en el sector corporativo y comercial. Implementación de nuevas tecnologías de gestión de obra y ampliación de nuestro equipo de ingenieros senior.",
    highlight: false,
  },
  {
    year: "2024 - Innovación Sostenible",
    icon: "architecture",
    text: "Hoy, lideramos el mercado con un enfoque integral, fusionando diseño arquitectónico atemporal con prácticas constructivas responsables y sólidas alianzas de inversión.",
    highlight: true,
  },
];

const VALUES = [
  {
    icon: "verified_user",
    title: "Integridad",
    text: "Transparencia total en cada fase del proyecto, desde la planificación hasta la entrega.",
  },
  {
    icon: "diamond",
    title: "Excelencia",
    text: "Búsqueda implacable de la perfección técnica y el refinamiento estético.",
  },
  {
    icon: "handshake",
    title: "Compromiso",
    text: "Cumplimiento riguroso de plazos, presupuestos y promesas de valor.",
  },
];

export default function Conozcanos() {
  return (
    <main className="pt-[104px]">
      {/* Hero */}
      <section className="relative w-full h-[70vh] min-h-[600px] flex items-end pb-margin-tablet md:pb-margin-desktop px-margin-mobile md:px-margin-desktop overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="bg-cover bg-center w-full h-full opacity-60"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6oAOPCj7obvt0FDAeYN6lWUxocklJrZbHGJ7ARkRDYtvgGYgrIADGQB8R8w_6yJJsDF44OXhMHtnnm6RuTju9KWVdxPk39zkVjpjVVcd3Z2nLOpQWMtqDCeTlV_3y2pMoehwjqMixmUS4AEkkqH9hj_zXZ8lt1fLyZp4yuiRTUvPSlIPkwp1IxnpNkK98PdLrnnyBbJe6QQ9aXEdmnUgAX_SySB-pa12gDSnfQ3qOkWBH3i21ZaLwqwfGWE-0jvmaN4P8h0zITB0')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-container-max mx-auto w-full">
          <h1 className="font-display-lg text-headline-xl md:text-display-lg text-on-surface mb-6 max-w-4xl">
            Forjando el futuro <br />
            <span className="text-gradient-gold">con solidez.</span>
          </h1>
          <p className="font-body-md text-body-lg text-on-surface-variant max-w-2xl">
            Más de 8 años transformando el horizonte colombiano. Nuestra pasión es la integridad
            estructural y la excelencia arquitectónica, construyendo patrimonios que trascienden
            generaciones.
          </p>
        </div>
      </section>

      {/* Trayectoria (Timeline) */}
      <section className="py-24 md:py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="col-span-1 md:col-span-4">
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6">
              Nuestra Trayectoria
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              Un recorrido marcado por la dedicación, la superación de desafíos y el compromiso
              inquebrantable con la calidad en cada proyecto que emprendemos.
            </p>
          </div>
          <div className="col-span-1 md:col-span-8 relative">
            <div className="absolute left-[23px] md:left-[39px] top-0 bottom-0 w-px bg-subtle-gold/20"></div>
            <div className="space-y-16">
              {TIMELINE.map((item) => (
                <div key={item.year} className="relative pl-16 md:pl-24 group">
                  <div
                    className={`absolute left-0 md:left-4 top-1 w-12 h-12 rounded-full bg-surface-container border-2 flex items-center justify-center transition-colors duration-300 ${
                      item.highlight
                        ? "border-primary group-hover:bg-primary-container"
                        : "border-subtle-gold/50 group-hover:border-primary"
                    }`}
                  >
                    <span className="material-symbols-outlined text-primary text-xl">
                      {item.icon}
                    </span>
                  </div>
                  <h3
                    className={`font-title-md text-[28px] md:text-[32px] mb-2 ${
                      item.highlight ? "text-primary" : "text-on-surface"
                    }`}
                  >
                    {item.year}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Misión / Visión / Valores (Bento Grid) */}
      <section className="py-24 md:py-section-gap px-margin-mobile md:px-margin-desktop bg-surface-container-low border-y border-subtle-gold/10">
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            <div className="col-span-1 md:col-span-7 bg-surface p-8 md:p-12 ghost-border group hover:bg-surface-container-high transition-colors duration-500">
              <div className="mb-8">
                <span className="material-symbols-outlined text-primary text-[48px]">
                  rocket_launch
                </span>
              </div>
              <h3 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
                Nuestra Misión
              </h3>
              <p className="font-body-md text-body-lg text-on-surface-variant leading-relaxed">
                Diseñar y ejecutar obras de ingeniería y arquitectura con niveles intransigentes de
                calidad, seguridad y estética. Nos dedicamos a materializar la visión de nuestros
                clientes, garantizando la viabilidad y rentabilidad de cada inversión estructural.
              </p>
            </div>
            <div className="col-span-1 md:col-span-5 bg-surface p-8 md:p-12 ghost-border group hover:bg-surface-container-high transition-colors duration-500">
              <div className="mb-8">
                <span className="material-symbols-outlined text-primary text-[48px]">
                  visibility
                </span>
              </div>
              <h3 className="font-display-lg text-headline-lg-mobile md:text-[40px] text-on-surface mb-4">
                Nuestra Visión
              </h3>
              <p className="font-body-md text-body-lg text-on-surface-variant leading-relaxed">
                Ser reconocidos como el referente de excelencia constructiva en la región, donde el
                nombre Torrefuerte sea sinónimo absoluto de confianza, innovación y legado
                arquitectónico.
              </p>
            </div>
            <div className="col-span-1 md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {VALUES.map((value) => (
                <div
                  key={value.title}
                  className="bg-surface p-8 ghost-border text-center group hover:border-primary/50 transition-colors duration-300"
                >
                  <span className="material-symbols-outlined text-primary text-[40px] mb-4">
                    {value.icon}
                  </span>
                  <h4 className="font-title-md text-title-md text-on-surface mb-2 tracking-widest uppercase">
                    {value.title}
                  </h4>
                  <p className="font-body-md text-on-surface-variant">{value.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section className="py-24 md:py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="col-span-1 md:col-span-6 relative h-[500px] md:h-[700px] ghost-border p-2">
            <img
              alt="Obra en construcción de Torrefuerte"
              className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhpPCY8sh9Vh8RIJPoDf2Jao1-kHwmtzX0W8G0j4vOLpQKggVe4-5nz-sOGvQ4gK2oYZmSmX-tDYgE8TUMopHm_r8LW-ZWWtaqtidvUNe0UuieAKsY9lX3T9Q0jlOeXPDUsX2C60RttJHssZk4mV2ssPRX78OV91IaFW3cWlGT5W9DnlYR_Jwh_CAMP6tFM57GX94ULSFnA0vxH8N64opV1Xc1VNhCScOEiJufbPhIwAnDzsDTGqVfP0MEG3anJ0XBNWZ8-DPMyRY"
            />
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-6 ghost-border">
              <p className="font-label-sm text-primary uppercase tracking-widest text-sm mb-2">
                Progreso en Movimiento
              </p>
              <p className="font-title-md text-[24px] text-on-surface">
                Cada viga cuenta una historia de precisión.
              </p>
            </div>
          </div>
          <div className="col-span-1 md:col-span-5 md:col-start-8">
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8">
              Nuestra Experiencia
            </h2>
            <div className="space-y-8">
              <div>
                <span className="font-display-lg text-[40px] text-subtle-gold/50 block mb-2">01</span>
                <h4 className="font-title-md text-title-md text-on-surface mb-2">
                  Gestión Integral de Obra
                </h4>
                <p className="font-body-md text-on-surface-variant">
                  Supervisión exhaustiva y control de calidad en tiempo real para asegurar que cada
                  milímetro construido refleje los planos exactos.
                </p>
              </div>
              <div className="w-full h-px bg-subtle-gold/20"></div>
              <div>
                <span className="font-display-lg text-[40px] text-subtle-gold/50 block mb-2">02</span>
                <h4 className="font-title-md text-title-md text-on-surface mb-2">
                  Optimización Estructural
                </h4>
                <p className="font-body-md text-on-surface-variant">
                  Ingeniería de valor aplicada para maximizar la resistencia y eficiencia de los
                  materiales sin comprometer el diseño arquitectónico.
                </p>
              </div>
            </div>
            <div className="mt-12">
              <Link
                className="inline-flex items-center gap-4 font-title-md text-title-md text-primary hover:text-primary-container transition-colors group"
                href="/proyectos"
              >
                Ver nuestro portafolio
                <span className="material-symbols-outlined transform group-hover:translate-x-2 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
