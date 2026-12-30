"use client";

import { useState } from "react";
import { formatKoreanDate } from "@/lib/date";
import { CATEGORIES, LANGUAGE_LABEL, LANGUAGES, LEVEL_LABEL, LEVELS, type Passage } from "@/lib/schema";
import { latestAttempts, passageResult, useStore } from "@/lib/store";
import { PassageRow } from "./passage-row";

const pad = (n: number) => String(n).padStart(2, "0");

export function ArchiveView({ passages }: { passages: Passage[] }) {
  const { attempts, bookmarks } = useStore();
  const latestDate = passages.map((p) => p.study_date).sort().at(-1) ?? "2026-01-01";
  const [month, setMonth] = useState(latestDate.slice(0, 7));
  const [date, setDate] = useState<string | null>(null);
  const [keyword, setKeyword] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");

  const latest = latestAttempts(attempts);
  const results = new Map(passages.map((p) => [p.id, passageResult(p, latest)]));

  const byDate = new Map<string, { total: number; done: number }>();
  for (const p of passages) {
    const day = byDate.get(p.study_date) ?? { total: 0, done: 0 };
    day.total += 1;
    if (results.get(p.id)?.done) day.done += 1;
    byDate.set(p.study_date, day);
  }

  const needle = keyword.trim().toLowerCase();
  const visible = passages
    .filter(
      (p) =>
        (!date || p.study_date === date) &&
        (!language || p.language === language) &&
        (!level || p.level === level) &&
        (!category || p.topic_category === category) &&
        (!needle || `${p.title}\n${p.body}`.toLowerCase().includes(needle)),
    )
    .sort((a, b) => b.study_date.localeCompare(a.study_date));

  const [year, monthNo] = month.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(year, monthNo - 1, 1)).getUTCDay();
  const dayCount = new Date(Date.UTC(year, monthNo, 0)).getUTCDate();

  function moveMonth(delta: number) {
    const d = new Date(Date.UTC(year, monthNo - 1 + delta, 1));
    setMonth(`${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`);
    setDate(null);
  }

  return (
    <div className="lg:grid lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
      <section aria-label="달력">
        <h1 className="font-serif text-3xl font-semibold">아카이브</h1>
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
            const day = byDate.get(iso);
            const complete = day && day.done === day.total;
            return (
              <button
                key={iso}
                type="button"
                disabled={!day}
                aria-pressed={date === iso}
                aria-label={day ? `${formatKoreanDate(iso)}, ${day.total}편 중 ${day.done}편 완료` : formatKoreanDate(iso)}
                onClick={() => setDate(date === iso ? null : iso)}
                style={i === 0 ? { gridColumnStart: firstWeekday + 1 } : undefined}
                className={`flex h-12 flex-col items-center justify-center rounded-md border tabular-nums ${
                  date === iso ? "border-accent" : day ? "border-rule hover:border-accent" : "border-transparent text-muted"
                } ${complete ? "bg-accent text-on-accent" : ""}`}
              >
                {i + 1}
                {day && <span className="text-xs">{complete ? "완료" : `${day.done}/${day.total}`}</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section aria-label="지문 찾기" className="mt-10 lg:mt-0">
        <div className="grid grid-cols-3 gap-2 text-sm">
          <input
            type="search"
            aria-label="키워드"
            placeholder="제목이나 본문에서 찾기"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            className="field col-span-3 text-base"
          />
          <Filter label="언어" value={language} onChange={setLanguage} options={LANGUAGES.map((v) => [v, LANGUAGE_LABEL[v]])} />
          <Filter label="난이도" value={level} onChange={setLevel} options={LEVELS.map((v) => [v, LEVEL_LABEL[v]])} />
          <Filter label="분야" value={category} onChange={setCategory} options={CATEGORIES.map((v) => [v, v])} />
        </div>
        <p className="mt-6 border-b border-ink pb-3 text-sm" aria-live="polite">
          {date ? formatKoreanDate(date) : "전체 날짜"} · {visible.length}편
        </p>
        {visible.length ? (
          <ul>
            {visible.map((p) => (
              <PassageRow key={p.id} passage={p} result={results.get(p.id)!} bookmarked={p.id in bookmarks} showDate />
            ))}
          </ul>
        ) : (
          <p className="py-12 text-muted">조건에 맞는 지문이 없습니다. 필터를 줄이거나 다른 낱말로 찾아보세요.</p>
        )}
      </section>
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
