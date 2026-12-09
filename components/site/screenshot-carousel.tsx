"use client";

import { useEffect, useState, type KeyboardEvent } from "react";

import type { Screenshot } from "@/content/projects";

/**
 * Manual screenshot carousel: previous/next buttons, left/right arrow keys,
 * an "n of N" counter and a caption under each image. No autoplay.
 * The server renders every screenshot stacked; only after JavaScript runs
 * does it switch to one-at-a-time, so without JS the images stay stacked.
 * Hidden slides keep loading="lazy", so they load when first shown.
 */
export function ScreenshotCarousel({ shots, label }: { shots: Screenshot[]; label: string }) {
  const [enhanced, setEnhanced] = useState(false);
  const [i, setI] = useState(0);
  // Switch to carousel mode after hydration (the server can't know if JS runs).
  // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time progressive enhancement
  useEffect(() => setEnhanced(true), []);

  const n = shots.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  if (!enhanced || n < 2) {
    return (
      <div className="shots">
        {shots.map((s) => (
          <Slide key={s.src} shot={s} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKey}
    >
      {shots.map((s, k) => (
        <div
          key={s.src}
          role="group"
          aria-roledescription="slide"
          aria-label={`${k + 1} of ${n}`}
          hidden={k !== i}
        >
          <Slide shot={s} />
        </div>
      ))}
      <div className="carousel-controls">
        <button type="button" onClick={() => go(-1)} aria-label="Previous screenshot">
          ← Previous
        </button>
        <span className="carousel-count" aria-live="polite">
          {i + 1} of {n}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next screenshot">
          Next →
        </button>
      </div>
    </div>
  );
}

function Slide({ shot }: { shot: Screenshot }) {
  return (
    <figure>
      <a href={shot.src}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot; images are unoptimized site-wide */}
        <img className="shot" src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
      </a>
      <figcaption className="caption">{shot.caption}</figcaption>
    </figure>
  );
}
