import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  SECTIONS,
  formatDate,
  getAdjacent,
  getWriteup,
  getWriteups,
  type WriteupMeta, domainOf } from "@/lib/content";
import { WriteupArtifact } from "@/components/writeup/writeup-artifact";
import { hideImportDate, maskFlags, maskHtbFlags } from "@/lib/body-filters";
import { renderWriteup } from "@/components/writeup/prose";
import { Toc } from "@/components/writeup/toc";

interface Props {
  params: Promise<{ section: string; slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getWriteups().map((w) => ({ section: w.sectionDir, slug: w.slug }));
}

function describe(w: WriteupMeta) {
  return [w.platform, SECTIONS[w.section].singular.toLowerCase(), "write-up"].filter(Boolean).join(" ");
}

/** The owner's summary if there is one; otherwise facts from the frontmatter only. */
function metaDescription(w: WriteupMeta) {
  if (w.summary) return w.summary;
  const facts = [w.os, w.difficulty].filter(Boolean).join(", ");
  return `${w.title}: ${describe(w)}${facts ? ` (${facts})` : ""}.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, slug } = await params;
  const w = getWriteup(section, slug);
  if (!w) return {};
  return {
    title: `${w.title}, ${describe(w)}`,
    description: metaDescription(w),
    alternates: { canonical: w.href },
    robots: w.published ? undefined : { index: false, follow: false },
    openGraph: { type: "article", title: w.title, description: metaDescription(w), url: w.href },
  };
}

export default async function WriteupPage({ params }: Props) {
  const { section, slug } = await params;
  const w = getWriteup(section, slug);
  if (!w) notFound();

  const { element, headings } = await renderWriteup(maskHtbFlags(maskFlags(hideImportDate(w.body, w.importDate)).body).body, w.title, `/writeup-assets/${w.sectionDir}/${w.slug}`);
  const { prev, next } = getAdjacent(w);
  const sectionInfo = SECTIONS[w.section];
  const showToc = headings.length >= 4;

  const meta = [
    w.platform,
    sectionInfo.singular,
    w.os,
    w.difficulty,
    w.date ? <time dateTime={w.date}>{formatDate(w.date)}</time> : null,
    `${w.readingMinutes} min read`,
  ].filter(Boolean);

  return (
    <div className="container" style={{ paddingTop: "1.5rem" }}>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/writeups">Write-ups</Link>
          </li>
          <li>
            <Link href={`/writeups/${sectionInfo.dir}`}>{sectionInfo.label}</Link>
          </li>
          <li aria-current="page">{w.title}</li>
        </ol>
      </nav>

      <article className={`sheet domain-${domainOf(w)}`} style={{ marginTop: "1.25rem" }}>
        <header className="writeup-header">
          <h1>
            {w.title}{" "}
            {!w.published && <span className="draft-flag">unpublished</span>}
          </h1>
          {w.summary && <p className="writeup-summary">{w.summary}</p>}
          <p className="meta-row" style={{ marginTop: "1rem" }}>
            {meta.map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </p>
          {w.tags.length > 0 && (
            <ul aria-label="Tags" style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginTop: "0.75rem" }}>
              {w.tags.map((t) => (
                <li key={t}>
                  <Link className="tag" href={`/writeups/tags/${t}`}>
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </header>

        <WriteupArtifact sectionDir={w.sectionDir} slug={w.slug} />

        <div className="writeup-layout" style={{ marginTop: "2rem" }}>
          {showToc && (
            <aside className="toc-aside">
              <Toc headings={headings} />
            </aside>
          )}
          <div className="prose">{element}</div>
        </div>
      </article>

      {(prev || next) && (
        <nav aria-label="More write-ups" className="pager">
          {prev && (
            <Link href={prev.href} className="prev">
              <span className="label">Previous</span>
              <span className="pager-title" style={{ display: "block" }}>
                {prev.title}
              </span>
            </Link>
          )}
          {next && (
            <Link href={next.href} className="next">
              <span className="label">Next</span>
              <span className="pager-title" style={{ display: "block" }}>
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}
