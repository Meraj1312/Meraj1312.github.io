import type { ReactNode } from "react";

/**
 * A plain site link that opens in a new tab. Same neutral underlined style as
 * every other link; the new-tab note is for screen readers only.
 */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
