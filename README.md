# Marlon Ayala — Portafolio 2026

Portafolio personal de **Marlon Ayala** (Juan Marlon Ayala Veintemilla), ingeniero de software en Lima, Perú. Desarrollador de Sistemas y Analista de Datos en **Cotton Knit** y CEO de **Codificado**.

El enfoque es **presentarse, no venderse**: una identidad propia — *Atelier de sistemas*: tinta nocturna, cobre andino, lima eléctrica y azul cielo; tipografía editorial (Bricolage Grotesque, Instrument Serif, Instrument Sans, JetBrains Mono) y movimiento con propósito.

## Lo que incluye

- **Hero editorial** compacto (cabe en un primer viewport de portátil con las 3 medallas visibles): disco solar con inclinación 3D que sigue al cursor, recorte de Marlon, etiquetas flotantes con parallax y constelación de nodos en `<canvas>`.
- **Medallas en el perfil**: Huawei ICT Academy, AWS Academy y 3× Hackathon Winner, con logos reales.
- **Enfoque como banner de manifiesto**: una franja protagonista con “Pienso en sistemas, no en pantallas.” y el **+5 años de experiencia** en grande (sin tarjetas debajo).
- **Experiencia primero**: la trayectoria va justo debajo del hero; después el banner de enfoque, los proyectos y “Conecta conmigo”.
- **Tema claro / oscuro** ("Papel" y "Noche") persistente en `localStorage`, sin parpadeo al cargar.
- **Marquee de tecnologías** con control visible de pausa (WCAG 2.2.2).
- **7 proyectos** con **portadas diseñadas propias** (ningún diseño se repite) y **filtros por especialidad** (Todos · Producto & Web · Sistemas & Datos · IA & Cloud). Las capturas reales quedan como medios secundarios en el carrusel de cada caso. El filtrado usa la **View Transitions API** con fallback inmediato si el navegador no la soporta o el usuario pide menos movimiento:
  1. **SysckNet** — ERP textil legacy en producción (C# · WinForms · .NET, SQL Server/Oracle, Crystal Reports): stickers, packing lists, Recap vs Status PV y resúmenes para agente aduanero (portada ilustrativa creada desde la interfaz real; código y datos confidenciales).
  2. **Coso** — app de escritorio para Windows (Tauri 2 + Rust + TypeScript), +142 usuarios activos y aportes de la comunidad.
  3. **Campus Virtual** — Escuela de Material de Guerra y otras escuelas de la Villa Militar de Chorrillos.
  4. **Que Buena Peli** — streaming legal con una suscripción + Pluto TV; adquirido por un cliente.
  5. **App Cobrar** — cobranza para MYPES con WhatsApp y Yape; adquirida por varios emprendedores.
  6. **LSP Live** — lengua de señas peruana en tiempo real; ganador de hackatón (S/ 3,000).
  7. **Matemath** — migración de WordPress a React + Node.js (−60% LCP).
- **"Y hay más…"**: panel después de los proyectos que cuenta, sin mostrarlo, el trabajo de clientes bajo confidencialidad (+5 años de experiencia).
- **Casos de estudio en `<dialog>` nativo**: top layer, foco atrapado, `Esc`, cierre al hacer clic fuera (`closedby="any"` + fallback para Safari), animaciones de entrada/salida con `@starting-style`, `transition-behavior: allow-discrete` y `overlay`, carrusel con teclado (← →) y contador.
- **Trayectoria**: primero los dos trabajos actuales (Cotton Knit y Codificado) con "Hoy" resaltado, etiqueta "Actual" y brillo animado; después el resto. Formación (Universidad de Lima) y certificaciones (Huawei ICT Academy, AWS Academy) con logos reales.
- **Conecta conmigo**: sección de contacto personal (LinkedIn, GitHub y CV), sin lenguaje de ventas.
- **Animaciones ligadas al scroll** con `animation-timeline: view()` (solo dentro de `@supports` y `prefers-reduced-motion: no-preference`; si no hay soporte, el contenido se muestra normal).
- **Accesibilidad**: HTML semántico, skip link, foco visible, contraste AA verificado con axe-core (0 violaciones), soporte completo de movimiento reducido.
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
  page.tsx                # Hero, Enfoque, Proyectos, Trayectoria, Conecta conmigo
  globals.css             # sistema de diseño completo (tokens, componentes, animaciones, responsive)
  icon.svg                # favicon
  data/
    projects.ts           # los 7 proyectos (contenido, medios, categorías)
    site.ts               # medallas, enfoque, trayectoria, certificaciones, marquee
  components/
    SiteHeader.tsx        # navegación fija + menú móvil
    ThemeToggle.tsx       # cambio de tema claro/oscuro
    Hero.tsx              # canvas de nodos + parallax + hero + medallas
    Marquee.tsx           # cinta de tecnologías con pausa
    Projects.tsx          # filtros + grid + panel "Y hay más…" + View Transitions
    ProjectDialog.tsx     # caso de estudio en <dialog> nativo
    LimaClock.tsx         # hora de Lima en vivo (America/Lima)
    Icons.tsx             # iconografía SVG inline
public/
  modelo.png              # recorte de Marlon para el hero
  Marlon-Ayala-CV.pdf     # CV descargable
  og.jpg                  # imagen Open Graph 1200×630
  brands/                 # logos reales: AWS, Huawei, Universidad de Lima, Cotton Knit, marca de Codificado
  projects/               # portadas (banners) diseñadas y capturas reales optimizadas a WebP
```

## Contenido y fuentes

- **Portadas**: los banners de Coso, Campus Virtual, Que Buena Peli, App Cobrar, LSP Live y Matemath son diseños propios hechos para el portafolio; las capturas reales de cada producto se conservan como medios secundarios dentro del caso. La portada de SysckNet (`syscknet-1.webp`) recrea la interfaz real del ERP legacy (ventana WinForms de generación de stickers, Crystal Reports y ventana de Recap vs Status PV) con datos de ejemplo; `syscknet-2.webp` es un mapa ilustrativo de sus 17 áreas. No contienen información confidencial.
- **Coso**: datos públicos del proyecto (+142 usuarios activos y aportes de la comunidad). Capturas del sitio oficial.
- **Campus Virtual**: captura de la pantalla de acceso institucional proporcionada por Marlon.
- **Que Buena Peli**: proyecto adquirido por un cliente. Capturas de la interfaz del producto (marca de desarrollo en el repo: ULTRA), tomadas del repositorio local.
- **App Cobrar**: proyecto adquirido por varios emprendedores. Capturas del sitio en producción.
- **LSP Live** y **Matemath**: capturas propias del portafolio y de los repositorios de cada proyecto.
- La trayectoria, formación y certificaciones se basan en la información pública del perfil profesional y en el contenido del portafolio anterior. No se incluyen forks.

## Créditos

Diseñado y programado en Lima, Perú. © 2026 Marlon Ayala.
