# Constructora Torre Fuerte — Memoria del proyecto

> Memoria viva del repositorio. Portable entre cualquier herramienta (Claude Code, Antigravity, etc.).
> Mantener actualizado cuando cambien decisiones, arquitectura o pendientes.
> Última actualización: 2026-07-21.

## Qué es

Sitio web de **Constructora Torre Fuerte**, empresa constructora con más de 8 años de
trayectoria en **Copacabana** y **Carmen de Viboral (Antioquia, Colombia)**.
Enfoque: proyectos residenciales. Lema: **"Edificando sueños con firmeza"**.

- WhatsApp: **+57 301 347 2179** (`573013472179`) — canal de contacto principal.
- Email: `info@torrefuerte.com` *(placeholder, aún sin verificar/activar)*.
- Redes (Instagram/Facebook): enlaces `#` pendientes.

## Stack técnico

- **Next.js 16.2.10** (App Router) + **React 19.2.4** + **TypeScript**.
- **Tailwind CSS v4** — configuración vía `@theme` dentro de `app/globals.css` (no hay `tailwind.config`).
- Animación: **Framer Motion**, **GSAP** (+ `ScrollTrigger`, `@gsap/react`), **lottie-react**.
- **Remotion** (`@remotion/*`) instalado en dependencias — *confirmar si se usa o se retira*.
- **lucide-react** (íconos) + **Material Symbols** (vía `<link>` CDN en `layout.tsx`).
- `sharp` para optimización de imágenes.
- Alias de import: `@/` → raíz del proyecto.

> ⚠️ **Regla del repo (`AGENTS.md`):** esta versión de Next.js tiene cambios importantes
> frente a versiones anteriores. **Leer las guías en `node_modules/next/dist/docs/`
> antes de escribir código de Next.js.**

## Identidad visual / Design system

- Tema **oscuro**. Fondos: `#16130e` / `#0a0a0a` (deep onyx).
- Acento **dorado**: `#c9a84c`, `#e9c176`, `subtle-gold #8E733F`.
- Tokens de diseño generados con **Google Stitch**, incrustados en `globals.css` con nomenclatura
  tipo Material 3 (`--color-primary`, `--color-surface-container-*`, `--color-on-surface`, etc.)
  y espaciado (`--spacing-gutter`, `--spacing-margin-desktop`, `--spacing-section-gap`…).
- **Tipografías** (`next/font/google`):
  - `Italiana` → títulos display (H1/H2/hero).
  - `Poiret One` → subtítulos y frases destacadas.
  - `Raleway` → cuerpo, etiquetas y navegación.

> Coexisten **dos estilos de escritura CSS**: (a) estilos inline + utilidades Tailwind sueltas
> (Home y `/proyectos`), y (b) clases del design system por tokens (`text-primary`,
> `bg-surface-container-low`, `font-display-lg`…) en `/conozcanos`, `/contacto` y `Footer`.

## Estructura y páginas

- `app/layout.tsx` — envuelve todo en `IntroProvider` + `NavLogo` + `SiteFooter` + `WhatsAppFab` + `BackArrow`. Idioma `es`, clase `dark`.
- `app/page.tsx` — **Home** (client). Intro splash → `ImageSlider` (hero) → sección "Quiénes somos" (marquee gigante "TORRE FUERTE") → "Proyectos Destacados" → footer con `GiantReveal`. **Usa un array `PROJECTS` local propio.**
- `app/proyectos/page.tsx` — **Listado** (client). Carrusel horizontal (rueda vertical → scroll horizontal en desktop; vertical en móvil). Fondo claro `#f5f0e8`, fijo a pantalla completa en desktop. **Usa un array `CARDS` local propio.**
- `app/proyectos/[slug]/page.tsx` — **Galería individual** (server). `generateStaticParams` + `generateMetadata`. Storytelling + galería + specs + "siguiente proyecto". **Usa `lib/projects.ts`.**
- `app/proyectos/template.tsx` — transición fade entre listado y galerías.
- `app/conozcanos/page.tsx` — **Quiénes somos** (server). Timeline (2016/2019/2024) + valores. Íconos Material Symbols. Hero con imagen alojada en Google.
- `app/contacto/page.tsx` + `contact-form.tsx` — **Contacto**. El formulario (client) **no tiene backend**: arma un mensaje y abre WhatsApp con `wa.me` + texto prellenado. Incluye detalles de contacto y mapa de Google embebido (Copacabana).

### Componentes (`components/`)
`NavLogo` (nav con logo central), `IntroProvider`/`IntroSplash` (intro animada), `ImageSlider`,
`ScrollReveal`, `RevealImage`, `GiantReveal` (reveal GSAP clip-path), `TextScramble`,
`SiteFooter` (oculta el footer estándar en `/` y `/proyectos`), `Footer`, `BackArrow`
(oculto en `/`), `WhatsAppFab`.

### Datos (`lib/`)
- `lib/site.ts` — número/URL de WhatsApp y `NAV_LINKS`.
- `lib/projects.ts` — catálogo de proyectos, pensado como **fuente única** (solo lo consume `[slug]`).

## Deuda técnica / pendientes conocidos

1. **Datos de proyectos fragmentados en 3 lugares que NO coinciden:**
   - Home (`page.tsx`): `Apolo`, `Las Violetas`, `Atlantis`, `Torre Bonaire`.
   - `/proyectos` (`page.tsx`): `las-violetas`, `atlantis`, `apartamento-85`, `carmen-de-viboral`.
   - `lib/projects.ts`: `las-violetas`, `atlantis`, `apartamento-85`, `carmen-de-viboral`.
   - `Apolo` y `Torre Bonaire` del Home no existen como galería; sus enlaces van a `/proyectos`.
   - **Tarea sugerida:** unificar todo para que consuma `lib/projects.ts` como única fuente.
2. **Todas las imágenes son placeholders de Unsplash** (+ hero de Conózcanos alojado en Google).
   Faltan las fotos reales de los proyectos.
3. **Formulario de contacto sin backend** (solo abre WhatsApp). Email y redes son placeholders.
4. **Archivos sueltos en la raíz** (conservar, pero conviene ordenar más adelante):
   - Mockups originales: `inicio.html`, `proyectos.html`, `conozcanos.html`, `contacto.html`, `servicios.html`.
   - Imágenes: `logo.jpg`, `Logo sin texto.jpeg`, `edificio inicio.jpeg`.
   - (Nota: existe una sección "servicios" en los mockups que aún no tiene página en la app.)
5. Confirmar si **Remotion** se usará (video) o se retira de dependencias.

## Comandos

```bash
npm run dev     # desarrollo (http://localhost:3000)
npm run build   # build de producción
npm run start   # servir build
npm run lint    # eslint
```

## Notas de trabajo

- UI y comentarios del código en **español**.
- Historial: se migró el flujo de trabajo desde **Antigravity IDE** a **Claude Code** (2026-07-21).
  Antigravity queda como herramienta secundaria. El repositorio git es la capa portable entre ambas.
