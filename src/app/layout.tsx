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

const SITE_URL = "https://marlon-ayala-portafolio.vercel.app";
const TITLE = "Marlon Ayala — Ingeniero de Software | Lima, Perú";
const DESCRIPTION =
  "Portafolio de Marlon Ayala (marlonayaladev), ingeniero de software en Lima, Perú. Desarrollador de Sistemas y Analista de Datos en Cotton Knit y CEO de Codificado. Sistemas empresariales, producto Full-Stack, cloud e IA.";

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
    "ingeniero de software",
    "Cotton Knit",
    "SysckNet",
    "Codificado",
    "desarrollador full stack",
    "Lima",
    "Perú",
    "portafolio",
    "C#",
    ".NET",
    "React",
    "Node.js",
    "Next.js",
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
        alt: "Marlon Ayala — Ingeniero de Software, Lima, Perú",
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
  jobTitle: "Ingeniero de Software · Desarrollador de Sistemas y Analista de Datos",
  description:
    "Ingeniero de software peruano. Desarrollador de Sistemas y Analista de Datos en Cotton Knit, encargado de SysckNet, y CEO de Codificado. Especializado en sistemas empresariales, arquitectura Full-Stack, cloud e inteligencia artificial.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Lima",
    addressCountry: "PE",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad de Lima",
  },
  worksFor: [
    { "@type": "Organization", name: "Cotton Knit" },
    {
      "@type": "Organization",
      name: "Codificado",
      url: "https://www.linkedin.com/company/codificado",
      founder: { "@type": "Person", name: "Marlon Ayala" },
      description:
        "Firma peruana de ingeniería de software especializada en arquitectura Full-Stack y SaaS B2B.",
    },
  ],
  knowsAbout: [
    "C# · .NET",
    "SQL Server",
    "Oracle",
    "React",
    "Next.js",
    "Node.js",
    "Cloud Computing",
    "Edge AI",
    "Arquitectura de software",
    "SaaS B2B",
    "Automatización contable y tributaria (SUNAT)",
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
