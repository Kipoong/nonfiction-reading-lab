"use client";

import { useState } from "react";
import { addDays } from "@/lib/cycle";
import { formatKoreanDate } from "@/lib/date";
import { addReviewPlan, removeReviewPlan, useStore } from "@/lib/store";

const SHORTCUTS = [
  { days: 1, label: "내일" },
  { days: 3, label: "3일 뒤" },
  { days: 7, label: "일주일 뒤" },
];

export function ReviewScheduler({ passageId, today }: { passageId: string; today: string }) {
  const { reviewPlans } = useStore();
  const [date, setDate] = useState("");
  const plans = reviewPlans
    .filter((p) => p.passage_id === passageId && !p.completed_at)
    .sort((a, b) => a.review_date.localeCompare(b.review_date));

  return (
    <div>
      <h3 className="font-semibold">다시 연습할 날</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {SHORTCUTS.map(({ days, label }) => (
          <button key={days} type="button" className="btn" onClick={() => addReviewPlan(passageId, addDays(today, days))}>
            {label}
          </button>
        ))}
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            addReviewPlan(passageId, date);
            setDate("");
          }}
        >
          <input
            type="date"
            aria-label="복습 날짜"
            required
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="field text-sm"
          />
          <button type="submit" className="btn">
            추가
          </button>
        </form>
      </div>
      {plans.length > 0 && (
        <ul className="mt-3">
          {plans.map((p) => (
            <li key={p.review_date} className="flex items-center gap-3 py-1 text-sm">
              {formatKoreanDate(p.review_date)}
              <button
                type="button"
                aria-label={`${formatKoreanDate(p.review_date)} 복습 빼기`}
                className="text-accent underline underline-offset-4"
                onClick={() => removeReviewPlan(passageId, p.review_date)}
              >
                빼기
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
