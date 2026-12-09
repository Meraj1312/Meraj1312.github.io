import Link from "next/link";
import type { ArtifactSource } from "@/content/artifacts";

type Props = {
  id: string;
  title: string;
  /** Right-aligned note in the header, e.g. "from: Factory". */
  aside?: React.ReactNode;
  /** primary = filled and framed; quiet = a rule and a small label. */
  weight?: "primary" | "quiet";
  /** Set when the panel is shown in dev only because its source is unpublished. */
  devOnlyReason?: string;
  className?: string;
  /** Heading level. Use 1 when the panel is the page itself. */
  level?: 1 | 2;
  children: React.ReactNode;
};

export function Panel({ id, title, aside, weight = "quiet", devOnlyReason, className, level = 2, children }: Props) {
  const H = level === 1 ? "h1" : "h2";
  const cls = [weight === "primary" ? "panel" : "quiet", devOnlyReason && "dev-only", className]
    .filter(Boolean)
    .join(" ");
  const head = (
    <>
      <H id={id}>{title}</H>
      {aside && <span className="src">{aside}</span>}
    </>
  );
  return (
    <section aria-labelledby={id} className={cls}>
      {weight === "primary" ? (
        <>
          <div className="panel-head">{head}</div>
          <div className="panel-body">
            {devOnlyReason && <span className="dev-only-note">dev only: {devOnlyReason}</span>}
            {children}
          </div>
        </>
      ) : (
        <>
          <div className="quiet-head">{head}</div>
          {devOnlyReason && <span className="dev-only-note">dev only: {devOnlyReason}</span>}
          {children}
        </>
      )}
    </section>
  );
}

export function SourceLink({ source }: { source: ArtifactSource }) {
  return <Link href={`/writeups/${source.section}/${source.slug}`}>{source.title}</Link>;
}
