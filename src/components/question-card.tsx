"use client";

import { MAX_TRIES, QUESTION_TYPE_LABEL, type Question } from "@/lib/schema";
import { isResolved, type QuestionProgress } from "@/lib/use-tries";

const MARKS = ["①", "②", "③", "④", "⑤"];

type Props = {
  question: Question;
  progress: QuestionProgress;
  onSelect: (index: number) => void;
  onShowEvidence?: () => void;
};

export function QuestionCard({ question: q, progress, onSelect, onShowEvidence }: Props) {
  const { selected, wrong, solved } = progress;
  const resolved = isResolved(progress);

  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold leading-relaxed">
        <span className="mr-2 text-accent">{q.question_no}.</span>
        {q.prompt}
      </legend>
      <p className="mt-1 text-sm text-muted">
        {QUESTION_TYPE_LABEL[q.question_type]}
        <span role="status" className={`ml-2 font-semibold ${solved ? "text-good" : "text-bad"}`}>
          {solved && (wrong.length ? `${wrong.length + 1}번 만에 맞혔습니다` : "정답입니다")}
          {!solved && resolved && `기회를 모두 썼습니다. 정답은 ${MARKS[q.answer_index]}`}
          {!resolved && wrong.length > 0 && `틀렸습니다. 남은 기회 ${MAX_TRIES - wrong.length}번`}
        </span>
      </p>

      <div className="mt-3 space-y-1">
        {q.choices.map((choice, i) => {
          const isAnswer = resolved && i === q.answer_index;
          const isWrong = wrong.includes(i);
          const tone = isAnswer
            ? "border-good"
            : isWrong
              ? "border-transparent text-muted"
              : i === selected
                ? "border-accent"
                : "border-transparent hover:border-rule";
          return (
            <label
              key={choice}
              className={`flex gap-2 rounded-md border px-3 py-2 leading-relaxed has-focus-visible:outline-2 has-focus-visible:outline-accent ${tone} ${resolved || isWrong ? "" : "cursor-pointer"}`}
            >
              <input
                type="radio"
                name={q.id}
                checked={i === selected}
                disabled={resolved || isWrong}
                onChange={() => onSelect(i)}
                className="sr-only"
              />
              <span className={i === selected ? "font-semibold text-accent" : "text-muted"}>{MARKS[i]}</span>
              <span>
                <span className={isWrong ? "line-through" : ""}>{choice}</span>
                {isAnswer && <span className="ml-2 text-sm font-semibold text-good">정답</span>}
                {isWrong && <span className="ml-2 text-sm font-semibold text-bad">오답</span>}
              </span>
            </label>
          );
        })}
      </div>

      {resolved && (
        <div className="mt-3 border-t border-rule pt-3 text-[0.95rem] leading-relaxed">
          <p>{q.explanation}</p>
          <p className="mt-2 text-muted">
            근거: <span className="font-serif">{q.evidence_quote}</span>
          </p>
          {onShowEvidence && (
            <button
              type="button"
              onClick={onShowEvidence}
              className="mt-2 text-sm font-medium text-accent underline underline-offset-4"
            >
              지문에서 근거 보기
            </button>
          )}
        </div>
      )}
    </fieldset>
  );
}
