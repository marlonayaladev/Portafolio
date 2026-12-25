# Marlon Ayala — Portafolio 2026

Portafolio personal de **Marlon Ayala** (Juan Marlon Ayala Veintemilla), ingeniero de software y CEO de **Codificado**, Lima, Perú.

Rediseño completo con una identidad propia — *Atelier de sistemas*: tinta nocturna, cobre andino, lima eléctrica y azul cielo; tipografía editorial (Bricolage Grotesque, Instrument Serif, Instrument Sans, JetBrains Mono) y movimiento con propósito.

## Lo nuevo

- **Hero editorial** con disco solar, recorte de Marlon, etiquetas flotantes con parallax y una constelación de nodos dibujada en `<canvas>` (pausable, con `IntersectionObserver` y `prefers-reduced-motion`).
- **Tema claro / oscuro** ("Papel" y "Noche") persistente en `localStorage`, sin parpadeo al cargar.
- **Marquee de tecnologías** con control visible de pausa (WCAG 2.2.2).
- **10 proyectos** con **filtros por especialidad** (Todos · Producto & Web · Backend & Datos · IA & Cloud). El filtrado usa la **View Transitions API** con fallback inmediato si el navegador no la soporta o el usuario pide menos movimiento.
- **Casos de estudio en `<dialog>` nativo**: top layer, foco atrapado, `Esc`, cierre al hacer clic fuera (`closedby="any"` + fallback para Safari), animaciones de entrada/salida con `@starting-style`, `transition-behavior: allow-discrete` y `overlay`, carrusel con teclado (← →) y contador.
- **Sección "Kipu" (demo)**: interfaz SaaS de contabilidad y cumplimiento tributario (SUNAT) para MYPES, con datos ficticios. Es una **demostración interactiva**; el producto real de Codificado es privado. Ruta: `/demo/contable`.
- **Animaciones ligadas al scroll** con `animation-timeline: view()` (solo dentro de `@supports` y `prefers-reduced-motion: no-preference`; si no hay soporte, el contenido se muestra normal).
- **Accesibilidad**: HTML semántico, skip link, foco visible, contraste AA verificado con axe-core (0 violaciones en ambos temas, diálogo y demo), soporte completo de movimiento reducido.
- **SEO**: metadatos, Open Graph/Twitter con imagen `og.jpg` generada del hero, JSON-LD `Person`, favicon SVG propio.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) con `output: "export"` — sitio 100 % estático.
- React 18 + TypeScript.
- CSS a medida con custom properties (sin framework de UI).
- `next/font` para fuentes autoalojadas.

## Scripts

```bash
npm install       # instalar dependencias
npm run dev       # desarrollo en http://localhost:3000
npm run build     # build estático en ./out
npm run preview   # sirve ./out localmente (npx serve)
npm run typecheck # revisa tipos con tsc
```

## Deploy

El sitio se exporta a `out/`. En Netlify (u otro hosting estático):

- **Build command:** `npm run build`
- **Publish directory:** `out`

## Estructura

```text
src/app/
  layout.tsx              # fuentes, metadatos, JSON-LD, script de tema
  page.tsx                # una sola página: Hero, Enfoque, Proyectos, Stack, Trayectoria, Contacto
  globals.css             # sistema de diseño completo (tokens, componentes, animaciones, responsive)
  icon.svg                # favicon
  data/
    projects.ts           # los 10 proyectos (contenido, medios, categorías)
    site.ts               # enfoque, stack, trayectoria, certificaciones, marquee
  components/
    SiteHeader.tsx        # navegación fija + menú móvil
    ThemeToggle.tsx       # cambio de tema claro/oscuro
    Hero.tsx              # canvas de nodos + parallax + hero
    Marquee.tsx           # cinta de tecnologías con pausa
    Projects.tsx          # filtros + grid + View Transitions
    ProjectDialog.tsx     # caso de estudio en <dialog> nativo
    LimaClock.tsx         # hora de Lima en vivo (America/Lima)
    Icons.tsx             # iconografía SVG inline
  demo/contable/
    page.tsx              # metadatos de la demo (noindex)
    KipuDemo.tsx          # aplicación de demostración (Panel, Ingesta, SIRE, IGV & Renta)
    kipu.css              # estilos aislados bajo .kp
public/
  modelo.png              # recorte de Marlon para el hero
  Marlon-Ayala-CV.pdf     # CV descargable
  og.jpg                  # imagen Open Graph 1200×630
  brands/                 # marca de Codificado usada en la sección de actualidad
  projects/               # capturas optimizadas a WebP de los 10 proyectos
```

## Contenido y fuentes

- Los proyectos **Kipu** (demo), **Matemath**, **LSP Live**, **VetWeb**, **Club**, **Huawei ICT Academy**, **J.A.R.V.I.S. 2.0**, **Coso**, **NovaSmart** y **Mikhuna** son proyectos propios. No se incluyen forks.
- Las capturas de Kipu provienen de la ruta `/demo/contable` (datos ficticios). Las demás capturas son del propio portafolio, de los sitios públicos de cada proyecto o de los README de los repositorios de Marlon.
- La trayectoria y formación se basan en la información pública de su perfil profesional y en el contenido del portafolio anterior.
- `Kipu` es el nombre de demostración usado para la interfaz del SaaS contable; el producto real es privado.

## Créditos

Diseñado y programado en Lima, Perú. © 2026 Marlon Ayala.
