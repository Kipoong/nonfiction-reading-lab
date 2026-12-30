"use client";

import type { Attempt, Records, ReviewPlan } from "./store";
import { browserClient } from "./supabase/browser";

// 로그인한 사용자의 학습 기록. user_id는 보내지 않는다. DB가 auth.uid()로 채우고 RLS로 확인한다.

const PAGE_SIZE = 1000;

type Page<T> = PromiseLike<{ data: T[] | null; error: Error | null }>;

async function readAll<T>(page: (from: number, to: number) => Page<T>): Promise<T[]> {
  const all: T[] = [];
  for (;;) {
    const { data, error } = await page(all.length, all.length + PAGE_SIZE - 1);
    if (error) throw error;
    all.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return all;
  }
}

export async function loadRecords(): Promise<Records> {
  const db = browserClient();
  const [attempts, bookmarks, reviewPlans] = await Promise.all([
    readAll<Attempt>((from, to) =>
      db
        .from("user_attempts")
        .select("question_id, passage_id, selected_index, is_correct, read_duration_sec, try_no, attempted_at")
        .order("attempted_at")
        .order("id")
        .range(from, to),
    ),
    readAll<{ passage_id: string; memo: string; created_at: string }>((from, to) =>
      db.from("bookmarks").select("passage_id, memo, created_at").order("id").range(from, to),
    ),
    readAll<ReviewPlan>((from, to) =>
      db.from("review_plans").select("passage_id, review_date, completed_at").order("id").range(from, to),
    ),
  ]);
  return {
    attempts,
    bookmarks: Object.fromEntries(bookmarks.map(({ passage_id, ...rest }) => [passage_id, rest])),
    reviewPlans,
  };
}

/** 응답을 놓쳐 다시 보내도 중복되지 않도록 id를 미리 정해 둔다. 정답 여부와 시각은 DB가 정한다. */
export function insertAttempts(attempts: Attempt[]): () => Promise<void> {
  const rows = attempts.map((a) => ({
    id: crypto.randomUUID(),
    question_id: a.question_id,
    passage_id: a.passage_id,
    selected_index: a.selected_index,
    read_duration_sec: a.read_duration_sec,
    try_no: a.try_no,
  }));
  return async () => {
    await browserClient().from("user_attempts").upsert(rows, { ignoreDuplicates: true }).throwOnError();
  };
}

export async function putBookmark(passage_id: string, memo: string | null) {
  const table = browserClient().from("bookmarks");
  if (memo === null) await table.delete().eq("passage_id", passage_id).throwOnError();
  else await table.upsert({ passage_id, memo }, { onConflict: "user_id,passage_id" }).throwOnError();
}

export async function insertReviewPlan(passage_id: string, review_date: string) {
  await browserClient()
    .from("review_plans")
    .upsert({ passage_id, review_date }, { onConflict: "user_id,passage_id,review_date", ignoreDuplicates: true })
    .throwOnError();
}

export async function deleteReviewPlan(passage_id: string, review_date: string) {
  await browserClient().from("review_plans").delete().match({ passage_id, review_date }).throwOnError();
}

export async function finishReviewPlans(passage_id: string, today: string, completed_at: string) {
  await browserClient()
    .from("review_plans")
    .update({ completed_at })
    .eq("passage_id", passage_id)
    .lte("review_date", today)
    .is("completed_at", null)
    .throwOnError();
}

/** 본인 기록만 지워진다(RLS). 조건 없는 삭제는 Supabase가 막으므로 항상 참인 조건을 붙인다. */
export async function deleteAllRecords() {
  const db = browserClient();
  for (const table of ["user_attempts", "bookmarks", "review_plans"]) {
    await db.from(table).delete().not("id", "is", null).throwOnError();
  }
}
