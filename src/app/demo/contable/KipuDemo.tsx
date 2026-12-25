"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/* -------------------------------------------------------------------------- */
/*  Iconos                                                                    */
/* -------------------------------------------------------------------------- */
const ICONS: Record<string, ReactNode> = {
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
    </>
  ),
  inbox: (
    <>
      <path d="M4 13.5 6.2 5.2A2 2 0 0 1 8.1 3.7h7.8a2 2 0 0 1 1.9 1.5L20 13.5" />
      <path d="M4 13.5h4.2l1.2 2.6h5.2l1.2-2.6H20v4.6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.6Z" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 16.5 9 5 9-5" />
    </>
  ),
  calc: (
    <>
      <rect x="4.5" y="3" width="15" height="18" rx="2.5" />
      <path d="M8 7.5h8" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 18.5h6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  bell: (
    <>
      <path d="M6 9a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M4 16v2.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V16" />
    </>
  ),
  sync: (
    <>
      <path d="M20 11a8 8 0 0 0-14.6-4.4L4 8.5" />
      <path d="M4 4v4.5h4.5" />
      <path d="M4 13a8 8 0 0 0 14.6 4.4L20 15.5" />
      <path d="M20 20v-4.5h-4.5" />
    </>
  ),
  check: <path d="m5 12.5 4.2 4.2L19 7" />,
  alert: (
    <>
      <path d="M12 4 2.8 19.5h18.4L12 4Z" />
      <path d="M12 10v4.5M12 17.2v.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  chevron: <path d="m6 9 6 6 6-6" />,
  arrow: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.4 2.9 7.8 7 9.5 4.1-1.7 7-5.1 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </>
  ),
  back: (
    <>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </>
  ),
};

function Icon({ name, size = 18 }: { name: keyof typeof ICONS; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Datos de demostración                                                     */
/* -------------------------------------------------------------------------- */
type Estado = "validado" | "duplicado" | "no-habido" | "por-validar";
type Tone = "ok" | "warn" | "danger" | "blue" | "teal" | "violet";

interface Comprobante {
  tipo: string;
  serie: string;
  emisor: string;
  ruc: string;
  fecha: string;
  base: number;
  igv: number;
  total: number;
  estado: Estado;
}

const COMPROBANTES: Comprobante[] = [
  {
    tipo: "Factura electrónica",
    serie: "F001-0245",
    emisor: "Proveesa S.A.C.",
    ruc: "20512345671",
    fecha: "03 jun 2026",
    base: 1000,
    igv: 180,
    total: 1180,
    estado: "validado",
  },
  {
    tipo: "Boleta electrónica",
    serie: "E001-0098",
    emisor: "Ferretería Lima",
    ruc: "20598765432",
    fecha: "04 jun 2026",
    base: 542.37,
    igv: 97.63,
    total: 640,
    estado: "duplicado",
  },
  {
    tipo: "Factura electrónica",
    serie: "F002-0312",
    emisor: "Servicios MV E.I.R.L.",
    ruc: "20601122334",
    fecha: "05 jun 2026",
    base: 2000,
    igv: 360,
    total: 2360,
    estado: "no-habido",
  },
  {
    tipo: "Boleta electrónica",
    serie: "B001-1043",
    emisor: "Mercado Central",
    ruc: "10456789123",
    fecha: "05 jun 2026",
    base: 74.58,
    igv: 13.42,
    total: 88,
    estado: "validado",
  },
  {
    tipo: "Factura electrónica",
    serie: "F001-0246",
    emisor: "Importadora Pacífico",
    ruc: "20544556677",
    fecha: "06 jun 2026",
    base: 3000,
    igv: 540,
    total: 3540,
    estado: "validado",
  },
  {
    tipo: "Nota de crédito",
    serie: "FC01-0012",
    emisor: "Proveesa S.A.C.",
    ruc: "20512345671",
    fecha: "06 jun 2026",
    base: -200,
    igv: -36,
    total: -236,
    estado: "validado",
  },
  {
    tipo: "Boleta electrónica",
    serie: "E001-0099",
    emisor: "Bodega Doña Rosa",
    ruc: "10411223344",
    fecha: "07 jun 2026",
    base: 55.08,
    igv: 9.92,
    total: 65,
    estado: "validado",
  },
  {
    tipo: "Factura electrónica",
    serie: "F003-0110",
    emisor: "Constructora Inca",
    ruc: "20577889900",
    fecha: "07 jun 2026",
    base: 4200,
    igv: 756,
    total: 4956,
    estado: "por-validar",
  },
];

const ESTADO_META: Record<Estado, { label: string; tone: Tone }> = {
  validado: { label: "Validado", tone: "ok" },
  duplicado: { label: "Duplicado", tone: "danger" },
  "no-habido": { label: "No habido", tone: "danger" },
  "por-validar": { label: "Por validar", tone: "warn" },
};

const soles = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  minimumFractionDigits: 2,
});
const miles = new Intl.NumberFormat("es-PE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const enteros = new Intl.NumberFormat("es-PE");

type View = "panel" | "ingesta" | "sire" | "igv";
type Filtro = "todos" | "validados" | "observados";

const NAV: { id: View; label: string; icon: keyof typeof ICONS; badge?: string }[] = [
  { id: "panel", label: "Panel general", icon: "grid" },
  { id: "ingesta", label: "Ingesta", icon: "inbox", badge: "8" },
  { id: "sire", label: "SIRE · RVIE / RCE", icon: "layers" },
  { id: "igv", label: "IGV & Renta", icon: "calc" },
];

const EXTRA_MODULES: { label: string; icon: keyof typeof ICONS }[] = [
  { label: "Contabilidad PCGE", icon: "book" },
  { label: "Libros electrónicos", icon: "file" },
  { label: "Calendario tributario", icon: "calendar" },
  { label: "Cartera · modo estudio", icon: "briefcase" },
];

const KPIS: {
  label: string;
  value: string;
  pill: string;
  tone: Tone;
  sub: string;
  icon: keyof typeof ICONS;
}[] = [
  {
    label: "IGV por pagar",
    value: soles.format(12480),
    pill: "Conciliado",
    tone: "ok",
    sub: "Débito S/ 27,000.00 · Crédito S/ 14,520.00",
    icon: "calc",
  },
  {
    label: "Comprobantes del período",
    value: "248",
    pill: "8 por revisar",
    tone: "warn",
    sub: "230 validados · 10 en observación",
    icon: "inbox",
  },
  {
    label: "RVIE + RCE",
    value: "0 diferencias",
    pill: "Cuadrado",
    tone: "teal",
    sub: "Ventas 142 · Compras 106",
    icon: "layers",
  },
  {
    label: "Próximo vencimiento",
    value: "16 jun",
    pill: "En 6 días",
    tone: "blue",
    sub: "IGV-Renta mensual · RUC …21",
    icon: "clock",
  },
];

const MESES = [
  { mes: "Ene", ventas: 98, compras: 58 },
  { mes: "Feb", ventas: 105, compras: 61 },
  { mes: "Mar", ventas: 112, compras: 64 },
  { mes: "Abr", ventas: 120, compras: 70 },
  { mes: "May", ventas: 134, compras: 74 },
  { mes: "Jun", ventas: 150, compras: 80.7 },
];

const COMPARACION_SIRE = [
  {
    concepto: "Ventas · RVIE (base)",
    sunat: 150000,
    propio: 150000,
  },
  {
    concepto: "Compras · RCE (base)",
    sunat: 80666.67,
    propio: 80666.67,
  },
  {
    concepto: "IGV débito · RVIE",
    sunat: 27000,
    propio: 27000,
  },
  {
    concepto: "IGV crédito · RCE",
    sunat: 14520,
    propio: 14520,
  },
];

/* -------------------------------------------------------------------------- */
/*  Componente principal                                                      */
/* -------------------------------------------------------------------------- */
export default function KipuDemo() {
  const [view, setView] = useState<View>("panel");
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const notify = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3400);
  };

  const contar = useMemo(() => {
    const validados = COMPROBANTES.filter((c) => c.estado === "validado").length;
    return {
      todos: COMPROBANTES.length,
      validados,
      observados: COMPROBANTES.length - validados,
    };
  }, []);

  const filas = useMemo(() => {
    if (filtro === "validados") {
      return COMPROBANTES.filter((c) => c.estado === "validado");
    }
    if (filtro === "observados") {
      return COMPROBANTES.filter((c) => c.estado !== "validado");
    }
    return COMPROBANTES;
  }, [filtro]);

  const totalesFiltro = useMemo(
    () =>
      filas.reduce(
        (acc, c) => {
          acc.base += c.base;
          acc.igv += c.igv;
          acc.total += c.total;
          return acc;
        },
        { base: 0, igv: 0, total: 0 },
      ),
    [filas],
  );

  const maxMes = Math.max(...MESES.map((m) => m.ventas));

  return (
    <div className="kp">
      <div className="kp-bg" aria-hidden="true" />

      <aside className="kp-banner" aria-label="Aviso de demostración">
        <span className="kp-banner-dot" aria-hidden="true" />
        <span>
          Demo interactiva con datos ficticios · El producto real de Codificado
          es privado.
        </span>
        <a href="/" className="kp-banner-link">
          Volver al portafolio
        </a>
      </aside>

      <div className="kp-shell">
        {/* ------------------------------------------------------------ */}
        {/* Sidebar                                                      */}
        {/* ------------------------------------------------------------ */}
        <aside className="kp-side">
          <div className="kp-brand">
            <span className="kp-logo" aria-hidden="true">
              K<i />
            </span>
            <div className="kp-brand-text">
              <strong>Kipu</strong>
              <span>por Codificado</span>
            </div>
            <em className="kp-demo-pill">Demo</em>
          </div>

          <div className="kp-workspace">
            <span className="kp-ws-avatar" aria-hidden="true">
              CA
            </span>
            <div className="kp-ws-text">
              <strong>Comercial Andina</strong>
              <span>RUC 20543•••21</span>
            </div>
            <span className="kp-ws-chevron" aria-hidden="true">
              <Icon name="chevron" size={16} />
            </span>
          </div>

          <nav className="kp-nav" aria-label="Vistas de la demo">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className="kp-nav-btn"
                aria-current={view === item.id ? "page" : undefined}
                onClick={() => setView(item.id)}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
                {item.badge ? <em className="kp-nav-badge">{item.badge}</em> : null}
              </button>
            ))}
          </nav>

          <div className="kp-extra">
            <p className="kp-nav-label">Más módulos</p>
            <ul>
              {EXTRA_MODULES.map((item) => (
                <li key={item.label}>
                  <Icon name={item.icon} size={17} />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="kp-side-foot">
            <div className="kp-user">
              <span className="kp-avatar" aria-hidden="true">
                MA
              </span>
              <div className="kp-user-text">
                <strong>Marlon Ayala</strong>
                <span>Administrador</span>
              </div>
            </div>
            <a href="/" className="kp-back">
              <Icon name="back" size={15} />
              Volver al portafolio
            </a>
          </div>
        </aside>

        {/* ------------------------------------------------------------ */}
        {/* Main                                                         */}
        {/* ------------------------------------------------------------ */}
        <div className="kp-main">
          <header className="kp-top">
            <div className="kp-search" aria-hidden="true">
              <Icon name="search" size={17} />
              <span>Buscar comprobante, RUC o proveedor…</span>
              <kbd>⌘K</kbd>
            </div>
            <div className="kp-top-right">
              <span className="kp-period">
                <Icon name="calendar" size={16} />
                Junio 2026
              </span>
              <button
                type="button"
                className="kp-icon-btn"
                aria-label="Notificaciones"
                onClick={() => notify("Tienes 3 avisos: 2 vencimientos y 1 lote listo.")}
              >
                <Icon name="bell" size={17} />
                <i aria-hidden="true" />
              </button>
              <span className="kp-avatar kp-avatar--top" aria-hidden="true">
                MA
              </span>
            </div>
          </header>

          <main className="kp-content">
            {view === "panel" ? (
              <>
                <div className="kp-head">
                  <div>
                    <p className="kp-eyebrow">Panel general · Junio 2026</p>
                    <h1>Todo el período, de un vistazo.</h1>
                    <p className="kp-sub">
                      Comercial Andina S.A.C. · RUC 20543•••21 · Régimen MYPE
                      Tributario
                    </p>
                  </div>
                  <div className="kp-head-actions">
                    <button
                      type="button"
                      className="kp-btn kp-btn-ghost"
                      onClick={() =>
                        notify("Buzón SUNAT sincronizado · 2 comprobantes nuevos (simulación).")
                      }
                    >
                      <Icon name="sync" size={16} />
                      Sincronizar buzón
                    </button>
                    <button
                      type="button"
                      className="kp-btn kp-btn-primary"
                      onClick={() => setView("ingesta")}
                    >
                      <Icon name="upload" size={16} />
                      Subir comprobantes
                    </button>
                  </div>
                </div>

                <div className="kp-kpis">
                  {KPIS.map((kpi) => (
                    <article
                      key={kpi.label}
                      className="kp-kpi"
                      data-tone={kpi.tone}
                    >
                      <div className="kp-kpi-top">
                        <span className="kp-kpi-icon">
                          <Icon name={kpi.icon} size={17} />
                        </span>
                        <span className="kp-kpi-label">{kpi.label}</span>
                        <span className="kp-pill">{kpi.pill}</span>
                      </div>
                      <p className="kp-kpi-value">{kpi.value}</p>
                      <p className="kp-kpi-sub">{kpi.sub}</p>
                    </article>
                  ))}
                </div>

                <div className="kp-grid">
                  <section className="kp-card">
                    <header className="kp-card-head">
                      <div>
                        <h2>Bandeja de ingesta</h2>
                        <p>Últimos comprobantes recibidos por XML, correo y foto</p>
                      </div>
                      <span className="kp-pill" data-tone="warn">
                        8 por revisar
                      </span>
                    </header>
                    <div className="kp-table-wrap">
                      <table className="kp-table">
                        <thead>
                          <tr>
                            <th>Comprobante</th>
                            <th>Emisor</th>
                            <th>Fecha</th>
                            <th className="kp-num">Total</th>
                            <th>Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {COMPROBANTES.slice(0, 5).map((c) => (
                            <tr key={c.serie}>
                              <td>
                                <span className="kp-doc">
                                  <strong>{c.serie}</strong>
                                  <span>{c.tipo}</span>
                                </span>
                              </td>
                              <td>
                                <span className="kp-doc">
                                  <strong>{c.emisor}</strong>
                                  <span>RUC {c.ruc}</span>
                                </span>
                              </td>
                              <td>{c.fecha}</td>
                              <td className="kp-num kp-money">{soles.format(c.total)}</td>
                              <td>
                                <span
                                  className="kp-pill"
                                  data-tone={ESTADO_META[c.estado].tone}
                                >
                                  {ESTADO_META[c.estado].label}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <footer className="kp-card-foot">
                      <button
                        type="button"
                        className="kp-link-btn"
                        onClick={() => setView("ingesta")}
                      >
                        Ver bandeja completa
                        <Icon name="arrow" size={15} />
                      </button>
                      <span className="kp-muted">
                        Última sync con SUNAT: hace 4 min
                      </span>
                    </footer>
                  </section>

                  <div className="kp-col">
                    <section className="kp-card">
                      <header className="kp-card-head">
                        <div>
                          <h2>Cierre del período</h2>
                          <p>Avance hacia la declaración de junio</p>
                        </div>
                        <span className="kp-pill" data-tone="ok">
                          Al día
                        </span>
                      </header>
                      <div className="kp-progress-list">
                        {[
                          { label: "Ingesta de comprobantes", value: "248 / 248", pct: 100 },
                          { label: "Conciliación RVIE", value: "100%", pct: 100 },
                          { label: "Conciliación RCE", value: "100%", pct: 100 },
                          { label: "Propuesta de IGV", value: "Lista", pct: 100 },
                          { label: "Bancos conciliados", value: "46 / 48", pct: 96, warn: true },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className={`kp-progress-row${row.warn ? " is-warn" : " is-ok"}`}
                          >
                            <span>{row.label}</span>
                            <strong>{row.value}</strong>
                            <div className="kp-bar">
                              <span style={{ width: `${row.pct}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="kp-card kp-due">
                      <div className="kp-due-date" aria-hidden="true">
                        <strong>16</strong>
                        <span>JUN</span>
                      </div>
                      <div className="kp-due-text">
                        <p className="kp-eyebrow">Próximo vencimiento</p>
                        <h3>IGV · Renta mensual</h3>
                        <p>RUC terminado en 1 · faltan 6 días</p>
                      </div>
                      <button
                        type="button"
                        className="kp-btn kp-btn-soft kp-due-btn"
                        onClick={() => setView("igv")}
                      >
                        Ver cálculo
                      </button>
                    </section>
                  </div>
                </div>
              </>
            ) : null}

            {view === "ingesta" ? (
              <>
                <div className="kp-head">
                  <div>
                    <p className="kp-eyebrow">Ingesta · Junio 2026</p>
                    <h1>Bandeja de ingesta</h1>
                    <p className="kp-sub">
                      XML, CDR, correo y fotos validados contra SUNAT antes de
                      entrar a tus registros.
                    </p>
                  </div>
                  <div className="kp-head-actions">
                    <button
                      type="button"
                      className="kp-btn kp-btn-ghost"
                      onClick={() =>
                        notify("Buzón SUNAT sincronizado · 2 comprobantes nuevos (simulación).")
                      }
                    >
                      <Icon name="sync" size={16} />
                      Sincronizar buzón
                    </button>
                    <button
                      type="button"
                      className="kp-btn kp-btn-primary"
                      onClick={() =>
                        notify("En esta demo no se suben archivos reales.")
                      }
                    >
                      <Icon name="upload" size={16} />
                      Subir comprobantes
                    </button>
                  </div>
                </div>

                <div className="kp-drop">
                  <span className="kp-drop-icon">
                    <Icon name="upload" size={18} />
                  </span>
                  <p>
                    <strong>Suelta tus XML, CDR o fotos aquí.</strong> Detectamos
                    duplicados y emisores no habidos antes de registrarlos.
                  </p>
                  <button
                    type="button"
                    className="kp-btn kp-btn-ghost kp-drop-btn"
                    onClick={() =>
                      notify("En esta demo no se suben archivos reales.")
                    }
                  >
                    Elegir archivos
                  </button>
                </div>

                <section className="kp-card">
                  <div className="kp-table-toolbar">
                    <div className="kp-tabs" role="group" aria-label="Filtrar comprobantes">
                      {(
                        [
                          ["todos", "Todos", contar.todos],
                          ["validados", "Validados", contar.validados],
                          ["observados", "En observación", contar.observados],
                        ] as [Filtro, string, number][]
                      ).map(([id, label, count]) => (
                        <button
                          key={id}
                          type="button"
                          className="kp-tab"
                          aria-pressed={filtro === id}
                          onClick={() => setFiltro(id)}
                        >
                          {label}
                          <em>{count}</em>
                        </button>
                      ))}
                    </div>
                    <span className="kp-pill" data-tone="blue">
                      Lote #JUN-06 · 8 comprobantes
                    </span>
                  </div>

                  <div className="kp-table-wrap">
                    <table className="kp-table kp-table--full">
                      <thead>
                        <tr>
                          <th>Comprobante</th>
                          <th>Emisor</th>
                          <th>Fecha</th>
                          <th className="kp-num">Base</th>
                          <th className="kp-num">IGV</th>
                          <th className="kp-num">Total</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filas.map((c) => (
                          <tr key={c.serie}>
                            <td>
                              <span className="kp-doc">
                                <strong>{c.serie}</strong>
                                <span>{c.tipo}</span>
                              </span>
                            </td>
                            <td>
                              <span className="kp-doc">
                                <strong>{c.emisor}</strong>
                                <span>RUC {c.ruc}</span>
                              </span>
                            </td>
                            <td>{c.fecha}</td>
                            <td className="kp-num">{miles.format(c.base)}</td>
                            <td className="kp-num">{miles.format(c.igv)}</td>
                            <td className="kp-num kp-money">{soles.format(c.total)}</td>
                            <td>
                              <span
                                className="kp-pill"
                                data-tone={ESTADO_META[c.estado].tone}
                              >
                                {ESTADO_META[c.estado].label}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <footer className="kp-card-foot kp-card-foot--summary">
                    <span className="kp-muted">
                      Mostrando <strong>{filas.length}</strong> de{" "}
                      {COMPROBANTES.length} comprobantes
                    </span>
                    <div className="kp-sums">
                      <span>
                        Base <strong>{miles.format(totalesFiltro.base)}</strong>
                      </span>
                      <span>
                        IGV <strong>{miles.format(totalesFiltro.igv)}</strong>
                      </span>
                      <span>
                        Total <strong>{soles.format(totalesFiltro.total)}</strong>
                      </span>
                    </div>
                  </footer>
                </section>
              </>
            ) : null}

            {view === "sire" ? (
              <>
                <div className="kp-head">
                  <div>
                    <p className="kp-eyebrow">SIRE · Junio 2026</p>
                    <h1>RVIE y RCE, conciliados.</h1>
                    <p className="kp-sub">
                      Tus registros de ventas y compras frente a la propuesta de
                      SUNAT, con cada diferencia explicada.
                    </p>
                  </div>
                  <div className="kp-head-actions">
                    <button
                      type="button"
                      className="kp-btn kp-btn-primary"
                      onClick={() =>
                        notify("RVIE conciliado y enviado a SUNAT · constancia archivada (simulación).")
                      }
                    >
                      <Icon name="check" size={16} />
                      Enviar RVIE a SUNAT
                    </button>
                  </div>
                </div>

                <div className="kp-sire-grid">
                  <section className="kp-card">
                    <header className="kp-card-head">
                      <div className="kp-head-with-icon">
                        <span className="kp-kpi-icon" data-tone="blue">
                          <Icon name="layers" size={17} />
                        </span>
                        <div>
                          <h2>RVIE · Registro de Ventas</h2>
                          <p>Comprobantes emitidas en el período</p>
                        </div>
                      </div>
                      <span className="kp-pill" data-tone="ok">
                        Conciliado
                      </span>
                    </header>
                    <div className="kp-stat-row">
                      <div className="kp-stat">
                        <span>Comprobantes</span>
                        <strong>142</strong>
                      </div>
                      <div className="kp-stat">
                        <span>Base imponible</span>
                        <strong>{miles.format(150000)}</strong>
                      </div>
                      <div className="kp-stat">
                        <span>IGV</span>
                        <strong>{miles.format(27000)}</strong>
                      </div>
                    </div>
                    <div className="kp-progress-list">
                      <div className="kp-progress-row is-ok">
                        <span>Propuesta SUNAT vs. tus registros</span>
                        <strong>0 diferencias</strong>
                        <div className="kp-bar">
                          <span style={{ width: "100%" }} />
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="kp-card">
                    <header className="kp-card-head">
                      <div className="kp-head-with-icon">
                        <span className="kp-kpi-icon" data-tone="teal">
                          <Icon name="inbox" size={17} />
                        </span>
                        <div>
                          <h2>RCE · Registro de Compras</h2>
                          <p>Comprobantes recibidos con crédito fiscal</p>
                        </div>
                      </div>
                      <span className="kp-pill" data-tone="ok">
                        Conciliado
                      </span>
                    </header>
                    <div className="kp-stat-row">
                      <div className="kp-stat">
                        <span>Comprobantes</span>
                        <strong>106</strong>
                      </div>
                      <div className="kp-stat">
                        <span>Base imponible</span>
                        <strong>{miles.format(80666.67)}</strong>
                      </div>
                      <div className="kp-stat">
                        <span>IGV</span>
                        <strong>{miles.format(14520)}</strong>
                      </div>
                    </div>
                    <div className="kp-progress-list">
                      <div className="kp-progress-row is-ok">
                        <span>Propuesta SUNAT vs. tus registros</span>
                        <strong>0 diferencias</strong>
                        <div className="kp-bar">
                          <span style={{ width: "100%" }} />
                        </div>
                      </div>
                    </div>
                  </section>
                </div>

                <section className="kp-card">
                  <header className="kp-card-head">
                    <div>
                      <h2>Conciliación contra la propuesta SUNAT</h2>
                      <p>
                        Cada diferencia llega con su causa y una acción para
                        resolverla.
                      </p>
                    </div>
                    <span className="kp-pill" data-tone="teal">
                      Propuesta cuadrada
                    </span>
                  </header>
                  <div className="kp-table-wrap">
                    <table className="kp-table kp-table--full">
                      <thead>
                        <tr>
                          <th>Concepto</th>
                          <th className="kp-num">Propuesta SUNAT</th>
                          <th className="kp-num">Tus registros</th>
                          <th className="kp-num">Diferencia</th>
                          <th>Estado</th>
                        </tr>
                      </thead>
                      <tbody>
                        {COMPARACION_SIRE.map((row) => (
                          <tr key={row.concepto}>
                            <td>
                              <strong className="kp-strong">{row.concepto}</strong>
                            </td>
                            <td className="kp-num">{miles.format(row.sunat)}</td>
                            <td className="kp-num">{miles.format(row.propio)}</td>
                            <td className="kp-num kp-money">
                              {miles.format(row.propio - row.sunat)}
                            </td>
                            <td>
                              <span className="kp-pill" data-tone="ok">
                                Sin diferencias
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <footer className="kp-card-foot">
                    <span className="kp-muted">
                      RVIE y RCE se envían por el canal oficial cuando confirmas
                      el registro conciliado.
                    </span>
                    <button
                      type="button"
                      className="kp-link-btn"
                      onClick={() => setView("igv")}
                    >
                      Ver propuesta de IGV
                      <Icon name="arrow" size={15} />
                    </button>
                  </footer>
                </section>
              </>
            ) : null}

            {view === "igv" ? (
              <>
                <div className="kp-head">
                  <div>
                    <p className="kp-eyebrow">IGV &amp; Renta · Junio 2026</p>
                    <h1>El cálculo, listo para revisar.</h1>
                    <p className="kp-sub">
                      Propuesta de IGV y pago a cuenta de Renta generados desde
                      los mismos comprobantes.
                    </p>
                  </div>
                  <div className="kp-head-actions">
                    <button
                      type="button"
                      className="kp-btn kp-btn-primary"
                      onClick={() =>
                        notify("Propuesta confirmada · declaración lista para tu Clave SOL (simulación).")
                      }
                    >
                      <Icon name="check" size={16} />
                      Confirmar propuesta
                    </button>
                  </div>
                </div>

                <div className="kp-grid">
                  <div className="kp-col">
                    <section className="kp-card">
                      <header className="kp-card-head">
                        <div>
                          <h2>Propuesta de IGV</h2>
                          <p>Régimen MYPE Tributario · período junio 2026</p>
                        </div>
                        <span className="kp-pill" data-tone="ok">
                          Conciliado
                        </span>
                      </header>
                      <div className="kp-ledger">
                        <div className="kp-ledger-row">
                          <div>
                            <span>Ventas del período · base imponible</span>
                            <small>IGV débito 18% → S/ 27,000.00</small>
                          </div>
                          <strong>{soles.format(150000)}</strong>
                        </div>
                        <div className="kp-ledger-row">
                          <div>
                            <span>Compras con crédito fiscal · base</span>
                            <small>IGV crédito 18% → S/ 14,520.00</small>
                          </div>
                          <strong>{soles.format(80666.67)}</strong>
                        </div>
                        <div className="kp-ledger-total">
                          <span>IGV por pagar</span>
                          <strong>{soles.format(12480)}</strong>
                        </div>
                      </div>
                    </section>

                    <section className="kp-card">
                      <header className="kp-card-head">
                        <div>
                          <h2>Ventas vs. compras · base del semestre</h2>
                          <p>Miles de soles por mes</p>
                        </div>
                        <div className="kp-legend">
                          <span>
                            <i data-kind="ventas" /> Ventas
                          </span>
                          <span>
                            <i data-kind="compras" /> Compras
                          </span>
                        </div>
                      </header>
                      <div className="kp-bars" role="img" aria-label="Gráfico de barras: ventas y compras de enero a junio de 2026">
                        {MESES.map((m) => (
                          <div key={m.mes} className="kp-bar-month">
                            <div className="kp-bar-pair">
                              <span
                                className="kp-bar-col kp-bar-col--ventas"
                                style={{ height: `${(m.ventas / maxMes) * 100}%` }}
                              />
                              <span
                                className="kp-bar-col kp-bar-col--compras"
                                style={{ height: `${(m.compras / maxMes) * 100}%` }}
                              />
                            </div>
                            <span className="kp-bar-label">{m.mes}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="kp-col">
                    <section className="kp-card">
                      <header className="kp-card-head">
                        <div>
                          <h2>Renta · pago a cuenta</h2>
                          <p>Coeficiente del período</p>
                        </div>
                      </header>
                      <div className="kp-ledger">
                        <div className="kp-ledger-row">
                          <div>
                            <span>Base imponible</span>
                            <small>Ingresos netos del mes</small>
                          </div>
                          <strong>{soles.format(150000)}</strong>
                        </div>
                        <div className="kp-ledger-row">
                          <div>
                            <span>Tasa aplicada</span>
                            <small>RMT · pago a cuenta 1.5%</small>
                          </div>
                          <strong>1.50%</strong>
                        </div>
                        <div className="kp-ledger-total kp-ledger-total--soft">
                          <span>Pago a cuenta</span>
                          <strong>{soles.format(2250)}</strong>
                        </div>
                      </div>
                    </section>

                    <section className="kp-card">
                      <header className="kp-card-head">
                        <div>
                          <h2>Checklist antes de declarar</h2>
                          <p>5 de 6 pasos completos</p>
                        </div>
                      </header>
                      <ul className="kp-checks">
                        {[
                          { label: "Ingesta completa (248 / 248)", done: true },
                          { label: "RVIE conciliado con SUNAT", done: true },
                          { label: "RCE conciliado con SUNAT", done: true },
                          { label: "Propuesta de IGV generada", done: true },
                          { label: "Pago a cuenta de Renta calculado", done: true },
                          { label: "2 movimientos bancarios por conciliar", done: false },
                        ].map((item) => (
                          <li key={item.label} className={item.done ? "is-done" : "is-pending"}>
                            <span className="kp-check-icon">
                              <Icon name={item.done ? "check" : "alert"} size={13} />
                            </span>
                            {item.label}
                            {!item.done ? <em>Revisar</em> : null}
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="kp-card kp-security">
                      <span className="kp-kpi-icon" data-tone="violet">
                        <Icon name="shield" size={17} />
                      </span>
                      <div>
                        <strong>Tus datos, cifrados y segregados por empresa.</strong>
                        <p>
                          Cada comprobante conserva su XML y CDR como fuente de
                          verdad. Esta demo usa datos ficticios.
                        </p>
                      </div>
                    </section>
                  </div>
                </div>
              </>
            ) : null}

            <p className="kp-footnote">
              Kipu · producto de demostración por Marlon Ayala (Codificado) ·
              Datos ficticios · {enteros.format(8)} comprobantes de ejemplo
            </p>
          </main>
        </div>
      </div>

      {toast ? (
        <div className="kp-toast" role="status" aria-live="polite">
          <span className="kp-toast-icon">
            <Icon name="check" size={13} />
          </span>
          {toast}
        </div>
      ) : null}
    </div>
  );
}
