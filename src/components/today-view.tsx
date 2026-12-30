"use client";

import { useState } from "react";
import Link from "next/link";
import { addDays, CYCLE_DAYS, setDateFor } from "@/lib/cycle";
import { formatKoreanDate, toKstDate } from "@/lib/date";
import { LANGUAGE_LABEL, LEVEL_LABEL, LEVELS, type Language, type PassageSummary } from "@/lib/schema";
import { firstTries, latestAttempts, passageResult, useStore, type Settings } from "@/lib/store";
import { PassageRow } from "./passage-row";
import { Segmented } from "./segmented";

const LANGUAGE_OPTIONS = [
  { value: "ko", label: "국어 비문학" },
  { value: "en", label: "영어 독해" },
] as const;

const LEVEL_OPTIONS = [
  { value: "all" as const, label: "전체" },
  ...LEVELS.map((value) => ({ value, label: LEVEL_LABEL[value] })),
];

type Props = { today: string; archive: PassageSummary[] };

export function TodayView({ today, archive }: Props) {
  const { account, attempts, bookmarks, reviewPlans, settings } = useStore();
  const [language, setLanguage] = useState<Language>("ko");
  const [picked, setPicked] = useState<Settings["englishLevel"] | null>(null);
  const level = picked ?? settings.englishLevel;

  // 새 세트는 3일마다 나오므로 가장 최근에 나온 날짜의 지문을 보여 준다.
  const date = archive.map((p) => p.study_date).sort().at(-1);
  const passages = archive.filter((p) => p.study_date === date);
  const loading = account.mode === "loading";

  const latest = latestAttempts(attempts);
  const results = new Map(passages.map((p) => [p.id, passageResult(p, latest)]));
  const done = [...results.values()].filter((r) => r.status === "done").length;
  const first = firstTries(attempts);
  const tried = passages.flatMap((p) => p.questions).flatMap((q) => first.get(q.id) ?? []);
  const correct = tried.filter((a) => a.is_correct).length;

  // 한 번 채점하면 문제 수만큼 기록이 생기므로 지문·시각이 같은 기록은 한 번만 센다.
  const sessions = new Map(
    attempts.filter((a) => toKstDate(new Date(a.attempted_at)) === today).map((a) => [`${a.passage_id} ${a.attempted_at}`, a.read_duration_sec]),
  );
  const readMin = Math.floor([...sessions.values()].reduce((sum, s) => sum + s, 0) / 60);

  const due = reviewPlans
    .filter((p) => !p.completed_at && p.review_date <= today)
    .flatMap((plan) => archive.filter((p) => p.id === plan.passage_id).map((passage) => ({ plan, passage })));

  const visible = passages.filter(
    (p) => p.language === language && (language === "ko" || level === "all" || p.level === level),
  );

  if (!date) {
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{formatKoreanDate(today)}</h1>
        <p className="mt-6 text-muted">
          아직 만들어진 지문이 없습니다. 새 지문은 새벽 5시에 자동으로 만들어집니다. 바로 만들려면{" "}
          <Link href="/settings" className="text-accent underline underline-offset-4">
            설정
          </Link>
          에서 지문 수동 생성을 실행하세요.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl font-semibold sm:text-4xl">{formatKoreanDate(today)}</h1>
      <p className="mt-3 text-sm text-muted">
        {date === setDateFor(today)
          ? `${formatKoreanDate(date)}에 나온 지문입니다. 다음 새 지문은 ${formatKoreanDate(addDays(date, CYCLE_DAYS))}에 나옵니다.`
          : `새 지문이 아직 준비되지 않아 ${formatKoreanDate(date)} 지문을 보여 드립니다.`}
      </p>

      <section aria-label="진행 상황" className="mt-6">
        <div className="flex gap-4" aria-hidden>
          {LANGUAGE_OPTIONS.map(({ value }) => (
            <div key={value} className="flex flex-1 gap-1">
              {passages
                .filter((p) => p.language === value)
                .map((p) => (
                  <span key={p.id} className={`h-2 flex-1 rounded-sm ${results.get(p.id)?.status === "done" ? "bg-accent" : "bg-rule"}`} />
                ))}
            </div>
          ))}
        </div>
        <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-sm">
          <Stat label="진행률" value={loading ? "…" : `${done} / ${passages.length}`} />
          <Stat label="첫 시도 정답률" value={loading ? "…" : tried.length ? `${Math.round((correct / tried.length) * 100)}%` : "기록 없음"} />
          <Stat label="오늘 읽은 시간" value={`${loading ? "…" : `${readMin}분`} / 목표 ${settings.dailyGoalMin}분`} />
        </dl>
      </section>

      {due.length > 0 && (
        <section className="mt-10">
          <h2 className="border-b border-ink pb-3 font-semibold">오늘 다시 연습할 지문</h2>
          <ul>
            {due.map(({ plan, passage }) => (
              <PassageRow
                key={`${passage.id} ${plan.review_date}`}
                passage={passage}
                result={passageResult(passage, latest)}
                bookmarked={passage.id in bookmarks}
                showDate
              />
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3">
        <Segmented label="과목" options={LANGUAGE_OPTIONS} value={language} onChange={setLanguage} />
        {language === "ko" ? (
          <span className="text-sm text-muted">고3 수능형</span>
        ) : (
          <Segmented label="영어 난이도" options={LEVEL_OPTIONS} value={level} onChange={setPicked} />
        )}
      </div>

      {visible.length ? (
        <ul>
          {visible.map((p) => (
            <PassageRow key={p.id} passage={p} result={results.get(p.id)!} bookmarked={p.id in bookmarks} />
          ))}
        </ul>
      ) : (
        <p className="py-12 text-muted">
          이번 세트에는 {LANGUAGE_LABEL[language]} {level !== "all" && LEVEL_LABEL[level]} 지문이 없습니다. 다른 난이도를 골라 보세요.
        </p>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold tabular-nums">{value}</dd>
    </div>
  );
}
