"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchQuestions } from "@/app/actions";
import { CATEGORIES, LANGUAGE_LABEL, LANGUAGES, LEVEL_LABEL, LEVELS, type PassageSummary, type Question } from "@/lib/schema";
import { firstTries, latestAttempts, useStore } from "@/lib/store";
import { useTries } from "@/lib/use-tries";
import { QuestionCard } from "./question-card";
import { Segmented } from "./segmented";

const TABS = [
  { value: "wrong", label: "틀린 문제" },
  { value: "bookmarks", label: "북마크" },
  { value: "stats", label: "통계" },
] as const;

export function ReviewView({ passages }: { passages: PassageSummary[] }) {
  const { account, attempts, bookmarks } = useStore();
  const [questions, setQuestions] = useState<Record<string, Question>>({});
  const [loadFailed, setLoadFailed] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("wrong");
  // 다시 풀어 맞힌 문제도 해설을 읽을 수 있도록 이 화면을 떠날 때까지 남겨 둔다.
  // 값은 몇 번째로 처음부터 다시 푸는지이며, 바뀌면 그 문제의 진행 상태가 초기화된다.
  const [rounds, setRounds] = useState<Record<string, number>>({});

  const latest = latestAttempts(attempts);
  const wrong = passages.flatMap((passage) =>
    passage.questions
      .filter((q) => latest.get(q.id)?.is_correct === false || q.id in rounds)
      .map(({ id }) => ({ passage, id })),
  );

  const missing = wrong
    .filter(({ id }) => !(id in questions))
    .map(({ id }) => id)
    .join(",");
  useEffect(() => {
    if (!missing) return;
    let stale = false;
    fetchQuestions(missing.split(",")).then(
      (found) => {
        if (!stale) setQuestions((prev) => ({ ...prev, ...Object.fromEntries(found.map((q) => [q.id, q])) }));
      },
      () => {
        if (!stale) setLoadFailed(true);
      },
    );
    return () => {
      stale = true;
    };
  }, [missing]);
  const ready = wrong.flatMap(({ passage, id }) => (questions[id] ? [{ passage, question: questions[id] }] : []));
  const saved = passages
    .filter((p) => p.id in bookmarks)
    .sort((a, b) => bookmarks[b.id].created_at.localeCompare(bookmarks[a.id].created_at));

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-serif text-3xl font-semibold">오답노트</h1>
      <div className="mt-6 border-b border-ink pb-3">
        <Segmented label="보기" options={TABS} value={tab} onChange={setTab} />
      </div>

      {tab === "wrong" &&
        (account.mode === "loading" || (wrong.length > 0 && ready.length === 0) ? (
          <Empty>{loadFailed ? "문제를 불러오지 못했습니다. 새로고침해 주세요." : "틀린 문제를 불러오는 중입니다."}</Empty>
        ) : wrong.length ? (
          <ul>
            {ready.map(({ passage, question }) => (
              <li key={question.id} className="border-b border-rule py-8">
                <Link href={`/passages/${passage.id}`} className="mb-3 inline-block text-sm text-accent underline underline-offset-4">
                  {LANGUAGE_LABEL[passage.language]} {LEVEL_LABEL[passage.level]} · {passage.title}
                </Link>
                <RetryQuestion
                  key={rounds[question.id] ?? 0}
                  question={question}
                  onSubmit={() => setRounds((prev) => ({ ...prev, [question.id]: prev[question.id] ?? 0 }))}
                  onRestart={() => setRounds((prev) => ({ ...prev, [question.id]: (prev[question.id] ?? 0) + 1 }))}
                />
              </li>
            ))}
          </ul>
        ) : (
          <Empty>
            {attempts.length ? "지금은 틀린 문제가 없습니다." : "아직 푼 문제가 없습니다. 지문을 풀면 틀린 문제가 여기에 모입니다."}
          </Empty>
        ))}

      {tab === "bookmarks" &&
        (saved.length ? (
          <ul>
            {saved.map((p) => (
              <li key={p.id} className="border-b border-rule py-5">
                <Link href={`/passages/${p.id}`} className="font-serif text-lg font-semibold hover:text-accent">
                  {p.title}
                </Link>
                <p className="mt-1 text-sm text-muted">
                  {LANGUAGE_LABEL[p.language]} {LEVEL_LABEL[p.level]} · {p.topic_category} · {p.study_date}
                </p>
                {bookmarks[p.id].memo && <p className="mt-2">{bookmarks[p.id].memo}</p>}
              </li>
            ))}
          </ul>
        ) : (
          <Empty>북마크한 지문이 없습니다. 지문 아래의 북마크 버튼으로 저장할 수 있습니다.</Empty>
        ))}

      {tab === "stats" && <Stats passages={passages} tries={firstTries(attempts)} />}
    </div>
  );
}

function RetryQuestion({ question, onSubmit, onRestart }: { question: Question; onSubmit: () => void; onRestart: () => void }) {
  const tries = useTries([question]);
  return (
    <>
      <QuestionCard question={question} progress={tries.progress(question)} onSelect={(i) => tries.select(question, i)} />
      {!tries.finished && (
        <button
          type="button"
          className="btn btn-primary mt-4"
          disabled={tries.unanswered > 0}
          onClick={() => {
            onSubmit();
            tries.submit(0);
          }}
        >
          채점하기
        </button>
      )}
      {tries.finished && tries.solvedCount === 0 && (
        <button type="button" className="btn mt-4" onClick={onRestart}>
          한 번 더 풀기
        </button>
      )}
    </>
  );
}

function Stats({ passages, tries }: { passages: PassageSummary[]; tries: ReturnType<typeof firstTries> }) {
  if (tries.size === 0) return <Empty>아직 푼 문제가 없습니다. 지문을 풀면 정답률이 나타납니다.</Empty>;

  const rate = (match: (p: PassageSummary) => boolean) => {
    const found = passages
      .filter(match)
      .flatMap((p) => p.questions)
      .map((q) => tries.get(q.id))
      .filter((a) => a !== undefined);
    return { total: found.length, correct: found.filter((a) => a.is_correct).length };
  };
  const groups = [
    { title: "언어별", rows: LANGUAGES.map((v) => ({ label: LANGUAGE_LABEL[v], ...rate((p) => p.language === v) })) },
    { title: "난이도별", rows: LEVELS.map((v) => ({ label: LEVEL_LABEL[v], ...rate((p) => p.level === v) })) },
    { title: "분야별", rows: CATEGORIES.map((v) => ({ label: v, ...rate((p) => p.topic_category === v) })) },
  ];

  return (
    <div className="space-y-10 py-8">
      <p className="text-sm text-muted">문제마다 가장 최근 풀이에서 처음 고른 답을 기준으로 계산합니다.</p>
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="font-semibold">{g.title} 정답률</h2>
          <dl className="mt-3 space-y-2 text-sm">
            {g.rows
              .filter((r) => r.total > 0)
              .map((r) => {
                const percent = Math.round((r.correct / r.total) * 100);
                return (
                  <div key={r.label} className="grid grid-cols-[3.5rem_1fr_7rem] items-center gap-3">
                    <dt>{r.label}</dt>
                    <dd aria-hidden className="h-2 rounded-sm bg-rule">
                      <span className="block h-full rounded-sm bg-accent" style={{ width: `${percent}%` }} />
                    </dd>
                    <dd className="text-right tabular-nums">
                      {percent}% <span className="text-muted">({r.correct}/{r.total})</span>
                    </dd>
                  </div>
                );
              })}
          </dl>
        </section>
      ))}
    </div>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-12 text-muted">{children}</p>;
}
