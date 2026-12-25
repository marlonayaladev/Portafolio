export type CategoryId = "web" | "backend" | "ia";
export type FilterId = "all" | CategoryId;

export type MediaItem =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; alt: string; poster?: string };

export type ProjectLink = {
  label: string;
  href: string;
  variant: "primary" | "ghost";
};

export type MediaVariant = "default" | "campus";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  categories: CategoryId[];
  primaryCategory: CategoryId;
  confidential?: boolean;
  role: string;
  period: string;
  year: string;
  overview: string;
  demoNote?: string;
  impact?: string;
  highlights?: string[];
  stack: string[];
  media: MediaItem[];
  mediaVariant?: MediaVariant;
  stat?: { value: string; label: string };
  links: ProjectLink[];
}

export const CATEGORIES: { id: FilterId; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "web", label: "Producto & Web" },
  { id: "backend", label: "Sistemas & Datos" },
  { id: "ia", label: "IA & Cloud" },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  web: "Producto & Web",
  backend: "Sistemas & Datos",
  ia: "IA & Cloud",
};

export const PROJECTS: Project[] = [
  {
    id: "syscknet",
    index: "01",
    title: "SysckNet — ERP textil legacy en producción",
    tagline:
      "El sistema del que dependen varias áreas de una operación textil completa: una app legacy en C# y WinForms que conecta 17 áreas. Desarrollo funciones para automatizar procesos y hoy estoy a cargo del 100% del aplicativo.",
    categories: ["backend"],
    primaryCategory: "backend",
    role: "Encargado al 100% del aplicativo · Desarrollador de Sistemas",
    period: "2026 — Hoy",
    year: "Actual",
    overview:
      "SysckNet es el sistema empresarial legacy —C# y WinForms sobre .NET, con SQL Server y Oracle— del que dependen las distintas áreas de una operación textil: Comercial, Logística, Acabados, Exportaciones, Planeamiento, Desarrollo de Tela, Calidad, Finanzas y más. Genera stickers de exportación con Crystal Reports, packing lists, resúmenes para el agente aduanero y conciliaciones como Recap vs Status PV. Desarrollo nuevas funciones para automatizar y facilitar el proceso de varias áreas, y hoy soy el encargado al 100% de la aplicación: la mantengo óptima y estable, consciente de lo grande y crítica que es para quienes la usan todos los días. El código y los datos son confidenciales; la portada es ilustrativa.",
    demoNote:
      "Código y datos confidenciales de la empresa. Portada ilustrativa basada en la interfaz real del sistema; los datos son de ejemplo.",
    impact:
      "Automatización de procesos en múltiples áreas y continuidad operativa: soy el responsable de mantener SysckNet óptimo y estable para todas las áreas que dependen de él.",
    highlights: [
      "Stickers y etiquetas de exportación con Crystal Reports",
      "Conciliación Recap vs Status PV: cantidades, precios y fechas por estilo, color y talla",
      "Packing lists y resúmenes de pedidos para el agente aduanero",
      "Módulos por área: Comercial, Logística, Acabados, Exportaciones, Planeamiento, Calidad, Finanzas y EDI",
      "Nuevas funciones para automatizar y facilitar el proceso de varias áreas",
      "Encargado al 100% del aplicativo: desarrollo, mejoras y mantenimiento",
    ],
    stack: ["C# · .NET", "WinForms", "SQL Server · Oracle", "Crystal Reports", "Packing · EDI", "ASP.NET MVC"],
    media: [
      {
        type: "image",
        src: "/projects/syscknet-1.webp",
        alt: "Portada ilustrativa de SysckNet con la ventana WinForms de generación de stickers y Crystal Reports",
      },
      {
        type: "image",
        src: "/projects/syscknet-2.webp",
        alt: "Mapa ilustrativo de las 17 áreas conectadas de SysckNet",
      },
    ],
    mediaVariant: "default",
    stat: { value: "100%", label: "a cargo de SysckNet" },
    links: [],
  },
  {
    id: "coso",
    index: "02",
    title: "Coso — La isla que le falta a Windows",
    tagline:
      "Música, agenda, recordatorios, correo y agentes de código en una isla que vive en el borde superior de Windows. Gratis, local por diseño y sin cuentas.",
    categories: ["web"],
    primaryCategory: "web",
    role: "Creador del producto · Codificado",
    period: "2026",
    year: "2026",
    overview:
      "Coso es una app de escritorio para Windows 10/11 —hecha con Tauri 2, Rust y TypeScript— que reúne en una sola isla lo que normalmente obliga a abrir diez ventanas: música, agenda de Google Calendar, recordatorios, correo, Drive y agentes de código. Es gratuita, local por diseño y sin cuentas. Hoy tiene más de 142 usuarios activos y ha recibido aportes económicos de una comunidad que decidió apoyar el proyecto.",
    impact:
      "Más de 142 usuarios activos y aportes económicos de la comunidad: un producto independiente que se sostiene por su utilidad y por la gente que lo usa a diario.",
    highlights: [
      "Más de 142 usuarios activos",
      "Aportes económicos de parte de la comunidad",
      "Isla flotante con música, agenda, recordatorios, correo y Drive",
      "Agentes de código integrados y 18 disfraces para la mascota",
      "Local por diseño: claves en Windows Credential Manager y cero telemetría",
    ],
    stack: ["Tauri 2", "Rust", "TypeScript", "Windows 10/11", "Producto local"],
    media: [
      {
        type: "image",
        src: "/projects/coso-banner.webp",
        alt: "Portada de Coso: icono, nombre y la frase La isla que le faltaba a Windows",
      },
      {
        type: "image",
        src: "/projects/coso-1.webp",
        alt: "Sitio oficial de Coso",
      },
      {
        type: "image",
        src: "/projects/coso-2.webp",
        alt: "Sección de funciones del sitio de Coso",
      },
      {
        type: "image",
        src: "/projects/coso-3.webp",
        alt: "La isla de Coso con música y agenda",
      },
    ],
    mediaVariant: "default",
    stat: { value: "142+", label: "usuarios activos" },
    links: [
      {
        label: "Visitar el sitio",
        href: "https://marlonayaladev.github.io/coso-site/",
        variant: "primary",
      },
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/coso-site",
        variant: "ghost",
      },
    ],
  },
  {
    id: "campus-virtual",
    index: "03",
    title: "Campus Virtual — Escuela de Material de Guerra",
    tagline:
      "Campus virtual integral para alumnos y docentes de la Escuela de Material de Guerra y otras escuelas de la Villa Militar de Chorrillos.",
    categories: ["web", "backend"],
    primaryCategory: "web",
    role: "Programador Full-Stack · Ejército del Perú",
    period: "Feb — Abr 2026",
    year: "2026",
    overview:
      "Primer campus virtual integral para alumnos y docentes de la Escuela de Material de Guerra y otras escuelas de la Villa Militar de Chorrillos. Centraliza la gestión académica en un solo lugar: sesiones, cursos, secciones, asistencia, exámenes, calificaciones, avisos y reportes, con roles y permisos diferenciados para administradores, docentes y alumnos. Lo desplegué en producción con ingesta de datos históricos desde Excel, autenticación con Google y tableros de análisis en Power BI.",
    impact:
      "Un solo campus para varias escuelas de la Villa Militar: la información académica dejó de vivir en archivos dispersos y pasó a estar disponible en tiempo real para alumnos y docentes.",
    highlights: [
      "Gestión académica integral para alumnos y docentes",
      "Desplegado para la Escuela de Material de Guerra y otras escuelas de la Villa Militar de Chorrillos",
      "Roles y permisos: administración, docentes y alumnos",
      "Ingesta de datos desde Excel, Google Auth y tableros en Power BI",
    ],
    stack: ["Laravel · PHP", "Blade", "MySQL", "Bootstrap", "Google Auth", "Power BI"],
    media: [
      {
        type: "image",
        src: "/projects/campus-banner.webp",
        alt: "Portada del Campus Virtual de la Escuela de Material de Guerra",
      },
      {
        type: "image",
        src: "/projects/campus-1.webp",
        alt: "Pantalla de acceso del Campus Virtual de la Escuela de Material de Guerra",
      },
    ],
    mediaVariant: "campus",
    stat: { value: "1.er", label: "campus virtual integral de la Villa Militar" },
    links: [],
  },
  {
    id: "que-buena-peli",
    index: "04",
    title: "Que Buena Peli — Streaming sin fricción",
    tagline:
      "Una suscripción, todas las plataformas: el catálogo de Netflix, Disney+, HBO y más en un solo lugar, de forma legal, más TV gratis por Pluto TV. Proyecto adquirido por un cliente.",
    categories: ["web"],
    primaryCategory: "web",
    role: "Desarrollador Full-Stack · Proyecto adquirido",
    period: "2026",
    year: "2026",
    overview:
      "Plataforma de streaming que propone una forma legal de ver el catálogo de varias plataformas —Netflix, Disney+, HBO y más— con una sola suscripción, complementada con TV gratis y legal por Pluto TV. Incluye catálogo de películas y series, buscador, reproductor con múltiples fuentes, salas para ver en grupo y acceso con contraseña. El proyecto nació en el repo como ULTRA y fue adquirido por un cliente, que hoy lo opera comercialmente como Que Buena Peli.",
    demoNote:
      "Proyecto adquirido por un cliente. Capturas de la interfaz del producto.",
    impact:
      "Adquirido por un cliente: pasó de idea de producto a una plataforma en operación comercial.",
    highlights: [
      "Adquirido por un cliente",
      "Catálogo de películas y series con datos de TMDB",
      "Reproductor con múltiples fuentes y salas para ver en grupo",
      "TV gratis y legal por Pluto TV",
      "Buscador, filtros y acceso con contraseña",
    ],
    stack: ["React", "Vite", "Node.js · Express", "TMDB", "Firebase", "Tailwind CSS"],
    media: [
      {
        type: "image",
        src: "/projects/quebuena-banner.webp",
        alt: "Portada de Que Buena Peli: una suscripción, todas las plataformas y TV gratis por Pluto TV",
      },
      {
        type: "image",
        src: "/projects/quebuena-1.webp",
        alt: "Pantalla de inicio de Que Buena Peli con el carrusel de tendencias",
      },
      {
        type: "image",
        src: "/projects/quebuena-2.webp",
        alt: "Catálogo de películas de Que Buena Peli",
      },
      {
        type: "image",
        src: "/projects/quebuena-3.webp",
        alt: "Pantalla de acceso de Que Buena Peli",
      },
    ],
    mediaVariant: "default",
    stat: { value: "Adquirido", label: "por un cliente" },
    links: [
      {
        label: "Visitar Que Buena Peli",
        href: "https://que-buena-peli.onrender.com/",
        variant: "primary",
      },
    ],
  },
  {
    id: "app-cobrar",
    index: "05",
    title: "App Cobrar — Cobranza simple para MYPES",
    tagline:
      "Cobra lo que te deben sin perseguir a nadie: aviso diario de vencimientos, recordatorio por WhatsApp con link de pago y confirmación de pagos por Yape. Adquirida por varios emprendedores.",
    categories: ["web", "backend"],
    primaryCategory: "web",
    role: "Desarrollador Full-Stack · Adquirido por emprendedores",
    period: "2026",
    year: "2026",
    overview:
      "Aplicación de cobranza pensada para pequeños negocios del Perú. Cargas tus deudores una vez y la app hace el resto: cada mañana te avisa qué vence hoy y qué ya venció, envía el recordatorio por WhatsApp con el link de pago en un solo toque y te deja confirmar el pago por Yape cuando llega el comprobante. Incluye resumen de cartera por antigüedad, página pública de pago para el deudor, notificaciones push, planes por uso y un modo asistido sin costo por mensaje.",
    impact:
      "Adquirida por varios emprendedores: una herramienta lista para que cualquier negocio cobre a tiempo sin perseguir a sus clientes.",
    highlights: [
      "Adquirida por varios emprendedores",
      "Resumen de cartera: vencido, esta semana y más adelante",
      "Recordatorio por WhatsApp (wa.me) con link de pago y confirmación por Yape",
      "Página pública del deudor con QR, captura y aviso de pago",
      "PWA con notificaciones push y aviso diario a las 8:00 a. m.",
      "Next.js 16, Supabase (Postgres + RLS) y Vercel Cron",
    ],
    stack: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS 4", "PWA", "Vercel"],
    media: [
      {
        type: "image",
        src: "/projects/appcobrar-banner.webp",
        alt: "Portada de App Cobrar: cobra lo que te deben sin perseguir a nadie",
      },
      {
        type: "image",
        src: "/projects/appcobrar-1.webp",
        alt: "Sitio de App Cobrar con el resumen de cartera",
      },
      {
        type: "image",
        src: "/projects/appcobrar-2.webp",
        alt: "Pantalla de acceso de App Cobrar",
      },
    ],
    mediaVariant: "default",
    stat: { value: "Adquirida", label: "por varios emprendedores" },
    links: [
      {
        label: "Visitar App Cobrar",
        href: "https://app-cobrar-lyart.vercel.app/",
        variant: "primary",
      },
    ],
  },
  {
    id: "lsp-live",
    index: "06",
    title: "LSP Live — Lengua de señas peruana en tiempo real",
    tagline:
      "Intérprete de lengua de señas peruana que corre 100% en el navegador. Con este proyecto ganamos una hackatón de S/ 3,000 y logramos una conversación fluida, con jergas peruanas, con una persona sorda.",
    categories: ["ia", "web"],
    primaryCategory: "ia",
    role: "Desarrollo Full-Stack · Edge AI",
    period: "2026",
    year: "2026",
    overview:
      "Una aplicación web que convierte la webcam en un intérprete de señas peruana. Detecta dos manos (21 puntos cada una) y la pose del torso en tiempo real, normaliza las coordenadas y compara la secuencia de movimiento con las muestras grabadas mediante k-NN + DTW. El vocabulario, las muestras y el historial viven en el propio equipo: sin servidor, sin nube y sin enviar un solo frame a internet. Con este proyecto mi equipo y yo ganamos una hackatón con un premio de S/ 3,000: llegamos a tener una conversación fluida, incluso con jergas peruanas, con una persona sorda.",
    impact:
      "Ganador de una hackatón con un premio de S/ 3,000: una conversación fluida, con jergas peruanas, con una persona sorda. Y todo corre 100% local en el navegador.",
    highlights: [
      "Ganador de hackatón · premio de S/ 3,000 para el equipo",
      "Conversación real y fluida, con jergas peruanas, con una persona sorda",
      "MediaPipe: dos manos + torso; clasificador temporal k-NN + DTW",
      "Entrenamiento en la app, historial exportable y 100% local",
    ],
    stack: ["React", "Vite", "MediaPipe", "k-NN + DTW", "Edge AI"],
    media: [
      {
        type: "image",
        src: "/projects/lsp-banner.webp",
        alt: "Portada de LSP Live con una mano de landmarks y la seña HOLA detectada",
      },
      {
        type: "image",
        src: "/projects/lsp-live-1.webp",
        alt: "Pantalla de reconocimiento en vivo de LSP Live",
      },
      {
        type: "image",
        src: "/projects/lsp-live-2.webp",
        alt: "Pantalla de entrenamiento de señas en LSP Live",
      },
      {
        type: "image",
        src: "/projects/lsp-live-3.webp",
        alt: "Historial de traducciones de LSP Live",
      },
    ],
    mediaVariant: "default",
    stat: { value: "S/ 3,000", label: "premio de hackatón" },
    links: [
      {
        label: "Abrir demo en vivo",
        href: "https://marlonayaladev.github.io/lsp-live/",
        variant: "primary",
      },
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/lsp-live",
        variant: "ghost",
      },
    ],
  },
  {
    id: "matemath",
    index: "07",
    title: "Matemath — Plataforma educativa",
    tagline:
      "Reingeniería completa de la plataforma: migración total de WordPress a React + Node.js con componentes reutilizables y carga optimizada.",
    categories: ["web", "backend"],
    primaryCategory: "web",
    role: "Desarrollador Junior · Matemath",
    period: "Jul 2025 — Ene 2026",
    year: "2025 — 2026",
    overview:
      "Lideré la reingeniería integral de la plataforma educativa: migré un monolito en WordPress hacia una arquitectura desacoplada con React y Node.js, eliminando deuda técnica y mejorando la experiencia de aprendizaje digital. Diseñé e implementé una nueva arquitectura de componentes reutilizables y una interfaz completamente responsive y accesible.",
    impact:
      "Reducción del 60% en los tiempos de carga (LCP) y una base escalable para soportar miles de estudiantes concurrentes sin degradar el rendimiento.",
    highlights: [
      "Migración total de WordPress a React + Node.js",
      "Arquitectura de componentes reutilizables",
      "Interfaz responsive y accesible de punta a punta",
      "Optimización de Web Vitals y tiempos de carga",
    ],
    stack: ["React", "Node.js", "Web Vitals", "Arquitectura de componentes"],
    media: [
      {
        type: "image",
        src: "/projects/matemath-banner.webp",
        alt: "Portada de Matemath: −60% en tiempo de carga tras migrar de WordPress a React y Node.js",
      },
      {
        type: "image",
        src: "/projects/matemath-1.webp",
        alt: "Portada de la plataforma Matemath",
      },
      {
        type: "image",
        src: "/projects/matemath-2.webp",
        alt: "Sección de programas académicos de Matemath en producción",
      },
      {
        type: "image",
        src: "/projects/matemath-3.webp",
        alt: "Diseño de la nueva landing de Matemath en Figma",
      },
    ],
    mediaVariant: "default",
    stat: { value: "−60%", label: "tiempo de carga (LCP)" },
    links: [
      {
        label: "Visitar Matemath",
        href: "https://www.matemathweb.com/",
        variant: "primary",
      },
    ],
  },
];
