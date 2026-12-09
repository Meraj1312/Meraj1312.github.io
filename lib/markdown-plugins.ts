/*
 * Small unified plugins for rendering write-ups. They change presentation
 * only. The markdown source on disk is never modified.
 */

type Node = {
  type: string;
  tagName?: string;
  value?: string;
  children?: Node[];
  properties?: Record<string, unknown>;
  data?: { hName?: string; hProperties?: Record<string, unknown> };
};

function walk(node: Node, fn: (n: Node, parent: Node | null, index: number) => void, parent: Node | null = null, index = 0) {
  fn(node, parent, index);
  node.children?.forEach((c, i) => walk(c, fn, node, i));
}

export function textOf(node: Node): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

/* ---------- remark: Obsidian / GitHub callouts ----------
 * > [!note] Optional title
 * > Body text
 * becomes <aside class="callout" data-kind="note"><p class="callout-title">…</p>…</aside>
 */
const CALLOUT_RE = /^\[!(\w+)\][+-]?[ \t]*([^\n]*)\n?/;

export function remarkCallouts() {
  return (tree: Node) => {
    walk(tree, (node) => {
      if (node.type !== "blockquote") return;
      const para = node.children?.[0];
      const first = para?.type === "paragraph" ? para.children?.[0] : undefined;
      if (!para || !first || first.type !== "text" || !first.value) return;
      const m = CALLOUT_RE.exec(first.value);
      if (!m) return;

      const kind = m[1].toLowerCase();
      const title = m[2].trim() || kind.charAt(0).toUpperCase() + kind.slice(1);
      first.value = first.value.slice(m[0].length);
      if (!first.value && para.children!.length > 1 && para.children![1].type === "break") {
        para.children!.splice(1, 1);
      }
      if (!first.value) para.children!.shift();
      if (!para.children!.length) node.children!.shift();

      node.data = { hName: "aside", hProperties: { className: ["callout"], "data-kind": kind } };
      node.children!.unshift({
        type: "paragraph",
        data: { hProperties: { className: ["callout-title"] } },
        children: [{ type: "text", value: title }],
      });
    });
  };
}

/* ---------- rehype: drop a leading h1 that repeats the page title ---------- */
export function rehypeDropTitleH1(options: { title: string }) {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ");
  return (tree: Node) => {
    const kids = tree.children ?? [];
    const i = kids.findIndex((n) => n.type === "element");
    const h = kids[i];
    // The leading H1 repeats the page title, often with platform noise
    // ("HTB: Abducted", "Jarvis — Writeup"). Drop it only when, with that
    // noise removed, it is the title; a descriptive H1 is kept.
    const noise = (s: string) =>
      norm(s)
        .replace(/^(hackthebox|hack the box|htb|thm|tryhackme)( write-?up)?\s*[:—–|-]\s*/, "")
        .replace(/\s*[—–-]\s*(tryhackme\b.*|full kill chain write-?up|write-?up)\s*$/, "")
        .trim();
    if (h && h.tagName === "h1" && noise(textOf(h)) === norm(options.title)) {
      kids.splice(i, 1);
    }
  };
}

/* ---------- rehype: collect h2/h3 for the table of contents ----------
 * Runs after rehype-slug, so ids are exactly the ones in the document.
 */
export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export function rehypeCollectHeadings(options: { out: TocHeading[] }) {
  return (tree: Node) => {
    walk(tree, (node) => {
      if (node.type !== "element" || (node.tagName !== "h2" && node.tagName !== "h3")) return;
      const id = node.properties?.id;
      if (typeof id !== "string") return;
      options.out.push({ id, text: textOf(node).trim(), level: node.tagName === "h2" ? 2 : 3 });
    });
  };
}

/* ---------- rehype: label code figures ----------
 * rehype-pretty-code wraps blocks in <figure data-rehype-pretty-code-figure>.
 * We move the optional title (```bash title="x.sh") or the language into a
 * data-label attribute on the figure, and drop the original figcaption.
 */
const LANG_LABELS: Record<string, string> = {
  plaintext: "text",
  txt: "text",
  sh: "shell",
  ps1: "powershell",
  js: "javascript",
  ts: "typescript",
  py: "python",
  yml: "yaml",
};

export function rehypeCodeLabel() {
  return (tree: Node) => {
    walk(tree, (node) => {
      if (node.type !== "element" || node.tagName !== "figure") return;
      const props = node.properties ?? {};
      // rehype-pretty-code uses literal kebab-case keys, not hast camelCase.
      if (!("data-rehype-pretty-code-figure" in props)) return;

      const kids = node.children ?? [];
      const capIndex = kids.findIndex((k) => k.tagName === "figcaption");
      const pre = kids.find((k) => k.tagName === "pre");
      let label: string | undefined;
      if (capIndex >= 0) {
        label = textOf(kids[capIndex]).trim();
        kids.splice(capIndex, 1);
      }
      if (!label) {
        const lang = String(pre?.properties?.["data-language"] ?? "plaintext");
        label = LANG_LABELS[lang] ?? lang;
      }
      props["data-label"] = label;
      const lang = String(pre?.properties?.["data-language"] ?? "plaintext");
      props["data-output"] = ["plaintext", "text", "txt", "console", "output"].includes(lang) ? "true" : undefined;
      node.properties = props;
    });
  };
}
