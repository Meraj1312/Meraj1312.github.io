"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Adds `run` to the diagram once, the first time it scrolls into view, which
 * starts the one-shot dot animation in CSS. Without JavaScript the class is
 * never added, so the diagram stays static. prefers-reduced-motion is handled
 * here and in CSS (globals.css turns all animation off).
 */
export function ArchRun({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add("run");
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="arch" role="group" aria-label={label}>
      {children}
    </div>
  );
}
