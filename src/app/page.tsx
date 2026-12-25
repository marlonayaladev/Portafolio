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
  GraduationCap,
  Layers,
  Linkedin,
  Workflow,
} from "./components/Icons";
import {
  CERTIFICATIONS,
  PILLARS,
  SOCIALS,
  STACK_GROUPS,
  TIMELINE,
} from "./data/site";

const PILLAR_ICONS = {
  layers: Layers,
  workflow: Workflow,
  compass: Compass,
} as const;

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
            <div className="section-head reveal">
              <div>
                <p className="kicker">
                  <span>01</span> Enfoque
                </p>
                <h2 id="enfoque-title" className="section-title">
                  Pienso en <em>sistemas</em>,
                  <br />
                  no en pantallas.
                </h2>
              </div>
              <p className="section-lead">
                Mi trabajo vive donde se cruzan la arquitectura, los datos y el
                producto. CEO de Codificado y estos son los tres principios con
                los que abordo cada proyecto.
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

            <article
              className="now-card reveal"
              aria-label="Codificado, firma de ingeniería de software"
            >
              <div className="now-brand">
                <span className="now-logo">
                  <img
                    src="/brands/codificado-mark.svg"
                    alt=""
                    width={46}
                    height={46}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <div>
                  <p className="mono-label">Actualidad · Codificado</p>
                  <h3>
                    CEO &amp; Arquitecto de Software
                    <span>Firma peruana de ingeniería · SaaS B2B</span>
                  </h3>
                </div>
              </div>

              <div className="now-meta">
                <p>
                  <strong>Nuestro SaaS contable</strong> automatiza los procesos
                  vinculados a SUNAT de MYPES peruanas: de la ingesta de
                  comprobantes al cumplimiento, sin doble digitación.
                </p>
                <p className="now-facts">
                  Fundador desde 2025 · SaaS B2B · SUNAT · Multiempresa
                </p>
              </div>

              <a
                className="now-link"
                href="/demo/contable"
                target="_blank"
                rel="noopener"
              >
                Probar la demo
                <ArrowUpRight className="icon-ne" width={17} height={17} />
              </a>
            </article>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* 02 — Proyectos (interactivo, cliente)                        */}
        {/* ------------------------------------------------------------ */}
        <Projects />

        {/* ------------------------------------------------------------ */}
        {/* 03 — Stack                                                   */}
        {/* ------------------------------------------------------------ */}
        <section
          id="stack"
          className="section stack"
          aria-labelledby="stack-title"
        >
          <div className="container">
            <div className="section-head reveal">
              <div>
                <p className="kicker">
                  <span>03</span> Stack
                </p>
                <h2 id="stack-title" className="section-title">
                  Herramientas con las que <em>construyo.</em>
                </h2>
              </div>
              <p className="section-lead">
                Elegidas por el problema, no por la moda. Del prototipo a
                producción, de la interfaz a la base de datos.
              </p>
            </div>

            <div className="stack-grid">
              {STACK_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="stack-group reveal"
                  data-cat={group.accent}
                >
                  <div className="stack-group-head">
                    <i className="stack-dot" aria-hidden="true" />
                    <h3>{group.title}</h3>
                    <span className="stack-count" aria-hidden="true">
                      {String(group.items.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="stack-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ */}
        {/* 04 — Trayectoria                                             */}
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
                  <span>04</span> Trayectoria
                </p>
                <h2 id="trayectoria-title" className="section-title">
                  Dónde he <em>sumado</em> kilómetros.
                </h2>
              </div>
              <p className="section-lead">
                Experiencia, formación y certificaciones. De freelance a
                fundador, pasando por producto, banca de datos y sector
                público.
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
                      <p className="timeline-period">{item.period}</p>
                      <div className="timeline-card">
                        <div className="timeline-head">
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

              <aside className="journey-side reveal" aria-label="Formación y certificaciones">
                <div className="edu-card">
                  <div className="edu-icon" aria-hidden="true">
                    <GraduationCap width={22} height={22} />
                  </div>
                  <div>
                    <span className="mono-label">Formación</span>
                    <h3>Ingeniería de Software</h3>
                    <p className="edu-school">Universidad de Lima</p>
                    <p className="edu-period">2023 — 2027 · En curso</p>
                  </div>
                </div>

                <div className="cert-card">
                  <span className="mono-label">Certificaciones</span>
                  <ul>
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.name}>
                        <span
                          className="cert-badge"
                          data-cat={cert.accent}
                        >
                          {cert.org}
                        </span>
                        <div>
                          <strong>{cert.name}</strong>
                          <span>{cert.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lang-card">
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
        {/* 05 — Contacto                                                */}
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
                  <span>05</span> Contacto
                </p>
                <h2 id="contacto-title" className="contact-title">
                  ¿Construimos algo que <em>aguante</em> producción?
                </h2>
                <p className="contact-lead">
                  Si tienes un producto por construir o un sistema que
                  modernizar, conversemos. Respondo por LinkedIn y GitHub.
                </p>

                <div className="contact-actions">
                  <a
                    className="btn btn-primary"
                    href={SOCIALS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin width={18} height={18} />
                    Hablemos por LinkedIn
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
                    CEO de Codificado · Lima, Perú · UTC−5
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
              <span>CEO de Codificado · Ingeniero de Software</span>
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
