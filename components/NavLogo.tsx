"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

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

  const itemStyle = { fontFamily: "var(--font-raleway)", fontWeight: 300 } as const;

  return (
    <div className="fixed left-1/2 -translate-x-1/2 top-[70px] md:top-[80px] z-[9990]">
      {/* ─── Desktop: un solo panel glass que acoge el logo ─── */}
      <div
        className="hidden md:block relative"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <div className="relative flex items-center justify-center">
          {/* Panel IZQUIERDA: Proyectos */}
          <AnimatePresence>
            {open && (
              <motion.nav
                key="left"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 16 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute right-full top-1/2 -translate-y-1/2 mr-3 flex items-center gap-5 px-5 py-3"
                style={GLASS}
              >
                {LEFT_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 12 }}
                    transition={{ delay: (LEFT_ITEMS.length - 1 - i) * 0.06 + 0.04, duration: 0.22 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={itemClass(pathname === item.href, isLight)}
                      style={itemStyle}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Logo (centro, siempre visible — es el que abre el menú) */}
          {logo}

          {/* Panel DERECHA: Contáctanos · Quiénes somos */}
          <AnimatePresence>
            {open && (
              <motion.nav
                key="right"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="absolute left-full top-1/2 -translate-y-1/2 ml-3 flex items-center gap-5 px-5 py-3"
                style={GLASS}
              >
                {RIGHT_ITEMS.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ delay: i * 0.06 + 0.04, duration: 0.22 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={itemClass(pathname === item.href, isLight)}
                      style={itemStyle}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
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
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={itemClass(pathname === item.href, isLight)}
                    style={itemStyle}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
