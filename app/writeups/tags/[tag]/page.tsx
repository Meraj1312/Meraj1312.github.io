import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Panel } from "@/components/site/panel";
import { WriteupList } from "@/components/writeup/writeup-list";
import { getTags, getWriteups } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getTags().map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<{ tag: string }> }): Promise<Metadata> {
  const { tag } = await params;
  return {
    title: `Tagged ${tag}`,
    description: `Write-ups tagged ${tag}.`,
    alternates: { canonical: `/writeups/tags/${tag}` },
  };
}

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  const items = getWriteups().filter((w) => w.tags.includes(tag));
  if (items.length === 0) notFound();
  return (
    <div className="container console">
      <Panel id="tag" title={`Tag: ${tag}`} weight="primary" level={1} aside={<Link href="/writeups/tags">All tags</Link>}>
        <WriteupList items={items} />
      </Panel>
    </div>
  );
}
