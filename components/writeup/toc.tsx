"use client";

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/markdown-plugins";

function numbered(headings: TocHeading[]) {
  let h2 = 0;
  let h3 = 0;
  return headings.map((h) => {
    if (h.level === 2) {
      h2 += 1;
      h3 = 0;
      return { ...h, n: `${h2}` };
    }
    h3 += 1;
    return { ...h, n: h2 ? `${h2}.${h3}` : `${h3}` };
  });
}

function List({ items, active }: { items: ReturnType<typeof numbered>; active: string | null }) {
  return (
    <ol className="toc-list">
      {items.map((h) => (
        <li key={h.id} data-level={h.level}>
          <a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined}>
            <span className="toc-n">{h.n}</span>
            <span>{h.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Two renderings of the same list: a collapsible block above the article on
 * narrow screens, and a sticky rail on wide screens (CSS decides which shows).
 * The current section is highlighted while scrolling.
 */
export function Toc({ headings }: { headings: TocHeading[] }) {
  const items = numbered(headings);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "0px 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings]);

  return (
    <>
      <details className="toc-inline">
        <summary>On this page</summary>
        <nav aria-label="On this page">
          <List items={items} active={null} />
        </nav>
      </details>
      <nav className="toc-rail" aria-label="On this page">
        <p className="toc-heading">On this page</p>
        <List items={items} active={active} />
      </nav>
    </>
  );
}
