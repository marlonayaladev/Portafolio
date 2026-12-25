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

export type MediaVariant = "default" | "club" | "mikhuna" | "seal";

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
  { id: "backend", label: "Backend & Datos" },
  { id: "ia", label: "IA & Cloud" },
];

export const CATEGORY_LABEL: Record<CategoryId, string> = {
  web: "Producto & Web",
  backend: "Backend & Datos",
  ia: "IA & Cloud",
};

export const PROJECTS: Project[] = [
  {
    id: "kipu",
    index: "01",
    title: "Kipu — Contabilidad y SUNAT para MYPES",
    tagline:
      "El SaaS B2B de Codificado que automatiza la ingesta, el cálculo y el cumplimiento tributario peruano: de tus comprobantes a SUNAT, sin doble digitación.",
    categories: ["web", "backend"],
    primaryCategory: "web",
    role: "CEO & Arquitecto de Software · Codificado",
    period: "May 2025 — Hoy",
    year: "2025 — Hoy",
    overview:
      "Kipu es la plataforma SaaS B2B de Codificado que automatiza la contabilidad y el cumplimiento tributario de MYPES peruanas. Captura comprobantes por XML, CDR, correo, foto o Clave SOL, calcula IGV y Renta según el régimen y período, y deja los registros y las declaraciones listos para SUNAT en un solo flujo. La interfaz que se muestra es una demostración con datos ficticios: el producto real es privado.",
    demoNote:
      "Interfaz de demostración con datos ficticios. El producto real es privado.",
    impact:
      "Un solo flujo de punta a punta —ingesta, cálculo y cumplimiento— para que una MYPE deje de perseguir comprobantes y empiece a decidir con números al día.",
    highlights: [
      "Ingesta multicanal: XML, CDR, correo, OCR y Clave SOL",
      "Cálculo de IGV y Renta por régimen y período",
      "Registros RVIE y RCE conciliados contra la propuesta de SUNAT",
      "Contabilidad y libros electrónicos desde la misma fuente",
      "Modo empresa y modo estudio multiempresa",
    ],
    stack: ["SaaS B2B", "SUNAT", "Automatización contable", "Multiempresa", "PWA"],
    media: [
      {
        type: "image",
        src: "/projects/kipu-1.webp",
        alt: "Panel general de Kipu con el resumen del período",
      },
      {
        type: "image",
        src: "/projects/kipu-2.webp",
        alt: "Bandeja de ingesta de comprobantes de Kipu",
      },
      {
        type: "image",
        src: "/projects/kipu-3.webp",
        alt: "Conciliación SIRE (RVIE y RCE) en Kipu",
      },
    ],
    mediaVariant: "default",
    stat: { value: "SUNAT", label: "de la ingesta al cumplimiento" },
    links: [
      {
        label: "Abrir demo interactiva",
        href: "/demo/contable",
        variant: "primary",
      },
    ],
  },
  {
    id: "matemath",
    index: "02",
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
  {
    id: "lsp-live",
    index: "03",
    title: "LSP Live — Lengua de señas en tiempo real",
    tagline:
      "Intérprete de lengua de señas peruana que corre 100% en el navegador: MediaPipe detecta manos y torso, y un clasificador temporal traduce a texto.",
    categories: ["ia", "web"],
    primaryCategory: "ia",
    role: "Desarrollo Full-Stack · Edge AI",
    period: "2026",
    year: "2026",
    overview:
      "Una aplicación web que convierte la webcam en un intérprete de señas. Detecta dos manos (21 puntos cada una) y la pose del torso en tiempo real, normaliza las coordenadas y compara la secuencia de movimiento con las muestras grabadas mediante k-NN + DTW. El vocabulario, las muestras y el historial viven en el propio equipo: sin servidor, sin nube y sin enviar un solo frame a internet.",
    impact:
      "Reconocimiento en vivo con procesamiento 100% local. La demo funciona sin instalar nada, sin servidor y sin depender de un teléfono: una base real para herramientas de accesibilidad.",
    highlights: [
      "MediaPipe: dos manos (21 landmarks c/u) + pose del torso",
      "Clasificador temporal k-NN + DTW con nivel de confianza",
      "Entrenamiento en la app: una seña nueva en pocos segundos",
      "Historial exportable a .txt y PDF; accesibilidad como eje",
    ],
    stack: ["React", "Vite", "MediaPipe", "k-NN + DTW", "Edge AI"],
    media: [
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
    stat: { value: "100%", label: "en el navegador" },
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
    id: "vetweb",
    index: "04",
    title: "VetWeb — Gestión clínica veterinaria",
    tagline:
      "Arquitectura Full-Stack para clínicas veterinarias sobre .NET y SQL Server: citas, pacientes, servicios y métricas en un solo sistema.",
    categories: ["backend"],
    primaryCategory: "backend",
    role: "Arquitecto Backend & Datos",
    period: "2025",
    year: "2025",
    overview:
      "Diseño y desarrollo de un ecosistema Full-Stack robusto bajo .NET y SQL Server para la gestión crítica de servicios veterinarios. Implementé una arquitectura en capas que asegura la integridad de los datos y la automatización de flujos médicos complejos, con un dashboard de indicadores para la toma de decisiones.",
    impact:
      "Persistencia con transaccionalidad garantizada, reducción del 40% en errores de registros clínicos y menor latencia en consultas complejas.",
    highlights: [
      "Dashboard de clientes, mascotas, empleados y citas",
      "Gestión de citas, servicios, especies y razas",
      "Arquitectura en capas con integridad transaccional",
      "Consultas optimizadas y reportes de gestión",
    ],
    stack: [
      ".NET",
      "SQL Server",
      "Entity Framework",
      "Backend",
      "Modelado de datos",
    ],
    media: [
      {
        type: "image",
        src: "/projects/vetweb-1.webp",
        alt: "Dashboard de VetWeb con indicadores de la clínica",
      },
      {
        type: "image",
        src: "/projects/vetweb-2.webp",
        alt: "Módulo de gestión de VetWeb",
      },
      {
        type: "image",
        src: "/projects/vetweb-3.webp",
        alt: "Módulo de citas y servicios de VetWeb",
      },
      {
        type: "image",
        src: "/projects/vetweb-4.webp",
        alt: "Reportes y listados de VetWeb",
      },
    ],
    mediaVariant: "default",
    stat: { value: "−40%", label: "errores en registros clínicos" },
    links: [
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/Sistema-Vet",
        variant: "primary",
      },
    ],
  },
  {
    id: "club",
    index: "05",
    title: "Club — Red social universitaria",
    tagline:
      "Arquitectura reactiva para interacciones sociales en tiempo real. Producto en desarrollo, hoy bajo confidencialidad.",
    categories: ["web"],
    primaryCategory: "web",
    confidential: true,
    role: "Lead Designer · Confidencial",
    period: "En desarrollo",
    year: "Próximamente",
    overview:
      "Red social universitaria con una arquitectura reactiva pensada para interacciones sociales en tiempo real. El producto sigue en desarrollo activo; por ahora su detalle es confidencial y se irá mostrando cuando esté listo.",
    highlights: [
      "Arquitectura reactiva y estado en tiempo real",
      "Diseño de producto y sistema de interacción",
      "En desarrollo activo",
    ],
    stack: ["React", "Tiempo real", "Diseño de producto", "Confidencial"],
    media: [
      {
        type: "image",
        src: "/projects/club-mark.webp",
        alt: "Marca de Club, red social universitaria",
      },
    ],
    mediaVariant: "club",
    links: [],
  },
  {
    id: "huawei",
    index: "06",
    title: "Cloud & AI Services — Huawei ICT Academy",
    tagline:
      "Infraestructura cloud y servicios de IA: arquitecturas escalables, nubes híbridas y auto-escalado para cargas críticas.",
    categories: ["ia"],
    primaryCategory: "ia",
    role: "Formación · Huawei ICT Academy & AWS Academy",
    period: "2026",
    year: "2026",
    overview:
      "Especialización activa en el diseño de arquitecturas escalables y servicios de inteligencia artificial sobre nubes híbridas. El enfoque está en la migración de microservicios y en la implementación de modelos de aprendizaje automático para optimizar procesos operativos, junto con las bases de AWS Academy y Huawei ICT Academy.",
    impact:
      "Entornos de prueba con auto-escalado y alta disponibilidad, integrando cómputo elástico para sostener un SLA del 99.9% en aplicaciones críticas.",
    highlights: [
      "Cloud Computing · AWS Ecosystem · Huawei Cloud",
      "IA aplicada e Infraestructura como Código",
      "Auto-escalado y alta disponibilidad",
      "Formación Huawei ICT Academy + AWS Academy",
    ],
    stack: ["Huawei Cloud", "AWS", "IA", "Cloud Computing", "DevOps"],
    media: [
      {
        type: "image",
        src: "/projects/huawei-cert.webp",
        alt: "Certificación de Huawei ICT Academy",
      },
      {
        type: "image",
        src: "/projects/huawei-mark.webp",
        alt: "Logos de AWS y Huawei",
      },
    ],
    mediaVariant: "seal",
    stat: { value: "99.9%", label: "SLA objetivo en cloud" },
    links: [],
  },
  {
    id: "jarvis",
    index: "07",
    title: "J.A.R.V.I.S. 2.0 — Asistente de voz",
    tagline:
      "Asistente estilo Iron Man para Windows: IA en la nube, voz neural en español y un HUD holográfico que controla tu PC.",
    categories: ["ia"],
    primaryCategory: "ia",
    role: "Desarrollador · IA & Automatización",
    period: "2026",
    year: "2026",
    overview:
      "Un asistente de voz para Windows inspirado en Iron Man: le hablas, entiende y controla tu PC. Combina IA en la nube (Groq + Llama 3.3 70B), voz neural en español y un HUD holográfico dibujado en tiempo real con telemetría del sistema. Proyecto open source bajo licencia MIT.",
    highlights: [
      "HUD con reactor arc, telemetría de CPU, RAM y disco",
      "IA en la nube con Groq + Llama 3.3 70B",
      "Voz neural en español y activación por palabra clave",
      "Control de aplicaciones, música y clima por voz",
      "Licencia MIT",
    ],
    stack: ["Python", "Groq", "Llama 3.3", "Voz neural", "Windows"],
    media: [
      {
        type: "image",
        src: "/projects/jarvis-1.webp",
        alt: "HUD holográfico de J.A.R.V.I.S. procesando un comando de voz",
      },
      {
        type: "image",
        src: "/projects/jarvis-2.webp",
        alt: "HUD de J.A.R.V.I.S. durante una conversación",
      },
      {
        type: "image",
        src: "/projects/jarvis-3.webp",
        alt: "Centro de control de J.A.R.V.I.S.",
      },
    ],
    mediaVariant: "default",
    stat: { value: "MIT", label: "open source" },
    links: [
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/JARVIS",
        variant: "primary",
      },
    ],
  },
  {
    id: "coso",
    index: "08",
    title: "Coso — La isla que le falta a Windows",
    tagline:
      "Música, agenda, recordatorios, correo y agentes de código en una isla flotante. Gratis, local por diseño y sin cuentas.",
    categories: ["web"],
    primaryCategory: "web",
    role: "Creador del producto",
    period: "2026",
    year: "2026",
    overview:
      "Coso reúne en una sola isla lo que normalmente obliga a abrir diez ventanas: control de música, agenda de Google Calendar, recordatorios, correo y agentes de código. Es un producto para Windows 10/11, gratuito, local por diseño y sin telemetría, con sitio oficial y descargas públicas.",
    highlights: [
      "Isla flotante con música, agenda, recordatorios y correo",
      "Agentes de código integrados",
      "Local por diseño: sin cuentas ni telemetría",
      "Sitio oficial, descargas y releases para Windows 10/11",
    ],
    stack: ["Windows 10/11", "Producto local", "Sitio oficial", "HTML"],
    media: [
      {
        type: "image",
        src: "/projects/coso-1.webp",
        alt: "Portada del sitio oficial de Coso",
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
    stat: { value: "0", label: "cuentas y telemetría" },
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
    id: "novasmart",
    index: "09",
    title: "NovaSmart — Sitio corporativo",
    tagline:
      "Web corporativa para un distribuidor autorizado Claro: catálogo de fibra óptica, promociones, equipo y bolsa de trabajo.",
    categories: ["web"],
    primaryCategory: "web",
    role: "Desarrollo Web",
    period: "2026",
    year: "2026",
    overview:
      "Sitio web corporativo e informativo para Nova Smart (distribuidor autorizado Claro / Consorcio Claro Perú), especializado en comercialización e instalación de fibra óptica FTTH/HFC. Incluye catálogo de 37 planes, carrusel de promociones, galería del equipo, secciones de servicios y bolsa de trabajo.",
    highlights: [
      "Catálogo de 37 planes de fibra óptica",
      "Carrusel de promociones y descuentos",
      "Galería interactiva del equipo y bolsa de trabajo",
      "Construido con Astro y componentes modulares",
    ],
    stack: ["Astro", "Catálogo", "Sitio corporativo", "Responsive"],
    media: [
      {
        type: "image",
        src: "/projects/novasmart-1.webp",
        alt: "Portada del sitio corporativo de NovaSmart",
      },
      {
        type: "image",
        src: "/projects/novasmart-2.webp",
        alt: "Sección de descuentos y servicios de NovaSmart",
      },
    ],
    mediaVariant: "default",
    stat: { value: "37", label: "planes de fibra en catálogo" },
    links: [
      {
        label: "Visitar NovaSmart",
        href: "https://nova-smart-ecru.vercel.app/",
        variant: "primary",
      },
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/NovaSmart",
        variant: "ghost",
      },
    ],
  },
  {
    id: "mikhuna",
    index: "10",
    title: "Mikhuna — Tu semana, resuelta",
    tagline:
      "App para quien no sabe qué cocinar: plan semanal con IA según tu perfil, presupuesto en soles y delivery cuando no quieres cocinar.",
    categories: ["backend", "ia"],
    primaryCategory: "backend",
    role: "Desarrollo Mobile & Full-Stack",
    period: "2026",
    year: "2026",
    overview:
      "«Mikhuna» viene del quechua y significa «comida». Una app móvil construida con Expo + React Native y Supabase que arma tu semana según quién eres y qué objetivo tienes, calcula tu presupuesto en soles, te dice dónde comprar cada ingrediente y te ofrece delivery si no quieres cocinar. La IA (Gemini) personaliza el plan.",
    highlights: [
      "Plan semanal personalizado con Gemini",
      "Presupuesto en soles y lista de compras por ingredientes",
      "Recetas peruanas y pedidos con delivery",
      "Autenticación y base de datos con Supabase",
      "Expo SDK 57 · React Native · TypeScript",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "Gemini"],
    media: [
      {
        type: "image",
        src: "/projects/mikhuna-1.webp",
        alt: "Pantalla de inicio de Mikhuna con el plan semanal",
      },
      {
        type: "image",
        src: "/projects/mikhuna-2.webp",
        alt: "Pantalla de planificación semanal con IA de Mikhuna",
      },
      {
        type: "image",
        src: "/projects/mikhuna-3.webp",
        alt: "Receta y presupuesto en Mikhuna",
      },
      {
        type: "image",
        src: "/projects/mikhuna-4.webp",
        alt: "Pantalla de exploración de Mikhuna",
      },
    ],
    mediaVariant: "mikhuna",
    stat: { value: "IA", label: "plan semanal a tu medida" },
    links: [
      {
        label: "Ver repositorio",
        href: "https://github.com/marlonayaladev/mikhuna",
        variant: "primary",
      },
    ],
  },
];
