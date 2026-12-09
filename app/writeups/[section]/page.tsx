import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WriteupIndex, readFilters } from "@/components/writeup/writeup-index";
import { SECTIONS, sectionFromDirName } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.values(SECTIONS).map((s) => ({ section: s.dir }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const key = sectionFromDirName((await params).section);
  if (!key) return {};
  return {
    title: `${SECTIONS[key].label} write-ups`,
    alternates: { canonical: `/writeups/${SECTIONS[key].dir}` },
  };
}

export default async function SectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const key = sectionFromDirName((await params).section);
  if (!key) notFound();
  return <WriteupIndex section={key} filters={readFilters(await searchParams)} />;
}
