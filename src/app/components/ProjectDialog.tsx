"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORY_LABEL, type Project } from "../data/projects";
import { asset } from "../lib/asset";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Close,
  Info,
  Lock,
} from "./Icons";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

const pad = (value: number) => String(value).padStart(2, "0");

export default function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closingRef = useRef(false);
  const [index, setIndex] = useState(0);
  const [closing, setClosing] = useState(false);

  /* Reinicia el carrusel al cambiar de caso. */
  useEffect(() => {
    setIndex(0);
  }, [project?.id]);

  /* Abre el dialog nativo (top layer, inert, foco atrapado y Esc gratis). */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;

    closingRef.current = false;
    setClosing(false);

    if (!dialog.open) {
      dialog.showModal();
      const body = dialog.querySelector<HTMLElement>(".case-body");
      if (body) body.scrollTop = 0;
    }
  }, [project]);

  /* Cierre animado: espera la transición de salida antes de llamar a close(). */
  const requestClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || closingRef.current) return;

    closingRef.current = true;
    setClosing(true);

    await new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        const animations =
          typeof dialog.getAnimations === "function"
            ? dialog.getAnimations({ subtree: false })
            : [];
        if (animations.length === 0) {
          resolve();
          return;
        }
        Promise.race([
          Promise.allSettled(animations.map((animation) => animation.finished)),
          new Promise((done) => setTimeout(done, 360)),
        ]).then(() => resolve());
      });
    });

    if (!closingRef.current) return;
    dialog.close();
  }, []);

  /* Navegación con teclado dentro del caso abierto. */
  useEffect(() => {
    if (!project) return;
    const total = project.media.length;
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLVideoElement) return;
      if (event.key === "ArrowRight") {
        setIndex((value) => (value + 1) % total);
      } else if (event.key === "ArrowLeft") {
        setIndex((value) => (value - 1 + total) % total);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [project]);

  /* Fallback de "light dismiss" donde `closedby` aún no existe (Safari). */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) void requestClose();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [project, requestClose]);

  const total = project?.media.length ?? 0;
  const safeIndex = total > 0 ? Math.min(index, total - 1) : 0;
  const media = project?.media[safeIndex];

  return (
    <dialog
      ref={dialogRef}
      className={`case-dialog${closing ? " is-closing" : ""}`}
      aria-labelledby={project ? "case-title" : undefined}
      data-closing={closing ? "" : undefined}
      {...({ closedby: "any" } as Record<string, string>)}
      onCancel={(event) => {
        event.preventDefault();
        void requestClose();
      }}
      onClose={() => {
        closingRef.current = false;
        setClosing(false);
        onClose();
      }}
    >
      {project && media ? (
        <>
          <div
            className={`case-media case-media--${
              project.mediaVariant ?? "default"
            }`}
          >
            {media.type === "video" ? (
              <video
                key={media.src}
                className="case-media-item"
                src={asset(media.src)}
                poster={media.poster ? asset(media.poster) : undefined}
                controls
                playsInline
                preload="metadata"
                aria-label={media.alt}
              />
            ) : (
              <img
                key={media.src}
                className="case-media-item"
                src={asset(media.src)}
                alt={media.alt}
                decoding="async"
              />
            )}

            {total > 1 ? (
              <>
                <button
                  type="button"
                  className="case-nav case-nav--prev"
                  onClick={() =>
                    setIndex((value) => (value - 1 + total) % total)
                  }
                  aria-label="Medio anterior"
                >
                  <ChevronLeft width={20} height={20} />
                </button>
                <button
                  type="button"
                  className="case-nav case-nav--next"
                  onClick={() => setIndex((value) => (value + 1) % total)}
                  aria-label="Medio siguiente"
                >
                  <ChevronRight width={20} height={20} />
                </button>
              </>
            ) : null}

            <div className="case-media-bar">
              <span className="case-counter" aria-hidden="true">
                {pad(safeIndex + 1)} / {pad(total)}
              </span>
              {total > 1 ? (
                <div className="case-dots" role="group" aria-label="Medios del proyecto">
                  {project.media.map((item, dotIndex) => (
                    <button
                      key={item.src}
                      type="button"
                      className={`case-dot${
                        dotIndex === safeIndex ? " is-active" : ""
                      }`}
                      onClick={() => setIndex(dotIndex)}
                      aria-label={`Ver medio ${dotIndex + 1} de ${total}`}
                      aria-current={dotIndex === safeIndex ? "true" : undefined}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            className="case-close"
            onClick={() => void requestClose()}
            aria-label="Cerrar caso"
          >
            <Close width={20} height={20} />
          </button>

          <div
            className="case-body"
            tabIndex={0}
            role="region"
            aria-label="Detalle del caso"
          >
            <div className="case-chips">
              <span className="case-cat" data-cat={project.primaryCategory}>
                {CATEGORY_LABEL[project.primaryCategory]}
              </span>
              {project.confidential ? (
                <span className="case-soon">
                  <Lock width={13} height={13} />
                  Próximamente
                </span>
              ) : null}
              <span className="case-year">{project.year}</span>
            </div>

            <h1 id="case-title" className="case-title">
              {project.title}
            </h1>
            <p className="case-meta">
              {project.role} · {project.period}
            </p>

            <p className="case-overview">{project.overview}</p>

            {project.demoNote ? (
              <p className="case-note">
                <Info width={14} height={14} />
                {project.demoNote}
              </p>
            ) : null}

            {project.impact ? (
              <div className="case-impact">
                <span className="case-label">Impacto</span>
                <p>{project.impact}</p>
              </div>
            ) : null}

            {project.highlights?.length ? (
              <div className="case-highlights">
                <span className="case-label">Lo clave</span>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <Check width={15} height={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="case-stack">
              <span className="case-label">Stack</span>
              <ul>
                {project.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {project.links.length > 0 ? (
              <div className="case-links">
                {project.links.map((link, linkIndex) => (
                  <a
                    key={link.href}
                    className={`btn ${
                      linkIndex === 0 && link.variant === "primary"
                        ? "btn-primary"
                        : "btn-ghost"
                    }`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="icon-ne"
                      width={17}
                      height={17}
                    />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </dialog>
  );
}
