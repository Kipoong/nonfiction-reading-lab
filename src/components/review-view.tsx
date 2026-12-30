"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES, LANGUAGE_LABEL, LANGUAGES, LEVEL_LABEL, LEVELS, type Passage, type Question } from "@/lib/schema";
import { latestAttempts, recordAnswers, useStore } from "@/lib/store";
import { QuestionCard } from "./question-card";
import { Segmented } from "./segmented";

const TABS = [
  { value: "wrong", label: "틀린 문제" },
  { value: "bookmarks", label: "북마크" },
  { value: "stats", label: "통계" },
] as const;

export function ReviewView({ passages }: { passages: Passage[] }) {
  const { attempts, bookmarks } = useStore();
  const [tab, setTab] = useState<(typeof TABS)[number]["value"]>("wrong");
  // 다시 풀어 맞힌 문제도 해설을 읽을 수 있도록 이 화면을 떠날 때까지 남겨 둔다.
  const [retried, setRetried] = useState<Record<string, number>>({});

  const latest = latestAttempts(attempts);
  const wrong = passages.flatMap((passage) =>
    passage.questions
      .filter((q) => latest.get(q.id)?.is_correct === false || q.id in retried)
      .map((question) => ({ passage, question })),
  );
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
        (wrong.length ? (
          <ul>
            {wrong.map(({ passage, question }) => (
              <li key={question.id} className="border-b border-rule py-8">
                <Link href={`/passages/${passage.id}`} className="mb-3 inline-block text-sm text-accent underline underline-offset-4">
                  {LANGUAGE_LABEL[passage.language]} {LEVEL_LABEL[passage.level]} · {passage.title}
                </Link>
                <RetryQuestion
                  question={question}
                  submitted={retried[question.id]}
                  onSubmit={(index) => {
                    recordAnswers([question], { [question.id]: index }, 0);
                    setRetried((prev) => ({ ...prev, [question.id]: index }));
                  }}
                  onReset={() =>
                    setRetried((prev) => {
                      const next = { ...prev };
                      delete next[question.id];
                      return next;
                    })
                  }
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

      {tab === "stats" && <Stats passages={passages} latest={latest} />}
    </div>
  );
}

type RetryProps = {
  question: Question;
  submitted: number | undefined;
  onSubmit: (index: number) => void;
  onReset: () => void;
};

function RetryQuestion({ question, submitted, onSubmit, onReset }: RetryProps) {
  const [selected, setSelected] = useState<number>();
  const graded = submitted !== undefined;
  return (
    <>
      <QuestionCard question={question} selected={graded ? submitted : selected} graded={graded} onSelect={setSelected} />
      {graded ? (
        submitted !== question.answer_index && (
          <button
            type="button"
            className="btn mt-4"
            onClick={() => {
              setSelected(undefined);
              onReset();
            }}
          >
            한 번 더 풀기
          </button>
        )
      ) : (
        <button
          type="button"
          className="btn btn-primary mt-4"
          disabled={selected === undefined}
          onClick={() => selected !== undefined && onSubmit(selected)}
        >
          채점하기
        </button>
      )}
    </>
  );
}

function Stats({ passages, latest }: { passages: Passage[]; latest: ReturnType<typeof latestAttempts> }) {
  if (latest.size === 0) return <Empty>아직 푼 문제가 없습니다. 지문을 풀면 정답률이 나타납니다.</Empty>;

  const rate = (match: (p: Passage) => boolean) => {
    const found = passages
      .filter(match)
      .flatMap((p) => p.questions)
      .map((q) => latest.get(q.id))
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
      <p className="text-sm text-muted">문제마다 가장 최근에 고른 답을 기준으로 계산합니다.</p>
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
