export const SOCIALS = {
  github: "https://github.com/marlonayaladev",
  linkedin: "https://www.linkedin.com/in/marlon-ayala/",
  cv: "/Marlon-Ayala-CV.pdf",
} as const;

export type AccentId = "web" | "backend" | "ia" | "neutral";

export interface Medal {
  id: string;
  title: string;
  subtitle: string;
  kind: "logo" | "gold";
  logo?: string;
  ribbon: string;
}

export const MEDALS: Medal[] = [
  {
    id: "huawei",
    title: "Huawei ICT Academy",
    subtitle: "Cloud Infrastructure & AI Services",
    kind: "logo",
    logo: "/brands/huawei.svg",
    ribbon: "#E60012",
  },
  {
    id: "aws",
    title: "AWS Academy",
    subtitle: "Cloud",
    kind: "logo",
    logo: "/brands/aws.svg",
    ribbon: "#F59E0B",
  },
  {
    id: "hackathon",
    title: "3× Hackathon Winner",
    subtitle: "Tres hackatones ganadas en equipo",
    kind: "gold",
    ribbon: "#B93D12",
  },
];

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
    text: "Como CEO de Codificado lidero una firma peruana de ingeniería de software. Construimos SaaS B2B —incluida una plataforma contable que automatiza procesos ante SUNAT para MYPES— y cuido cada entrega de principio a fin.",
    tags: ["CEO · Codificado", "SaaS B2B · SUNAT"],
    accent: "ia",
    icon: "compass",
  },
];

export interface TimelineItem {
  period: string;
  current?: boolean;
  accent: AccentId;
  role: string;
  company: string;
  logo?: string;
  text: string;
  tags: string[];
}

/* Primero los dos trabajos actuales (destacan), luego el resto en orden. */
export const TIMELINE: TimelineItem[] = [
  {
    period: "May 2026 — Hoy",
    current: true,
    accent: "backend",
    role: "Desarrollador de Sistemas & Analista de Datos",
    company: "Cotton Knit",
    logo: "/brands/cotton-knit.webp",
    text: "Desarrollo sistemas internos y análisis de datos para la operación textil. Estoy a cargo al 100% de SysckNet, el sistema del que dependen varias áreas de la empresa, y construyo nuevas funciones para automatizar sus procesos.",
    tags: ["Sistemas", "Datos", "SysckNet"],
  },
  {
    period: "May 2025 — Hoy",
    current: true,
    accent: "web",
    role: "CEO & Arquitecto de Software",
    company: "Codificado",
    logo: "/brands/codificado-mark.svg",
    text: "Fundé y lidero una firma peruana de ingeniería de software especializada en SaaS B2B. Diseño la arquitectura de nuestra plataforma contable —automatización de procesos vinculados a SUNAT para MYPES— y lidero al equipo auditando cada entrega.",
    tags: ["CEO", "SaaS B2B", "SUNAT"],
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
  logo: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    org: "Huawei",
    name: "Huawei ICT Academy",
    detail: "Cloud Infrastructure & AI Services · 2026",
    accent: "backend",
    logo: "/brands/huawei.svg",
  },
  {
    org: "AWS",
    name: "AWS Academy",
    detail: "Cloud · 2026",
    accent: "ia",
    logo: "/brands/aws.svg",
  },
];

export const MARQUEE_ITEMS = [
  "C# · .NET",
  "SQL Server",
  "React",
  "TypeScript",
  "Node.js",
  "Tauri · Rust",
  "Laravel",
  "Next.js",
  "Supabase",
  "MediaPipe",
  "AWS",
  "Huawei Cloud",
];
