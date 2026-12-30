import { Suspense } from "react";
import type { Metadata } from "next";
import { ReviewView } from "@/components/review-view";
import { listPassages } from "@/lib/passages";

export const metadata: Metadata = { title: "오답노트" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted">오답노트를 불러오는 중입니다.</p>}>
      <Review />
    </Suspense>
  );
}

async function Review() {
  return <ReviewView passages={await listPassages()} />;
}
