"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "./Icons";

type Theme = "dark" | "light";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggle = () => {
    const next: Theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* almacenamiento no disponible: el tema aplica solo a esta visita */
    }
    setTheme(next);
  };

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={toggle}
      aria-label={theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}
      title={theme === "light" ? "Tema oscuro" : "Tema claro"}
    >
      <span className="theme-icon theme-icon-sun" aria-hidden="true">
        <Sun width={17} height={17} />
      </span>
      <span className="theme-icon theme-icon-moon" aria-hidden="true">
        <Moon width={17} height={17} />
      </span>
    </button>
  );
}
