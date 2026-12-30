import { Suspense } from "react";
import { connection } from "next/server";
import { TodayView } from "@/components/today-view";
import { toKstDate } from "@/lib/date";
import { getDailyPassages } from "@/lib/passages";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted">오늘의 지문을 불러오는 중입니다.</p>}>
      <Today />
    </Suspense>
  );
}

async function Today() {
  await connection();
  const today = toKstDate(new Date());
  const daily = await getDailyPassages(today);
  return <TodayView today={today} {...daily} />;
}
