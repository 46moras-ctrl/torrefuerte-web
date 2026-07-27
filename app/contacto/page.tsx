import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import ContactForm from "./contact-form";
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contacto",
  description:
    "Cuéntanos qué apartamento buscas y te asesoramos por WhatsApp. Oficina en Copacabana, Antioquia. Respuesta directa de nuestro equipo.",
  path: "/contacto",
});

export default function Contacto() {
  return (
    <main className="flex-grow pt-[104px]">
      {/* Hero */}
      <section className="px-margin-mobile md:px-margin-desktop py-20 max-w-container-max mx-auto">
        <div className="max-w-4xl">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-6">
            Inicie Su
            <br />
            <span className="text-primary">Proyecto</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Estamos listos para materializar su visión arquitectónica. Contáctenos para agendar una
            consulta privada con nuestro equipo de especialistas.
          </p>
        </div>
      </section>

      {/* Formulario + Detalles + Mapa */}
      <section className="px-margin-mobile md:px-margin-desktop pb-24 md:pb-section-gap max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Formulario (7 columnas) */}
          <div className="lg:col-span-7 bg-surface-container-low p-8 md:p-12 border border-subtle-gold/20 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-surface-bright/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-8 relative z-10">
              Enviar un Mensaje
            </h2>
            <ContactForm />
          </div>

          {/* Detalles y mapa (5 columnas) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter">
            <div className="bg-surface-container-low p-8 border border-subtle-gold/20 flex-grow">
              <h3 className="font-title-md text-title-md text-primary mb-6 border-b border-subtle-gold/20 pb-4">
                Detalles de Contacto
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1" size={22} />
                  <div>
                    <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-1">
                      Oficina Principal
                    </p>
                    <p className="font-body-md text-body-md text-on-surface">
                      Copacabana, Antioquia, Colombia
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="text-primary mt-1" size={22} />
                  <div>
                    <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-1">
                      WhatsApp
                    </p>
                    <a
                      className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors"
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="text-primary mt-1" size={22} />
                  <div>
                    <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-1">
                      Email
                    </p>
                    <a
                      className="font-body-md text-body-md text-on-surface hover:text-primary transition-colors"
                      href="mailto:info@torrefuerte.com"
                    >
                      info@torrefuerte.com
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-subtle-gold/20 flex gap-4">
                <a
                  className="w-12 h-12 rounded-full border border-subtle-gold/50 flex items-center justify-center text-primary hover:bg-primary hover:text-deep-onyx transition-colors"
                  href="#"
                  aria-label="Instagram"
                >
                  <span className="font-title-md">In</span>
                </a>
                <a
                  className="w-12 h-12 rounded-full border border-subtle-gold/50 flex items-center justify-center text-primary hover:bg-primary hover:text-deep-onyx transition-colors"
                  href="#"
                  aria-label="Facebook"
                >
                  <span className="font-title-md">Fb</span>
                </a>
              </div>
            </div>

            {/* Mapa de Copacabana */}
            <div className="h-72 overflow-hidden border border-subtle-gold/20 relative group">
              <iframe
                title="Mapa de Copacabana, Antioquia"
                src="https://www.google.com/maps?q=Copacabana,+Antioquia,+Colombia&z=14&output=embed"
                className="w-full h-full border-0 transition-all duration-700"
                style={{ filter: "invert(90%) hue-rotate(180deg) grayscale(30%) contrast(90%)" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
              <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur px-4 py-2 border border-subtle-gold/50 pointer-events-none">
                <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">
                  Sede Copacabana
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
