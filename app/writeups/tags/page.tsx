import type { Metadata } from "next";
import Link from "next/link";

import { Panel } from "@/components/site/panel";
import { getTags } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tags",
  description: "Every write-up tag, with how many write-ups use it.",
  alternates: { canonical: "/writeups/tags" },
};

export default function TagsPage() {
  const tags = getTags();
  return (
    <div className="container console">
      <Panel id="tags" title="Tags" weight="primary" level={1} aside={<Link href="/writeups">All write-ups</Link>}>
        <ul className="tag-cloud">
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <Link className="tag" href={`/writeups/tags/${tag}`}>
                {tag}
              </Link>{" "}
              <span className="tag-count">{count}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
