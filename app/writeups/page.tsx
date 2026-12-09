import type { Metadata } from "next";
import { WriteupIndex, readFilters } from "@/components/writeup/writeup-index";

export const metadata: Metadata = {
  title: "Write-ups",
  description: "Hack The Box and TryHackMe write-ups, filterable by section, difficulty, OS and tag.",
  alternates: { canonical: "/writeups" },
};

export default async function WriteupsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return <WriteupIndex filters={readFilters(await searchParams)} />;
}
