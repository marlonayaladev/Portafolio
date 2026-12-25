import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL = "https://marlonayala.netlify.app";
const TITLE = "Marlon Ayala — CEO de Codificado · Ingeniero de Software Full-Stack";
const DESCRIPTION =
  "Portafolio de Marlon Ayala (marlonayaladev), CEO de Codificado e ingeniero de software en Lima, Perú. SaaS B2B de automatización contable y tributaria (SUNAT) para MYPES, arquitectura Full-Stack, modernización de sistemas críticos, cloud e IA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · Marlon Ayala",
  },
  description: DESCRIPTION,
  applicationName: "Marlon Ayala — Portafolio",
  authors: [{ name: "Marlon Ayala", url: "https://github.com/marlonayaladev" }],
  creator: "Marlon Ayala",
  keywords: [
    "Marlon Ayala",
    "marlonayaladev",
    "Juan Marlon Ayala Veintemilla",
    "Codificado",
    "CEO Codificado",
    "SUNAT",
    "contabilidad MYPE",
    "ingeniero de software",
    "desarrollador full stack",
    "Lima",
    "Perú",
    "portafolio",
    "React",
    "Next.js",
    "Node.js",
    ".NET",
    "cloud",
    "inteligencia artificial",
    "Edge AI",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "/",
    siteName: "Marlon Ayala",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Marlon Ayala — Ingeniero de Software Full-Stack, Lima, Perú",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06080d" },
    { media: "(prefers-color-scheme: light)", color: "#f3eee5" },
  ],
};

/* Evita el parpadeo de tema: se aplica antes de pintar. */
const THEME_INIT = `(function(){try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;}}catch(e){}})();`;

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Marlon Ayala",
  alternateName: ["Juan Marlon Ayala Veintemilla", "marlonayaladev"],
  url: SITE_URL,
  jobTitle: "CEO de Codificado · Ingeniero de Software Full-Stack",
  description:
    "Ingeniero de software y emprendedor tecnológico peruano, CEO de Codificado. Especializado en arquitectura Full-Stack, SaaS B2B, automatización contable y tributaria (SUNAT), cloud e inteligencia artificial.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad de Lima",
  },
  worksFor: {
    "@type": "Organization",
    name: "Codificado",
    url: "https://www.linkedin.com/company/codificado",
    founder: { "@type": "Person", name: "Marlon Ayala" },
    description:
      "Firma peruana de ingeniería de software especializada en arquitectura Full-Stack y SaaS B2B.",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    ".NET",
    "SQL Server",
    "Cloud Computing",
    "Edge AI",
    "Arquitectura de software",
    "Automatización contable y tributaria (SUNAT)",
    "SaaS B2B",
  ],
  sameAs: [
    "https://github.com/marlonayaladev",
    "https://www.linkedin.com/in/marlon-ayala/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSONLD) }}
        />
      </body>
    </html>
  );
}
