"use client";

import { useEffect, useState } from "react";
import { formatClock, formatMinutes } from "@/lib/date";
import { splitByEvidence } from "@/lib/highlight";
import { LANGUAGE_LABEL, LEVEL_LABEL, splitParagraphs, type Passage } from "@/lib/schema";
import {
  completeReviewPlans,
  latestAttempts,
  passageResult,
  saveMemo,
  toggleBookmark,
  updateSettings,
  useStore,
} from "@/lib/store";
import { isResolved, useTries } from "@/lib/use-tries";
import { ExpressionList } from "./expression-list";
import { QuestionCard } from "./question-card";
import { ReviewScheduler } from "./review-scheduler";
import { Segmented } from "./segmented";
import { SpeakingPractice } from "./speaking-practice";

const FONT_SIZE = { sm: "text-base", md: "text-lg", lg: "text-xl" };

export function Reader({ passage, today }: { passage: Passage; today: string }) {
  const { questions } = passage;
  const { settings, bookmarks, attempts } = useStore();
  const [tab, setTab] = useState<"passage" | "questions">("passage");
  const tries = useTries(questions);
  const { finished } = tries;
  const [gradedRounds, setGradedRounds] = useState(0);
  const [recordedSec, setRecordedSec] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [focus, setFocus] = useState<{ no: number } | null>(null);

  const running = !paused && !finished;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      if (!document.hidden) setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (focus) document.getElementById(`evidence-${focus.no}`)?.scrollIntoView({ block: "center" });
  }, [focus]);

  // 채점 버튼은 문제 맨 아래에 있으므로 결과가 보이는 곳으로 옮겨 준다.
  useEffect(() => {
    if (gradedRounds) document.getElementById("result")?.scrollIntoView({ block: "center" });
  }, [gradedRounds]);

  const previous = passageResult(passage, latestAttempts(attempts));
  const bookmark = bookmarks[passage.id];

  // 아직 기회가 남은 문제의 근거는 힌트가 되므로 끝난 문제만 표시한다.
  const evidence = questions
    .filter((q) => isResolved(tries.progress(q)))
    .map((q) => ({ no: q.question_no, quote: q.evidence_quote }));
  const translation = passage.translation_ko ? splitParagraphs(passage.translation_ko) : [];

  function grade() {
    const allResolved = tries.submit(seconds - recordedSec);
    setRecordedSec(seconds);
    setGradedRounds(gradedRounds + 1);
    if (allResolved) completeReviewPlans(passage.id);
  }

  function restart() {
    tries.reset();
    setGradedRounds(0);
    setRecordedSec(0);
    setSeconds(0);
    setPaused(false);
    setFocus(null);
    setTab("passage");
  }

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-4 border-b border-rule bg-paper px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden">
        <Segmented
          label="화면 전환"
          options={[
            { value: "passage", label: "지문" },
            { value: "questions", label: `문제 ${questions.length}개` },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        <article className={`${tab === "passage" ? "" : "hidden"} mt-6 lg:mt-0 lg:block`}>
          <p className="text-sm text-muted">
            {LANGUAGE_LABEL[passage.language]} {LEVEL_LABEL[passage.level]} · {passage.topic_category} ·{" "}
            {passage.word_or_char_count.toLocaleString("ko-KR")}
            {passage.language === "ko" ? "자" : "단어"} · {formatMinutes(passage.est_read_sec)}
          </p>
          <h1 lang={passage.language} className="mt-2 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
            {passage.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-rule py-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold tabular-nums" aria-label={`읽은 시간 ${seconds}초`}>
                {formatClock(seconds)}
              </span>
              {!finished && (
                <button type="button" onClick={() => setPaused(!paused)} className="py-1 text-accent underline underline-offset-4">
                  {paused ? "계속" : "일시정지"}
                </button>
              )}
            </div>
            <Segmented
              label="글자 크기"
              options={[
                { value: "sm", label: "작게" },
                { value: "md", label: "보통" },
                { value: "lg", label: "크게" },
              ]}
              value={settings.fontSize}
              onChange={(fontSize) => updateSettings({ fontSize })}
            />
            <Segmented
              label="글꼴"
              options={[
                { value: "serif", label: "명조" },
                { value: "sans", label: "고딕" },
              ]}
              value={settings.fontFamily}
              onChange={(fontFamily) => updateSettings({ fontFamily })}
            />
          </div>

          {passage.language === "en" && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn" aria-expanded={showTranslation} onClick={() => setShowTranslation(!showTranslation)}>
                {showTranslation ? "해석 숨기기" : "해석 보기"}
              </button>
            </div>
          )}

          <div
            className={`reading mt-6 space-y-5 ${FONT_SIZE[settings.fontSize]} ${settings.fontFamily === "serif" ? "font-serif" : "font-sans"}`}
          >
            {splitParagraphs(passage.body).map((paragraph, i) => (
              <div key={i}>
                <p lang={passage.language}>
                  {splitByEvidence(paragraph, evidence).map((segment, j) =>
                    segment.nos.length ? (
                      <mark
                        key={j}
                        id={`evidence-${segment.nos[0]}`}
                        className={`rounded-sm text-ink ${focus && segment.nos.includes(focus.no) ? "bg-marker-strong" : "bg-marker"}`}
                      >
                        {segment.text}
                        <sup className="ml-0.5 font-sans text-xs font-semibold">{segment.nos.join("·")}번</sup>
                      </mark>
                    ) : (
                      <span key={j}>{segment.text}</span>
                    ),
                  )}
                </p>
                {showTranslation && <p className="mt-2 font-sans text-[0.9em] text-muted">{translation[i]}</p>}
              </div>
            ))}
          </div>

          <button type="button" className="btn btn-primary mt-8 w-full lg:hidden" onClick={() => setTab("questions")}>
            문제 풀기
          </button>
        </article>

        <section
          aria-label="문제"
          className={`${tab === "questions" ? "" : "hidden"} mt-6 lg:sticky lg:top-6 lg:mt-0 lg:block lg:max-h-[calc(100dvh-3rem)] lg:self-start lg:overflow-y-auto lg:pr-2`}
        >
          {previous.status === "done" && !tries.started && (
            <p className="mb-5 text-sm text-muted">
              지난 결과: {questions.length}문제 중 {previous.correct}문제 정답
            </p>
          )}
          <div aria-live="polite">
            {tries.started && (
              <p id="result" className="mb-6 font-serif text-xl font-semibold">
                {questions.length}문제 중 {tries.solvedCount}문제를 맞혔습니다
                <span className="mt-1 block font-sans text-sm font-normal text-muted">
                  {finished ? "해설과 아래의 지문 속 표현을 확인해 보세요." : "틀린 문제를 다시 골라 보세요."}
                </span>
              </p>
            )}
          </div>

          <div className="space-y-10">
            {questions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                progress={tries.progress(q)}
                onSelect={(i) => tries.select(q, i)}
                onShowEvidence={() => {
                  setTab("passage");
                  setFocus({ no: q.question_no });
                }}
              />
            ))}
          </div>

          <div className="mt-8">
            {finished ? (
              <button type="button" className="btn w-full" onClick={restart}>
                처음부터 다시 풀기
              </button>
            ) : (
              <button type="button" className="btn btn-primary w-full" disabled={tries.unanswered > 0} onClick={grade}>
                {tries.unanswered > 0 ? `${tries.unanswered}문제 더 고르면 채점할 수 있어요` : "채점하기"}
              </button>
            )}
          </div>
        </section>
      </div>

      <div className="mt-14 space-y-14">
        {finished && <ExpressionList passage={passage} />}
        {passage.language === "en" && <SpeakingPractice body={passage.body} />}
        <section aria-label="복습과 메모" className="grid gap-x-14 gap-y-8 border-t border-ink pt-6 md:grid-cols-2">
          <ReviewScheduler passageId={passage.id} today={today} />
          <div>
            <h3 className="font-semibold">북마크와 메모</h3>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button type="button" className="btn" aria-pressed={!!bookmark} onClick={() => toggleBookmark(passage.id)}>
                {bookmark ? "북마크 해제" : "북마크"}
              </button>
              {bookmark && (
                <input
                  aria-label="한 줄 메모"
                  placeholder="한 줄 메모 (자동 저장)"
                  maxLength={200}
                  value={bookmark.memo}
                  onChange={(e) => saveMemo(passage.id, e.target.value)}
                  className="field min-w-0 flex-1 text-sm"
                />
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
