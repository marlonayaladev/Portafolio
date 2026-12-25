"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { Close, Menu } from "./Icons";

const NAV = [
  { href: "#enfoque", label: "Enfoque" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#trayectoria", label: "Trayectoria" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 16);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !panelRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container site-header-inner">
        <a href="#inicio" className="brand" aria-label="Marlon Ayala — inicio">
          <span className="brand-mark" aria-hidden="true">
            M<i />
          </span>
          <span className="brand-text">
            marlon ayala
            <span className="brand-tag">portafolio</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navegación principal">
          {NAV.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <ThemeToggle />
          <a href="#contacto" className="btn btn-primary btn-small header-cta">
            Hablemos
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <Close width={19} height={19} /> : <Menu width={19} height={19} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        className="mobile-nav"
        hidden={!open}
      >
        <nav className="container mobile-nav-inner" aria-label="Navegación móvil">
          {NAV.map((item, i) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav-index">0{i + 1}</span>
              {item.label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)}>
            <span className="mobile-nav-index">05</span>
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
