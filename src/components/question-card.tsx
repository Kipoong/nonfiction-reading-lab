"use client";

import { QUESTION_TYPE_LABEL, type Question } from "@/lib/schema";

const MARKS = ["①", "②", "③", "④", "⑤"];

type Props = {
  question: Question;
  selected: number | undefined;
  graded: boolean;
  onSelect: (index: number) => void;
  onShowEvidence?: () => void;
};

export function QuestionCard({ question: q, selected, graded, onSelect, onShowEvidence }: Props) {
  const correct = selected === q.answer_index;
  return (
    <fieldset disabled={graded} className="min-w-0">
      <legend className="font-semibold leading-relaxed">
        <span className="mr-2 text-accent">{q.question_no}.</span>
        {q.prompt}
      </legend>
      <p className="mt-1 text-sm text-muted">
        {QUESTION_TYPE_LABEL[q.question_type]}
        {graded && (
          <span className={`ml-2 font-semibold ${correct ? "text-good" : "text-bad"}`}>
            {correct ? "정답입니다" : `오답입니다. 정답은 ${MARKS[q.answer_index]}`}
          </span>
        )}
      </p>

      <div className="mt-3 space-y-1">
        {q.choices.map((choice, i) => {
          const isAnswer = graded && i === q.answer_index;
          const isWrong = graded && i === selected && !correct;
          const tone = isAnswer
            ? "border-good"
            : isWrong
              ? "border-bad"
              : i === selected
                ? "border-accent"
                : "border-transparent hover:border-rule";
          return (
            <label
              key={choice}
              className={`flex gap-2 rounded-md border px-3 py-2 leading-relaxed has-focus-visible:outline-2 has-focus-visible:outline-accent ${tone} ${graded ? "" : "cursor-pointer"}`}
            >
              <input
                type="radio"
                name={q.id}
                checked={i === selected}
                onChange={() => onSelect(i)}
                className="sr-only"
              />
              <span className={i === selected ? "font-semibold text-accent" : "text-muted"}>{MARKS[i]}</span>
              <span>
                {choice}
                {isAnswer && <span className="ml-2 text-sm font-semibold text-good">정답</span>}
                {isWrong && <span className="ml-2 text-sm font-semibold text-bad">내 답</span>}
              </span>
            </label>
          );
        })}
      </div>

      {graded && (
        <div className="mt-3 border-t border-rule pt-3 text-[0.95rem] leading-relaxed">
          <p>{q.explanation}</p>
          <p className="mt-2 text-muted">
            근거: <span className="font-serif">{q.evidence_quote}</span>
          </p>
        </div>
      )}
      {/* fieldset의 disabled가 버튼까지 막지 않도록 링크로 둔다 */}
      {graded && onShowEvidence && (
        <a
          href={`#evidence-${q.question_no}`}
          onClick={(e) => {
            e.preventDefault();
            onShowEvidence();
          }}
          className="mt-2 inline-block text-sm font-medium text-accent underline underline-offset-4"
        >
          지문에서 근거 보기
        </a>
      )}
    </fieldset>
  );
}
