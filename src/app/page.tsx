import { Suspense } from "react";
import { connection } from "next/server";
import { TodayView } from "@/components/today-view";
import { toKstDate } from "@/lib/date";
import { listPassages } from "@/lib/passages";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted">오늘의 지문을 불러오는 중입니다.</p>}>
      <Today />
    </Suspense>
  );
}

async function Today() {
  await connection();
  return <TodayView today={toKstDate(new Date())} archive={await listPassages()} />;
}
