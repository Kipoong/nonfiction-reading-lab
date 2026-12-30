import type { Metadata } from "next";
import { ArchiveView } from "@/components/archive-view";
import { listPassages } from "@/lib/passages";

export const metadata: Metadata = { title: "아카이브" };

export default async function Page() {
  return <ArchiveView passages={await listPassages()} />;
}
