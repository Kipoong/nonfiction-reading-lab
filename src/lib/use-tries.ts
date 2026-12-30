"use client";

import { useState } from "react";
import { MAX_TRIES, type Question } from "./schema";
import { recordAnswers } from "./store";

export type QuestionProgress = {
  selected: number | undefined;
  /** 지금까지 고른 오답 */
  wrong: number[];
  solved: boolean;
};

const untouched: QuestionProgress = { selected: undefined, wrong: [], solved: false };

export const isResolved = (p: QuestionProgress) => p.solved || p.wrong.length >= MAX_TRIES;

/** 문제마다 최대 3번까지 답을 고르는 진행 상태. 맞히거나 기회를 다 쓰면 그 문제는 끝난다. */
export function useTries(questions: Question[]) {
  const [state, setState] = useState<Record<string, QuestionProgress>>({});
  const progress = (q: Question) => state[q.id] ?? untouched;

  const open = questions.filter((q) => !isResolved(progress(q)));
  const unanswered = open.filter((q) => progress(q).selected === undefined).length;

  function select(q: Question, index: number) {
    setState((prev) => ({ ...prev, [q.id]: { ...(prev[q.id] ?? untouched), selected: index } }));
  }

  /** 남은 문제를 채점한다. 이 채점으로 모든 문제가 끝났으면 true */
  function submit(readSec: number): boolean {
    const answers = open.flatMap((q) => {
      const { selected, wrong } = progress(q);
      return selected === undefined ? [] : [{ question: q, selected, tryNo: wrong.length + 1 }];
    });
    recordAnswers(answers, readSec);

    const next = { ...state };
    for (const { question, selected } of answers) {
      const { wrong } = progress(question);
      next[question.id] =
        selected === question.answer_index
          ? { selected, wrong, solved: true }
          : { selected: undefined, wrong: [...wrong, selected], solved: false };
    }
    setState(next);
    return questions.every((q) => isResolved(next[q.id] ?? untouched));
  }

  return {
    progress,
    select,
    submit,
    unanswered,
    started: Object.values(state).some((p) => p.solved || p.wrong.length > 0),
    finished: open.length === 0,
    solvedCount: questions.filter((q) => progress(q).solved).length,
    reset: () => setState({}),
  };
}
