"use client";

import { useState } from "react";
import { MARQUEE_ITEMS } from "../data/site";
import { Pause, Play, Sparkle } from "./Icons";

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      className="marquee"
      aria-label="Tecnologías con las que trabajo"
    >
      <div className="marquee-viewport">
        <div className={`marquee-track${paused ? " is-paused" : ""}`}>
          {[0, 1].map((copy) => (
            <ul
              className="marquee-list"
              key={copy}
              aria-hidden={copy === 1 ? "true" : undefined}
            >
              {MARQUEE_ITEMS.map((item, i) => (
                <li key={item} className={i % 2 === 1 ? "is-outline" : undefined}>
                  <span className="marquee-word">{item}</span>
                  <Sparkle className="marquee-star" width={17} height={17} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="marquee-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={
          paused
            ? "Reanudar animación de tecnologías"
            : "Pausar animación de tecnologías"
        }
        title={paused ? "Reanudar" : "Pausar"}
      >
        {paused ? (
          <Play width={14} height={14} />
        ) : (
          <Pause width={14} height={14} />
        )}
      </button>
    </section>
  );
}
