import type { Metadata } from "next";
import type { ReactNode } from "react";

/*
 * Knowledge is kept but not linked from anywhere and not indexed
 * (DIRECTION.md, routes table). Its pages fetch from GitHub only when
 * someone visits them: force-dynamic keeps those fetches out of the build.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function KnowledgeLayout({ children }: { children: ReactNode }) {
  return children;
}
