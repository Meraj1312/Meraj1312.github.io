/**
 * Visible placeholder for information Mohammad still has to supply.
 * Rendered in development only. In production nothing is shown, so a
 * missing fact never ships as filler text.
 */
import { DEV } from "@/lib/env";

export function Todo({ children }: { children: React.ReactNode }) {
  if (!DEV) return null;
  return <span className="todo">TODO: {children}</span>;
}
