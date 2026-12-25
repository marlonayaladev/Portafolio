import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import SiteHeader from "./components/SiteHeader";
import LimaClock from "./components/LimaClock";
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Download,
  Github,
  Layers,
  Linkedin,
  Workflow,
} from "./components/Icons";
import { CERTIFICATIONS, PILLARS, SOCIALS, TIMELINE } from "./data/site";

const PILLAR_ICONS = {
  layers: Layers,
  workflow: Workflow,
  compass: Compass,
} as const;

/* Resalta "Hoy" dentro de los períodos para que se note qué es actual. */
function Period({ value }: { value: string }) {
  const [before, after] = value.split("Hoy");
  if (after === undefined) return <>{value}</>;
  return (
    <>
      {before}
      <mark className="tl-now">Hoy</mark>
      {after}
    </>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <SiteHeader />

      <main id="contenido">
        <Hero />
        <Marquee />

        {/* ------------------------------------------------------------ */}
        {/* 01 — Enfoque                                                 */}
        {/* ------------------------------------------------------------ */}
        <section
          id="enfoque"
          className="section about"
          aria-labelledby="enfoque-title"
        >
          <div className="container">
            <div className="focus-banner reveal">
              <div className="focus-banner-main">
                <p className="kicker">
                  <span>01</span> Enfoque
                </p>
                <h2 id="enfoque-title" className="focus-banner-title">
                  Pienso en <em>sistemas</em>, no en pantallas.
                </h2>
              </div>
              <p className="focus-banner-text">
                <strong>+5 años de experiencia</strong> construyendo software,
                donde se cruzan la arquitectura, los datos y el negocio. Estos
                son los tres principios con los que abordo cada proyecto.
              </p>
            </div>

            <div className="about-grid">
              {PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <article
                    key={pillar.num}
                    className="about-card reveal"
                    data-cat={pillar.accent}
                  >
                    <div className="about-card-top">
                      <span className="about-num">{pillar.num}</span>
                      <span className="about-icon">
                        <Icon width={22} height={22} />
                      </span>
                    </div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.text}</p>
                    <ul className="about-tags" aria-label="Temas">
                      {pillar.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* 02 — Proyectos (interactivo, cliente)                        */}
        {/* ------------------------------------------------------------ */}
        <Projects />

        {/* ------------------------------------------------------------ */}
        {/* 03 — Trayectoria                                             */}
        {/* ------------------------------------------------------------ */}
        <section
          id="trayectoria"
          className="section journey"
          aria-labelledby="trayectoria-title"
        >
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="kicker">
                  <span>03</span> Trayectoria
                </p>
                <h2 id="trayectoria-title" className="section-title">
                  Dónde he <em>sumado</em> kilómetros.
                </h2>
              </div>
              <p className="section-lead">
                Experiencia, formación y certificaciones. Primero lo que hago
                hoy; después, el camino que me trajo hasta acá.
              </p>
            </div>

            <div className="journey-grid">
              <div className="timeline reveal">
                <h3 className="journey-col-title">
                  <span>Experiencia</span>
                  <small>{TIMELINE.length} roles</small>
                </h3>
                <ol className="timeline-list">
                  {TIMELINE.map((item) => (
                    <li
                      key={`${item.company}-${item.role}`}
                      className={`timeline-item${
                        item.current ? " is-current" : ""
                      }`}
                      data-cat={item.accent}
                    >
                      <p className="timeline-period">
                        <Period value={item.period} />
                        {item.current ? (
                          <span className="tl-current-pill">
                            <i aria-hidden="true" />
                            Actual
                          </span>
                        ) : null}
                      </p>
                      <div className="timeline-card">
                        <div className="timeline-head">
                          {item.logo ? (
                            <span className="tl-logo">
                              <img
                                src={item.logo}
                                alt=""
                                width={34}
                                height={34}
                                loading="lazy"
                                decoding="async"
                              />
                            </span>
                          ) : null}
                          <h4>{item.role}</h4>
                          <span className="timeline-company">{item.company}</span>
                        </div>
                        <p className="timeline-text">{item.text}</p>
                        <ul className="timeline-tags" aria-label="Temas">
                          {item.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <aside
                className="journey-side"
                aria-label="Formación y certificaciones"
              >
                <div className="edu-card reveal">
                  <span className="edu-logo">
                    <img
                      src="/brands/ulima.svg"
                      alt="Universidad de Lima"
                      width={540}
                      height={133}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <div>
                    <span className="mono-label">Formación</span>
                    <h3>Ingeniería de Software</h3>
                    <p className="edu-school">Universidad de Lima</p>
                    <p className="edu-period">2023 — 2027 · En curso</p>
                  </div>
                </div>

                <div className="cert-card reveal">
                  <span className="mono-label">Certificaciones</span>
                  <ul>
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.name}>
                        <span className="cert-logo" data-cat={cert.accent}>
                          <img
                            src={cert.logo}
                            alt={`Logo de ${cert.org}`}
                            width={120}
                            height={60}
                            loading="lazy"
                            decoding="async"
                          />
                        </span>
                        <div>
                          <strong>{cert.name}</strong>
                          <span>{cert.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lang-card reveal">
                  <span className="mono-label">Idiomas</span>
                  <p>
                    Español <em>nativo</em>
                    <i aria-hidden="true">·</i>
                    Inglés <em>técnico</em>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* 04 — Conecta conmigo                                         */}
        {/* ------------------------------------------------------------ */}
        <section
          id="contacto"
          className="section contact"
          aria-labelledby="contacto-title"
        >
          <div className="container">
            <div className="contact-panel reveal">
              <div className="contact-grid-bg" aria-hidden="true" />
              <div className="contact-glow contact-glow--a" aria-hidden="true" />
              <div className="contact-glow contact-glow--b" aria-hidden="true" />

              <div className="contact-content">
                <p className="kicker">
                  <span>04</span> Conecta conmigo
                </p>
                <h2 id="contacto-title" className="contact-title">
                  Conecta <em>conmigo.</em>
                </h2>
                <p className="contact-lead">
                  Este portafolio es mi forma de presentarme. Si algo de lo que
                  viste te gustó —o simplemente quieres conversar de sistemas,
                  producto o una posible colaboración— escríbeme por LinkedIn o
                  GitHub. Sin formularios ni discursos de ventas: solo un
                  mensaje directo.
                </p>

                <div className="contact-actions">
                  <a
                    className="btn btn-primary"
                    href={SOCIALS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin width={18} height={18} />
                    Escríbeme por LinkedIn
                    <ArrowUpRight
                      className="icon-ne"
                      width={17}
                      height={17}
                    />
                  </a>
                  <a
                    className="btn btn-ghost"
                    href={SOCIALS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github width={18} height={18} />
                    Ver GitHub
                  </a>
                  <a className="btn btn-ghost" href={SOCIALS.cv} download>
                    <Download width={18} height={18} />
                    Descargar CV
                  </a>
                </div>

                <ul className="contact-meta" aria-label="Datos de contacto">
                  <li>
                    <i aria-hidden="true" />
                    Lima, Perú · UTC−5
                  </li>
                  <li>Español nativo · Inglés técnico</li>
                  <li>Respuesta por LinkedIn o GitHub</li>
                </ul>
              </div>

              <div className="contact-mark" aria-hidden="true">
                <span className="contact-mark-line">M</span>
                <span className="contact-mark-dot" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer-inner">
          <div className="footer-brand">
            <span className="brand-mark brand-mark--footer" aria-hidden="true">
              M<i />
            </span>
            <div>
              <strong>Marlon Ayala</strong>
              <span>Ingeniero de Software · Lima, Perú</span>
            </div>
          </div>

          <p className="footer-note">
            Diseñado y programado en Lima. © 2026 Marlon Ayala.
          </p>

          <div className="footer-right">
            <LimaClock />
            <a href="#inicio" className="footer-top">
              Volver arriba
              <ArrowUp width={15} height={15} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
