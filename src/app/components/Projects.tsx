"use client";

import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { flushSync } from "react-dom";
import {
  CATEGORIES,
  CATEGORY_LABEL,
  PROJECTS,
  type FilterId,
  type Project,
} from "../data/projects";
import ProjectDialog from "./ProjectDialog";
import { ArrowUpRight, Lock } from "./Icons";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: PROJECTS.length };
    for (const project of PROJECTS) {
      for (const category of project.categories) {
        result[category] = (result[category] ?? 0) + 1;
      }
    }
    return result;
  }, []);

  const visible =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  const applyFilter = (next: FilterId) => {
    if (next === filter) return;

    const doc = document as ViewTransitionDocument;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!doc.startViewTransition || reduceMotion || document.hidden) {
      setFilter(next);
      return;
    }

    /* View Transitions: cada tarjeta conserva su nombre y se reacomoda. */
    doc.startViewTransition(() => {
      flushSync(() => setFilter(next));
    });
  };

  const prefetch = (project: Project) => {
    const first = project.media[0];
    if (first?.type === "image") {
      const image = new Image();
      image.src = first.src;
    }
  };

  const onCardPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    card.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const activeProject = PROJECTS.find((project) => project.id === activeId) ?? null;

  return (
    <section
      id="proyectos"
      className="section projects"
      aria-labelledby="proyectos-title"
    >
      <div className="container">
        <div className="section-head reveal">
          <div>
            <p className="kicker">
              <span>02</span> Proyectos
            </p>
            <h2 id="proyectos-title" className="section-title">
              Trabajo que ya está <em>en producción.</em>
            </h2>
          </div>
          <p className="section-lead">
            Siete proyectos en producción y varios más que no puedo mostrar.
            Filtra por especialidad y abre cada caso para ver el detalle.
          </p>
        </div>

        <div className="projects-toolbar reveal">
          <div
            className="filters"
            role="group"
            aria-label="Filtrar proyectos por especialidad"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  className={`filter-chip${active ? " is-active" : ""}`}
                  aria-pressed={active}
                  data-cat={category.id}
                  onClick={() => applyFilter(category.id)}
                >
                  {category.id !== "all" ? (
                    <i className="filter-dot" aria-hidden="true" />
                  ) : null}
                  {category.label}
                  <span className="filter-count" aria-hidden="true">
                    {counts[category.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="projects-count" role="status" aria-live="polite">
            Mostrando <strong>{visible.length}</strong> de {PROJECTS.length}
          </p>
        </div>

        <div className="projects-grid" ref={gridRef}>
          {visible.map((project) => {
            const cover = project.media[0];
            const isVideo = cover.type === "video";
            return (
              <article
                key={project.id}
                className={`pcard${
                  project.confidential ? " is-confidential" : ""
                }`}
                data-cat={project.primaryCategory}
                style={
                  { viewTransitionName: `proj-${project.id}` } as CSSProperties
                }
                onPointerEnter={() => prefetch(project)}
                onPointerMove={onCardPointerMove}
              >
                <div
                  className={`pcard-media pcard-media--${
                    project.mediaVariant ?? "default"
                  }`}
                >
                  {isVideo ? (
                    <video
                      src={cover.src}
                      poster={cover.poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                    />
                  ) : (
                    <img
                      src={cover.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={800}
                      height={500}
                    />
                  )}
                  <span className="pcard-index" aria-hidden="true">
                    {project.index}
                  </span>
                  <span className="pcard-badge">
                    {project.confidential ? (
                      <>
                        <Lock width={12} height={12} />
                        Próximamente
                      </>
                    ) : (
                      CATEGORY_LABEL[project.primaryCategory]
                    )}
                  </span>
                  {project.stat ? (
                    <span className="pcard-stat">
                      <strong>{project.stat.value}</strong>
                      <span>{project.stat.label}</span>
                    </span>
                  ) : null}
                </div>

                <div className="pcard-body">
                  <p className="pcard-meta">
                    <span className="pcard-cat">
                      <i aria-hidden="true" />
                      {CATEGORY_LABEL[project.primaryCategory]}
                    </span>
                    <span className="pcard-year">{project.year}</span>
                  </p>
                  <h3 className="pcard-title">{project.title}</h3>
                  <p className="pcard-desc">{project.tagline}</p>
                  <div className="pcard-foot">
                    <ul className="pcard-stack" aria-label="Tecnologías">
                      {project.stack.slice(0, 3).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <span className="pcard-arrow" aria-hidden="true">
                      <ArrowUpRight width={18} height={18} />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="pcard-hit"
                  aria-haspopup="dialog"
                  aria-label={`Abrir caso: ${project.title}`}
                  onClick={() => setActiveId(project.id)}
                />
              </article>
            );
          })}
        </div>

        <aside className="more-panel reveal" aria-labelledby="more-title">
          <div className="more-copy">
            <p className="kicker">
              <span>+</span> Y hay más…
            </p>
            <h3 id="more-title" className="more-title">
              Hay más trabajo que <em>no puedo mostrar.</em>
            </h3>
            <p className="more-text">
              Parte de lo que hago vive bajo confidencialidad: sistemas
              internos, plataformas para clientes y productos que todavía no
              salen al público. Con <strong>+5 años de experiencia</strong>{" "}
              construyendo software, lo que ves arriba es solo una parte de la
              historia.
            </p>
            <ul className="more-stats" aria-label="En resumen">
              <li>
                <strong>+5</strong>
                <span>años de experiencia</span>
              </li>
              <li>
                <strong>7</strong>
                <span>casos públicos aquí</span>
              </li>
              <li>
                <strong>…</strong>
                <span>y varios más de clientes</span>
              </li>
            </ul>
          </div>

          <div className="more-lock" aria-hidden="true">
            {[
              "Sistema interno · Sector textil",
              "Plataforma para clientes",
              "Producto en beta privada",
              "Automatización & datos",
            ].map((label) => (
              <div key={label} className="more-tile">
                <span className="more-tile-lines">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="more-tile-lock">
                  <Lock width={16} height={16} />
                </span>
                <span className="more-tile-label">{label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      <ProjectDialog project={activeProject} onClose={() => setActiveId(null)} />
    </section>
  );
}
