"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import IntroSplash from "./IntroSplash";

const IntroContext = createContext<{ showIntro: () => void }>({
  showIntro: () => {},
});

export const useIntro = () => useContext(IntroContext);

export default function IntroProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // Visible por defecto solo si la carga completa del documento es en el Home.
  // Esto se evalúa una vez por carga: reload / primera visita / back cross-document.
  const [visible, setVisible] = useState(() => pathname === "/");

  const showIntro = useCallback(() => setVisible(true), []);
  const hideIntro = useCallback(() => setVisible(false), []);

  useEffect(() => {
    // Back/adelante restaurado desde bfcache → volver a mostrar el recibimiento
    const onPageShow = (e: PageTransitionEvent) => {
      if (e.persisted && window.location.pathname === "/") setVisible(true);
    };
    // Back/adelante dentro de la SPA que aterriza en el Home → recibimiento
    const onPopState = () => {
      if (window.location.pathname === "/") setVisible(true);
    };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  return (
    <IntroContext.Provider value={{ showIntro }}>
      {children}
      <AnimatePresence>
        {visible && <IntroSplash key="intro" onComplete={hideIntro} />}
      </AnimatePresence>
    </IntroContext.Provider>
  );
}
