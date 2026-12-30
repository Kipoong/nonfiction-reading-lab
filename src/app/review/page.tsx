import type { Metadata } from "next";
import { ReviewView } from "@/components/review-view";
import { listPassages } from "@/lib/passages";

export const metadata: Metadata = { title: "오답노트" };

export default async function Page() {
  return <ReviewView passages={await listPassages()} />;
}
