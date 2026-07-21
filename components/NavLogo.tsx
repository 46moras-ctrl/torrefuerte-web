"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import TextScramble from "@/components/TextScramble";

// Menú: Proyectos · [logo] · Contáctanos · Quiénes somos
const LEFT_ITEMS = [{ href: "/proyectos", label: "Proyectos" }];
const RIGHT_ITEMS = [
  { href: "/contacto", label: "Contáctanos" },
  { href: "/conozcanos", label: "Quiénes somos" },
];
const MOBILE_ITEMS = [...LEFT_ITEMS, ...RIGHT_ITEMS];

const GLASS_DARK: React.CSSProperties = {
  background: "rgba(0,0,0,0.4)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  border: "1px solid rgba(255,255,255,0.12)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
};
const GLASS_LIGHT: React.CSSProperties = {
  background: "rgba(255,255,255,0.6)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  border: "1px solid rgba(0,0,0,0.08)",
  boxShadow: "0 8px 40px rgba(0,0,0,0.12)",
};

function itemClass(active: boolean, light: boolean) {
  const base =
    "block px-3 py-2 text-center text-[11px] tracking-[0.18em] uppercase whitespace-nowrap transition-colors duration-200";
  if (light) {
    return `${base} ${active ? "text-[#a07830]" : "text-[#3a3a3a] hover:text-[#a07830]"}`;
  }
  return `${base} ${active ? "text-primary" : "text-on-surface-variant hover:text-primary"}`;
}

const itemStyle = { fontFamily: "var(--font-raleway)", fontWeight: 300 } as const;

export default function NavLogo() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // La única pantalla clara es /proyectos (las galerías siguen oscuras)
  const isLight = pathname === "/proyectos";
  const GLASS = isLight ? GLASS_LIGHT : GLASS_DARK;

  const handleEnter = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  }, []);
  const handleLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  }, []);

  // Desktop (hover): click en el logo → Home. Móvil (touch): abre/cierra el menú.
  const onLogoClick = useCallback(() => {
    const isHover =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover)").matches;
    if (isHover) {
      router.push("/");
    } else {
      setOpen((v) => !v);
    }
  }, [router]);

  const logo = (
    <button
      aria-label="Torre Fuerte — inicio"
      aria-expanded={open}
      onClick={onLogoClick}
      className="group flex-shrink-0 transition-transform duration-300 hover:scale-[1.06] cursor-pointer"
    >
      <Image
        src="/logo-nav.png"
        alt="Torre Fuerte"
        width={80}
        height={54}
        priority
        className={`h-[46px] md:h-[52px] w-auto object-contain transition-[filter] duration-300 group-hover:drop-shadow-[0_0_16px_rgba(201,168,76,0.6)] ${
          isLight
            ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.22)]"
            : "drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]"
        }`}
      />
    </button>
  );

  /* Item de menú con efecto scramble al hover */
  const navItem = (item: { href: string; label: string }) => (
    <Link
      href={item.href}
      onClick={() => setOpen(false)}
      className={itemClass(pathname === item.href, isLight)}
      style={itemStyle}
    >
      <TextScramble text={item.label} />
    </Link>
  );

  return (
    <div className="fixed left-1/2 -translate-x-1/2 top-[70px] md:top-[80px] z-[9990]">
      {/* ─── Desktop: UNA sola barra glass continua que incluye el logo ─── */}
      <div
        className="hidden md:block"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div className="relative flex items-center px-5 py-2.5">
          {/* Fondo glass único — envuelve items + logo en un solo borde continuo */}
          <motion.div
            className="absolute inset-0"
            style={GLASS}
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          />

          {/* Grupo IZQUIERDA: Proyectos */}
          <motion.div
            className="relative z-10 flex items-center overflow-hidden"
            initial={false}
            animate={{
              maxWidth: open ? 220 : 0,
              opacity: open ? 1 : 0,
              marginRight: open ? 8 : 0,
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {LEFT_ITEMS.map((item) => (
              <div key={item.href}>{navItem(item)}</div>
            ))}
          </motion.div>

          {/* Logo (centro, siempre visible — abre el menú / va a Home) */}
          <div className="relative z-10">{logo}</div>

          {/* Grupo DERECHA: Contáctanos · Quiénes somos */}
          <motion.div
            className="relative z-10 flex items-center gap-2 overflow-hidden"
            initial={false}
            animate={{
              maxWidth: open ? 380 : 0,
              opacity: open ? 1 : 0,
              marginLeft: open ? 8 : 0,
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {RIGHT_ITEMS.map((item) => (
              <div key={item.href}>{navItem(item)}</div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ─── Móvil: logo + dropdown vertical ─── */}
      <div className="flex md:hidden flex-col items-center">
        {logo}
        <AnimatePresence>
          {open && (
            <motion.nav
              key="mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.26, ease: "easeOut" }}
              className="mt-3 flex flex-col items-stretch px-2 py-2 gap-1"
              style={GLASS}
            >
              {MOBILE_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ delay: i * 0.05 + 0.03, duration: 0.2 }}
                >
                  {navItem(item)}
                </motion.div>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
