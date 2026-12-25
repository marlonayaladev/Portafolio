import type { Metadata } from "next";
import KipuDemo from "./KipuDemo";
import "./kipu.css";

export const metadata: Metadata = {
  title: "Kipu — Demo de plataforma contable",
  description:
    "Demostración interactiva de una plataforma SaaS para automatizar la contabilidad y el cumplimiento tributario (SUNAT) de MYPES peruanas. Datos ficticios.",
  robots: { index: false, follow: false },
};

export default function KipuDemoPage() {
  return <KipuDemo />;
}
