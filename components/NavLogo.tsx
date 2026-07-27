"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "@/lib/site";

// Enlaces (sin "Inicio" — el logo lleva al home)
const LINKS = NAV_LINKS.filter((l) => l.href !== "/");

export default function NavLogo() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Integrada arriba → píldora flotante al hacer scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (href: string) => {
    const active = pathname === href || (href !== "/" && pathname.startsWith(href));
    return `text-[12px] tracking-[0.14em] uppercase transition-colors duration-200 ${
      active ? "text-[#e9c176]" : "text-[#f5f0e8]/75 hover:text-[#e9c176]"
    }`;
  };

  const barStyle: React.CSSProperties = {
    maxWidth: scrolled ? 1080 : 1440,
    paddingLeft: scrolled ? 28 : 8,
    paddingRight: scrolled ? 16 : 8,
    paddingTop: 10,
    paddingBottom: 10,
    background: scrolled ? "rgba(12,12,11,0.45)" : "transparent",
    backdropFilter: scrolled ? "blur(22px)" : "none",
    WebkitBackdropFilter: scrolled ? "blur(22px)" : "none",
    border: scrolled ? "1px solid rgba(255,255,255,0.14)" : "1px solid transparent",
    borderRadius: scrolled ? 100 : 0,
    boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.4)" : "none",
    // Sombra de texto sutil para legibilidad cuando está transparente sobre imágenes
    textShadow: scrolled ? "none" : "0 1px 12px rgba(0,0,0,0.55)",
    transition:
      "max-width .45s ease, padding .45s ease, background .35s ease, border-color .35s ease, border-radius .45s ease, box-shadow .35s ease",
  };

  return (
    <header className="fixed top-3 md:top-5 left-0 right-0 z-[9990] px-3 md:px-6 flex justify-center pointer-events-none">
      <nav
        className="pointer-events-auto w-full flex items-center justify-between gap-4"
        style={barStyle}
      >
        {/* Marca (izquierda) */}
        <Link
          href="/"
          aria-label="Torre Fuerte — inicio"
          className="flex-shrink-0 flex items-center transition-transform duration-300 hover:scale-[1.05]"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo-nav.png"
            alt="Constructora Torre Fuerte"
            width={80}
            height={44}
            priority
            className="h-8 md:h-9 w-auto object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
          />
        </Link>

        {/* Enlaces (derecha, desktop) */}
        <div
          className="hidden md:flex items-center gap-9"
          style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
        >
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={linkClass(l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Botón menú (móvil) */}
        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center gap-[5px] w-9 h-9 items-center flex-shrink-0"
        >
          <span
            className="block h-px w-5 bg-[#f5f0e8] transition-transform duration-300"
            style={open ? { transform: "translateY(3px) rotate(45deg)" } : undefined}
          />
          <span
            className="block h-px w-5 bg-[#f5f0e8] transition-transform duration-300"
            style={open ? { transform: "translateY(-3px) rotate(-45deg)" } : undefined}
          />
        </button>
      </nav>

      {/* Panel móvil desplegable */}
      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="pointer-events-auto md:hidden absolute top-[64px] left-3 right-3 flex flex-col p-4 gap-1"
            style={{
              background: "rgba(12,12,11,0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "24px",
              boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
            }}
          >
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-3 px-3 text-center ${linkClass(l.href)}`}
                style={{ fontFamily: "var(--font-raleway)", fontWeight: 300 }}
              >
                {l.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
