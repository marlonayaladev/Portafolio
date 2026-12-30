"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { MEDALS, SOCIALS } from "../data/site";
import { asset } from "../lib/asset";
import { ArrowDown, Download, Github, Linkedin, Trophy } from "./Icons";

type NodeParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
};

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  /* ------------------------------------------------------------------ */
  /* Constelación de nodos en canvas: decorativa, pausable y accesible.  */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let running = false;
    let inView = true;
    let nodes: NodeParticle[] = [];
    const palette = { ink: "244, 239, 230", accent: "255, 122, 77" };

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      palette.ink = cs.getPropertyValue("--ink-rgb").trim() || palette.ink;
      palette.accent = cs.getPropertyValue("--accent-rgb").trim() || palette.accent;
    };

    const build = () => {
      const count = Math.round(
        Math.min(62, Math.max(20, (width * height) / 30000)),
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: 0.7 + Math.random() * 1.3,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const linkDist = Math.min(150, Math.max(92, width * 0.075));
      const still = reduceQuery.matches;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!still) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -24) a.x = width + 24;
          else if (a.x > width + 24) a.x = -24;
          if (a.y < -24) a.y = height + 24;
          else if (a.y > height + 24) a.y = -24;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.3;
            ctx.strokeStyle = `rgba(${palette.ink}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${palette.ink}, 0.5)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      /* Un par de nodos "cálidos" para dar acento sin ruido. */
      for (let i = 0; i < nodes.length; i += 9) {
        const a = nodes[i];
        ctx.fillStyle = `rgba(${palette.accent}, 0.75)`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r + 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      if (running) rafRef.current = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceQuery.matches || !inView || document.hidden) return;
      running = true;
      rafRef.current = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };

    readPalette();
    resize();

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else stop();
    });
    intersectionObserver.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const themeObserver = new MutationObserver(() => {
      readPalette();
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onReduceChange = () => {
      if (reduceQuery.matches) {
        stop();
        draw();
      } else {
        start();
      }
    };
    reduceQuery.addEventListener("change", onReduceChange);

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduceQuery.removeEventListener("change", onReduceChange);
    };
  }, []);

  /* ------------------------------------------------------------------ */
  /* Parallax suave de las etiquetas flotantes del escenario.            */
  /* ------------------------------------------------------------------ */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        stage.style.setProperty("--px", targetX.toFixed(3));
        stage.style.setProperty("--py", targetY.toFixed(3));
        frame = 0;
      });
    };

    const onLeave = () => {
      stage.style.setProperty("--px", "0");
      stage.style.setProperty("--py", "0");
    };

    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    return () => {
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            Lima, Perú
          </p>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-hello">Hola, soy</span>
            <span className="hero-line">
              <span className="hero-word hero-word--serif">Marlon</span>
            </span>
            <span className="hero-line">
              <span className="hero-word hero-word--display">
                Ayala<i>.</i>
              </span>
            </span>
          </h1>

          <p className="hero-lead">
            Ingeniero de Software en Cotton Knit y CEO de Codificado. Convierto
            sistemas críticos y monolíticos en ecosistemas escalables, y
            construyo producto Full-Stack con integridad transaccional, alta
            disponibilidad y foco real en el negocio.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#proyectos">
              Ver proyectos
              <ArrowDown className="icon-down" width={18} height={18} />
            </a>
            <a className="btn btn-ghost" href={SOCIALS.cv} download>
              Descargar CV
              <Download width={18} height={18} />
            </a>
          </div>

          <div className="hero-social">
            <span className="mono-label">También en</span>
            <a
              href="https://github.com/marlonayaladev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Marlon Ayala"
              className="hero-social-link"
            >
              <Github width={18} height={18} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/marlon-ayala/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Marlon Ayala"
              className="hero-social-link"
            >
              <Linkedin width={18} height={18} />
              <span>LinkedIn</span>
            </a>
          </div>

          <ul className="medals" aria-label="Medallas y reconocimientos">
            {MEDALS.map((medal) => (
              <li
                key={medal.id}
                className={`medal medal--${medal.kind}`}
                style={{ "--ribbon": medal.ribbon } as CSSProperties}
              >
                <span className="medal-badge" aria-hidden="true">
                  {medal.kind === "gold" ? (
                    <span className="medal-gold">
                      <Trophy width={17} height={17} />
                      <b>3×</b>
                    </span>
                  ) : (
                    <img
                      src={medal.logo}
                      alt=""
                      width={30}
                      height={30}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </span>
                <span className="medal-copy">
                  <strong>{medal.title}</strong>
                  <span>{medal.subtitle}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-stage" ref={stageRef} aria-hidden="true">
          <span className="hero-stage-tag hero-stage-tag--top">
            FIG. 01 — Full-Stack Engineer
          </span>
          <span className="hero-stage-tag hero-stage-tag--bottom">
            12.0464° S · 77.0428° O
          </span>

          <div className="hero-disc">
            <span className="hero-ring hero-ring--ticks" />
            <span className="hero-ring hero-ring--dashed" />
            <span className="hero-ring hero-ring--solid" />
          </div>

          <img
            className="hero-figure"
            src={asset("/modelo.png")}
            alt=""
            width={504}
            height={495}
            fetchPriority="high"
            decoding="async"
          />

          <span className="hero-chip hero-chip--1">
            <i className="chip-dot chip-dot--lima" />
            React + Node.js
          </span>
          <span className="hero-chip hero-chip--2">
            <i className="chip-dot chip-dot--azul" />
            AWS · Huawei Cloud
          </span>
          <span className="hero-chip hero-chip--3">
            <i className="chip-dot chip-dot--lima" />
            MediaPipe · Edge AI
          </span>
          <span className="hero-chip hero-chip--4">
            <i className="chip-dot chip-dot--cobre" />
            .NET · SQL Server
          </span>
        </div>
      </div>
    </section>
  );
}
