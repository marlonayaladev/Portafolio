export const SOCIALS = {
  github: "https://github.com/marlonayaladev",
  linkedin: "https://www.linkedin.com/in/marlon-ayala/",
  cv: "/Marlon-Ayala-CV.pdf",
} as const;

export type AccentId = "web" | "backend" | "ia" | "neutral";

export interface Pillar {
  num: string;
  title: string;
  text: string;
  tags: string[];
  accent: AccentId;
  icon: "layers" | "workflow" | "compass";
}

export const PILLARS: Pillar[] = [
  {
    num: "01",
    title: "Arquitectura que aguanta",
    text: "Modernizo monolitos y diseño ecosistemas Full-Stack donde la integridad transaccional y la disponibilidad de los datos no se negocian.",
    tags: ["Sistemas críticos", "Alta disponibilidad"],
    accent: "backend",
    icon: "layers",
  },
  {
    num: "02",
    title: "Del requerimiento a producción",
    text: "Cubro el ciclo completo (SDLC): traduzco requerimientos complejos en aplicaciones escalables, rápidas y mantenibles, con foco en rendimiento real.",
    tags: ["SDLC", "Web Vitals"],
    accent: "web",
    icon: "workflow",
  },
  {
    num: "03",
    title: "Producto con criterio",
    text: "Como CEO de Codificado lidero una firma peruana de ingeniería de software. Construimos SaaS B2B: nuestra plataforma contable automatiza el cumplimiento tributario de MYPES peruanas ante SUNAT.",
    tags: ["CEO · Codificado", "SaaS B2B · SUNAT"],
    accent: "ia",
    icon: "compass",
  },
];

export interface StackGroup {
  title: string;
  accent: AccentId;
  items: string[];
}

export const STACK_GROUPS: StackGroup[] = [
  {
    title: "Interfaz",
    accent: "web",
    items: [
      "React",
      "Next.js",
      "Astro",
      "Vite",
      "React Native",
      "Expo",
      "Tailwind CSS",
      "Diseño responsive",
    ],
  },
  {
    title: "Servidor & datos",
    accent: "backend",
    items: [
      "Node.js",
      ".NET",
      "SQL Server",
      "MySQL",
      "Firebase",
      "Supabase",
      "Power BI",
      "APIs REST",
    ],
  },
  {
    title: "Cloud & IA",
    accent: "ia",
    items: [
      "AWS Academy",
      "Huawei Cloud",
      "MediaPipe",
      "Gemini",
      "Ollama",
      "Groq · Llama",
      "Edge AI",
    ],
  },
  {
    title: "Criterio",
    accent: "neutral",
    items: [
      "Arquitectura Full-Stack",
      "SDLC",
      "Migración legacy",
      "Seguridad & RBAC",
      "Web Vitals",
      "Git & GitHub",
      "Accesibilidad",
    ],
  },
];

export interface TimelineItem {
  period: string;
  current?: boolean;
  accent: AccentId;
  role: string;
  company: string;
  text: string;
  tags: string[];
}

export const TIMELINE: TimelineItem[] = [
  {
    period: "May 2025 — Hoy",
    current: true,
    accent: "web",
    role: "CEO & Arquitecto de Software",
    company: "Codificado",
    text: "Fundé y lidero una firma peruana de ingeniería de software especializada en SaaS B2B. Diseño la arquitectura de nuestra plataforma contable —automatización de procesos vinculados a SUNAT para MYPES— y lidero al equipo auditando cada entrega.",
    tags: ["CEO", "SaaS B2B", "SUNAT"],
  },
  {
    period: "May 2026 — Hoy",
    current: true,
    accent: "backend",
    role: "Desarrollador de Sistemas & Analista de Datos",
    company: "Cotton Knit",
    text: "Desarrollo de sistemas y análisis de datos para el sector textil peruano.",
    tags: ["Sistemas", "Datos"],
  },
  {
    period: "Feb — Abr 2026",
    accent: "ia",
    role: "Programador Full-Stack",
    company: "Ejército del Perú",
    text: "Lideré la creación del primer Campus Virtual integral para alumnos y docentes de la Villa Militar: ingesta de datos en Node.js hacia Firebase, RBAC con Google Auth, React y tableros en Power BI.",
    tags: ["Node.js", "Firebase", "Power BI"],
  },
  {
    period: "Jul 2025 — Ene 2026",
    accent: "web",
    role: "Desarrollador Junior",
    company: "Matemath",
    text: "Impulsé la migración total de WordPress a React, diseñé la arquitectura de componentes reutilizables y optimicé los tiempos de carga.",
    tags: ["React", "Arquitectura"],
  },
  {
    period: "2024 — 2025",
    accent: "backend",
    role: "Desarrollador Freelance",
    company: "Autónomo",
    text: "Bases de datos MySQL, APIs y desarrollo web a medida para clientes.",
    tags: ["MySQL", "APIs"],
  },
];

export interface Certification {
  org: string;
  name: string;
  detail: string;
  accent: AccentId;
}

export const CERTIFICATIONS: Certification[] = [
  {
    org: "Huawei",
    name: "Huawei ICT Academy",
    detail: "Cloud Infrastructure & AI Services · 2026",
    accent: "backend",
  },
  {
    org: "AWS",
    name: "AWS Academy",
    detail: "Cloud · 2026",
    accent: "ia",
  },
];

export const MARQUEE_ITEMS = [
  "React",
  "TypeScript",
  "Node.js",
  ".NET",
  "SQL Server",
  "AWS",
  "Huawei Cloud",
  "MediaPipe",
  "React Native",
  "Supabase",
  "Astro",
  "Power BI",
];
