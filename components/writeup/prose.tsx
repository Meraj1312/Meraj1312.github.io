import type { ComponentProps, ReactNode } from "react";
import { MarkdownAsync } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import { createCssVariablesTheme } from "shiki";

import {
  remarkCallouts,
  rehypeCodeLabel,
  rehypeCollectHeadings,
  rehypeDropTitleH1,
  type TocHeading,
} from "@/lib/markdown-plugins";
import { CopyButton } from "./copy-button";

// Colours come from CSS variables (see globals.css), so one theme follows
// both light and dark mode.
const codeTheme = createCssVariablesTheme({
  name: "site",
  variablePrefix: "--code-",
  fontStyle: true,
});

function isExternal(href?: string) {
  return !!href && /^https?:\/\//i.test(href) && !href.startsWith("https://meraj1312.vercel.app");
}

function makeComponents(assetBase: string) {
  return {
  a({ href, children, node: _node, ...rest }: ComponentProps<"a"> & { node?: unknown }) {
    if (isExternal(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  },

  figure({ children, node: _node, ...props }: ComponentProps<"figure"> & { node?: unknown }) {
    const p = props as Record<string, unknown>;
    if (!("data-rehype-pretty-code-figure" in p)) return <figure {...props}>{children}</figure>;
    const label = String(p["data-label"] ?? "text");
    return (
      <figure className="code-block" data-output={p["data-output"] as string | undefined}>
        <div className="code-header">
          <span className="code-label">{label}</span>
          <CopyButton />
        </div>
        {children as ReactNode}
      </figure>
    );
  },

  table({ children, node: _node, ...props }: ComponentProps<"table"> & { node?: unknown }) {
    return (
      <div className="table-wrap" tabIndex={0} role="region" aria-label="Table, scrolls horizontally">
        <table {...props}>{children}</table>
      </div>
    );
  },

  img({ src, alt, node: _node, ...props }: ComponentProps<"img"> & { node?: unknown }) {
    if (!src) return null;
    // Relative paths point at assets copied by scripts/import-writeups.mjs.
    const raw = String(src);
    const url = /^(https?:|data:|\/)/i.test(raw) ? raw : `${assetBase}/${raw.replace(/^\.\//, "")}`;
    return (
      <a href={url} className="img-link">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt={alt ?? ""} loading="lazy" decoding="async" {...props} />
      </a>
    );
  },
  };
}

/**
 * Renders a write-up body on the server, with syntax highlighting at build
 * time. Returns the rendered element plus the h2/h3 headings for the TOC.
 */
export async function renderWriteup(body: string, title: string, assetBase: string) {
  const headings: TocHeading[] = [];
  const element = await MarkdownAsync({
    children: body,
    remarkPlugins: [remarkGfm, remarkCallouts],
    rehypePlugins: [
      [rehypeDropTitleH1, { title }],
      rehypeSlug,
      [rehypeCollectHeadings, { out: headings }],
      [
        rehypePrettyCode,
        {
          theme: codeTheme,
          keepBackground: false,
          defaultLang: { block: "plaintext" },
          bypassInlineCode: true,
        },
      ],
      rehypeCodeLabel,
    ],
    components: makeComponents(assetBase),
  });
  return { element, headings };
}
