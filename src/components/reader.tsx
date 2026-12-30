"use client";

import { useEffect, useState } from "react";
import { formatClock, formatMinutes } from "@/lib/date";
import { splitByEvidence } from "@/lib/highlight";
import { LANGUAGE_LABEL, LEVEL_LABEL, splitParagraphs, type Passage } from "@/lib/schema";
import { latestAttempts, passageResult, recordAnswers, saveMemo, toggleBookmark, updateSettings, useStore } from "@/lib/store";
import { QuestionCard } from "./question-card";
import { Segmented } from "./segmented";

const FONT_SIZE = { sm: "text-base", md: "text-lg", lg: "text-xl" };

export function Reader({ passage }: { passage: Passage }) {
  const { settings, bookmarks, attempts } = useStore();
  const [tab, setTab] = useState<"passage" | "questions">("passage");
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [graded, setGraded] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [showVocab, setShowVocab] = useState(false);
  const [focus, setFocus] = useState<{ no: number } | null>(null);

  const running = !paused && !graded;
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
    if (graded) document.getElementById("result")?.scrollIntoView({ block: "center" });
  }, [graded]);

  const { questions } = passage;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answer_index).length;
  const previous = passageResult(passage, latestAttempts(attempts));
  const bookmark = bookmarks[passage.id];

  const evidence = graded ? questions.map((q) => ({ no: q.question_no, quote: q.evidence_quote })) : [];
  const translation = passage.translation_ko ? splitParagraphs(passage.translation_ko) : [];

  function grade() {
    recordAnswers(questions, answers, seconds);
    setGraded(true);
  }

  function restart() {
    setAnswers({});
    setGraded(false);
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
            { value: "questions", label: `문제 ${answeredCount}/${questions.length}` },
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
              {!graded && (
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
              <button type="button" className="btn" aria-expanded={showVocab} onClick={() => setShowVocab(!showVocab)}>
                {showVocab ? "핵심 표현 숨기기" : `핵심 표현 ${passage.key_vocab.length}개 보기`}
              </button>
            </div>
          )}
          {showVocab && (
            <dl className="mt-4 grid max-w-[68ch] gap-x-6 sm:grid-cols-2">
              {passage.key_vocab.map((v) => (
                <div key={v.term} className="border-b border-rule py-2">
                  <dt lang="en" className="font-semibold">
                    {v.term}
                  </dt>
                  <dd className="text-sm text-muted">{v.meaning}</dd>
                </div>
              ))}
            </dl>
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

          <section aria-label="북마크와 메모" className="mt-10 max-w-[68ch] border-t border-rule pt-5">
            <div className="flex flex-wrap items-center gap-2">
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
          </section>

          <button type="button" className="btn btn-primary mt-8 w-full lg:hidden" onClick={() => setTab("questions")}>
            문제 풀기
          </button>
        </article>

        <section
          aria-label="문제"
          className={`${tab === "questions" ? "" : "hidden"} mt-6 lg:sticky lg:top-6 lg:mt-0 lg:block lg:max-h-[calc(100dvh-3rem)] lg:self-start lg:overflow-y-auto lg:pr-2`}
        >
          {previous.done && !graded && (
            <p className="mb-5 text-sm text-muted">
              지난 결과: {questions.length}문제 중 {previous.correct}문제 정답
            </p>
          )}
          <div aria-live="polite">
            {graded && (
              <p id="result" className="mb-6 font-serif text-xl font-semibold">
                {questions.length}문제 중 {correctCount}문제를 맞혔습니다
                <span className="ml-2 font-sans text-sm font-normal text-muted">{formatClock(seconds)}</span>
              </p>
            )}
          </div>

          <div className="space-y-10">
            {questions.map((q) => (
              <QuestionCard
                key={q.id}
                question={q}
                selected={answers[q.id]}
                graded={graded}
                onSelect={(i) => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                onShowEvidence={() => {
                  setTab("passage");
                  setFocus({ no: q.question_no });
                }}
              />
            ))}
          </div>

          <div className="mt-8">
            {graded ? (
              <button type="button" className="btn w-full" onClick={restart}>
                처음부터 다시 풀기
              </button>
            ) : (
              <button type="button" className="btn btn-primary w-full" disabled={answeredCount < questions.length} onClick={grade}>
                {answeredCount < questions.length ? `${questions.length - answeredCount}문제 더 풀면 채점할 수 있어요` : "채점하기"}
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
