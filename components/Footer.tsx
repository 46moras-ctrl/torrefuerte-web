import Link from "next/link";
import { NAV_LINKS, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-background w-full py-24 md:py-section-gap border-t border-subtle-gold/20 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="md:col-span-2 flex flex-col gap-6">
          <span className="font-display-lg text-headline-lg text-primary">Torrefuerte</span>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
            Construyendo el futuro con bases sólidas. Excelencia y compromiso en cada obra.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-title-md text-title-md text-on-surface mb-2">Enlaces</span>
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
              href={href}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <span className="font-title-md text-title-md text-on-surface mb-2">Contacto</span>
          <span className="font-body-md text-body-md text-on-surface-variant">
            Copacabana, Antioquia
          </span>
          <a
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {WHATSAPP_DISPLAY}
          </a>
          <a
            className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
            href="mailto:info@torrefuerte.com"
          >
            info@torrefuerte.com
          </a>
          <div className="flex gap-6 mt-2">
            <a
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Instagram
            </a>
            <a
              className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
      <div className="mt-20 text-center px-margin-mobile font-body-md text-body-md text-on-surface-variant/50">
        © {new Date().getFullYear()} Constructora Torrefuerte. Todos los derechos reservados.
      </div>
    </footer>
  );
}
