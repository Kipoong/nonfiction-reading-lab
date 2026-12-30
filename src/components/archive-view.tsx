"use client";

import { useEffect, useState } from "react";
import { searchPassages } from "@/app/actions";
import { formatKoreanDate } from "@/lib/date";
import { CATEGORIES, LANGUAGE_LABEL, LANGUAGES, LEVEL_LABEL, LEVELS, type PassageSummary } from "@/lib/schema";
import { addReviewPlan, latestAttempts, passageResult, removeReviewPlan, useStore } from "@/lib/store";
import { PassageRow } from "./passage-row";

const pad = (n: number) => String(n).padStart(2, "0");

export function ArchiveView({ today, passages }: { today: string; passages: PassageSummary[] }) {
  const { attempts, bookmarks, reviewPlans } = useStore();
  const [month, setMonth] = useState(today.slice(0, 7));
  const [date, setDate] = useState(today);
  const [keyword, setKeyword] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");

  const latest = latestAttempts(attempts);
  const results = new Map(passages.map((p) => [p.id, passageResult(p, latest)]));
  const row = (p: PassageSummary) => ({ passage: p, result: results.get(p.id)!, bookmarked: p.id in bookmarks });

  const released = passages.filter((p) => p.study_date === date);
  const plansOn = (day: string) => reviewPlans.filter((p) => p.review_date === day);
  const planned = plansOn(date).flatMap((plan) =>
    passages.filter((p) => p.id === plan.passage_id).map((passage) => ({ plan, passage })),
  );
  const plannedIds = new Set(planned.map(({ passage }) => passage.id));
  const canPlan = date >= today;

  // 제목은 바로 찾고, 본문은 서버에서 찾은 결과를 더한다.
  const needle = keyword.trim().toLowerCase();
  const [bodyMatch, setBodyMatch] = useState<{ needle: string; ids: Set<string> } | null>(null);
  const [searchFailed, setSearchFailed] = useState(false);
  useEffect(() => {
    if (!needle) return;
    let stale = false;
    const timer = setTimeout(async () => {
      try {
        const ids = await searchPassages(needle);
        if (stale) return;
        setBodyMatch({ needle, ids: new Set(ids) });
        setSearchFailed(false);
      } catch {
        if (!stale) setSearchFailed(true);
      }
    }, 300);
    return () => {
      stale = true;
      clearTimeout(timer);
    };
  }, [needle]);
  const inBody = bodyMatch?.needle === needle ? bodyMatch.ids : null;
  const found = passages
    .filter(
      (p) =>
        (!language || p.language === language) &&
        (!level || p.level === level) &&
        (!category || p.topic_category === category) &&
        (!needle || p.title.toLowerCase().includes(needle) || inBody?.has(p.id)),
    )
    .sort((a, b) => b.study_date.localeCompare(a.study_date));

  const [year, monthNo] = month.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(year, monthNo - 1, 1)).getUTCDay();
  const dayCount = new Date(Date.UTC(year, monthNo, 0)).getUTCDate();

  function moveMonth(delta: number) {
    const d = new Date(Date.UTC(year, monthNo - 1 + delta, 1));
    setMonth(`${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`);
  }

  function describeDay(iso: string) {
    const sets = passages.filter((p) => p.study_date === iso);
    const done = sets.filter((p) => results.get(p.id)?.status === "done").length;
    const plans = plansOn(iso);
    return {
      set: sets.length ? (done === sets.length ? "완료" : `${done}/${sets.length}`) : "",
      review: plans.length ? (plans.every((p) => p.completed_at) ? "복습 완료" : `복습 ${plans.length}`) : "",
    };
  }

  return (
    <div className="lg:grid lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-14">
      <section aria-label="달력" className="lg:sticky lg:top-6 lg:self-start">
        <h1 className="font-serif text-3xl font-semibold">달력</h1>
        <div className="mt-6 flex items-center justify-between">
          <button type="button" className="btn" onClick={() => moveMonth(-1)} aria-label="이전 달">
            ←
          </button>
          <p className="font-semibold tabular-nums" aria-live="polite">
            {year}년 {monthNo}월
          </p>
          <button type="button" className="btn" onClick={() => moveMonth(1)} aria-label="다음 달">
            →
          </button>
        </div>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-sm">
          {["일", "월", "화", "수", "목", "금", "토"].map((w) => (
            <span key={w} className="py-1 text-muted">
              {w}
            </span>
          ))}
          {Array.from({ length: dayCount }, (_, i) => {
            const iso = `${month}-${pad(i + 1)}`;
            const day = describeDay(iso);
            const label = [
              formatKoreanDate(iso),
              iso === today && "오늘",
              day.set && `지문 ${day.set}`,
              day.review,
            ].filter(Boolean);
            return (
              <button
                key={iso}
                type="button"
                aria-pressed={date === iso}
                aria-label={label.join(", ")}
                onClick={() => setDate(iso)}
                style={i === 0 ? { gridColumnStart: firstWeekday + 1 } : undefined}
                className={`flex h-16 flex-col items-center rounded-md border pt-1.5 tabular-nums ${
                  date === iso ? "border-accent bg-panel" : "border-transparent hover:border-rule"
                }`}
              >
                <span className={iso === today ? "font-semibold text-accent underline underline-offset-4" : ""}>{i + 1}</span>
                <span className="text-xs text-muted">{day.set}</span>
                <span className="whitespace-nowrap text-xs font-semibold text-accent">{day.review.replace("완료", "✓")}</span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-10 space-y-12 lg:mt-0">
        <section aria-labelledby="selected-day">
          <h2 id="selected-day" className="font-serif text-2xl font-semibold" aria-live="polite">
            {formatKoreanDate(date)}
          </h2>

          <h3 className="mt-6 border-b border-ink pb-3 font-semibold">다시 연습할 지문</h3>
          {planned.length ? (
            <ul>
              {planned.map(({ plan, passage }) => (
                <PassageRow
                  key={passage.id}
                  {...row(passage)}
                  action={
                    plan.completed_at ? (
                      <span className="text-sm font-semibold text-good">복습 완료</span>
                    ) : (
                      <button type="button" className="btn" onClick={() => removeReviewPlan(passage.id, date)}>
                        빼기
                      </button>
                    )
                  }
                />
              ))}
            </ul>
          ) : (
            <p className="py-5 text-sm text-muted">
              {canPlan ? "아래 목록에서 이날 다시 연습할 지문을 골라 넣으세요." : "이날 잡아 둔 복습이 없습니다."}
            </p>
          )}

          {released.length > 0 && (
            <>
              <h3 className="mt-8 border-b border-ink pb-3 font-semibold">이날 나온 지문</h3>
              <ul>
                {released.map((p) => (
                  <PassageRow key={p.id} {...row(p)} />
                ))}
              </ul>
            </>
          )}
        </section>

        <section aria-labelledby="find">
          <h2 id="find" className="font-serif text-2xl font-semibold">
            지문 찾기
          </h2>
          <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
            <input
              type="search"
              aria-label="키워드"
              placeholder="제목이나 본문에서 찾기"
              maxLength={100}
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="field col-span-3 text-base"
            />
            <Filter label="언어" value={language} onChange={setLanguage} options={LANGUAGES.map((v) => [v, LANGUAGE_LABEL[v]])} />
            <Filter label="난이도" value={level} onChange={setLevel} options={LEVELS.map((v) => [v, LEVEL_LABEL[v]])} />
            <Filter label="분야" value={category} onChange={setCategory} options={CATEGORIES.map((v) => [v, v])} />
          </div>
          <p className="mt-6 border-b border-ink pb-3 text-sm" aria-live="polite">
            {found.length}편
            {needle && !inBody && (searchFailed ? " · 본문은 찾지 못했습니다" : " · 본문에서 찾는 중")}
          </p>
          {found.length ? (
            <ul>
              {found.map((p) => (
                <PassageRow
                  key={p.id}
                  {...row(p)}
                  showDate
                  action={
                    canPlan &&
                    (plannedIds.has(p.id) ? (
                      <span className="text-sm text-muted">넣었습니다</span>
                    ) : (
                      <button type="button" className="btn" onClick={() => addReviewPlan(p.id, date)}>
                        {formatKoreanDate(date).replace(/ .요일$/, "")}에 연습
                      </button>
                    ))
                  }
                />
              ))}
            </ul>
          ) : (
            <p className="py-12 text-muted">조건에 맞는 지문이 없습니다. 필터를 줄이거나 다른 낱말로 찾아보세요.</p>
          )}
        </section>
      </div>
    </div>
  );
}

type FilterProps = { label: string; value: string; onChange: (value: string) => void; options: [string, string][] };

function Filter({ label, value, onChange, options }: FilterProps) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="field min-w-0">
      <option value="">{label} 전체</option>
      {options.map(([v, text]) => (
        <option key={v} value={v}>
          {text}
        </option>
      ))}
    </select>
  );
}
