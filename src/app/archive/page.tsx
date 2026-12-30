import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { ArchiveView } from "@/components/archive-view";
import { toKstDate } from "@/lib/date";
import { listPassages } from "@/lib/passages";

export const metadata: Metadata = { title: "달력" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted">달력을 불러오는 중입니다.</p>}>
      <Archive />
    </Suspense>
  );
}

async function Archive() {
  await connection();
  return <ArchiveView today={toKstDate(new Date())} passages={await listPassages()} />;
}
