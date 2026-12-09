import Link from "next/link";
import { SECTIONS, domainOf, type WriteupMeta } from "@/lib/content";

export function WriteupList({ items, showSection = true }: { items: WriteupMeta[]; showSection?: boolean }) {
  return (
    <ul className="rows writeup-rows">
      {items.map((w) => (
        <li key={w.href} className={`domain-${domainOf(w)}`}>
          <p>
            <Link href={w.href} className="row-title">
              {w.title}
            </Link>
            {!w.published && (
              <>
                {" "}
                <span className="draft-flag">unpublished</span>
              </>
            )}
          </p>
          <p className="row-meta">
            <span className="domain-chip">{domainOf(w).toUpperCase()}</span>{" "}
            {[
              w.platform,
              showSection ? SECTIONS[w.section].singular : undefined,
              w.os,
              w.difficulty,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {w.summary && <p className="row-desc">{w.summary}</p>}
        </li>
      ))}
    </ul>
  );
}
