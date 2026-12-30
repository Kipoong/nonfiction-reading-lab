"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { toKstDate } from "./date";
import { LEVELS, MAX_TRIES, type Passage, type Question } from "./schema";

// Phase 1: 학습 기록을 이 브라우저의 localStorage에 둔다. Phase 3에서 Supabase로 옮긴다.

const KEY = "reading-lab:v1";

const stateSchema = z.object({
  attempts: z.array(
    z.object({
      question_id: z.string(),
      passage_id: z.string(),
      selected_index: z.number(),
      is_correct: z.boolean(),
      read_duration_sec: z.number(),
      try_no: z.number().default(1),
      attempted_at: z.string(),
    }),
  ),
  bookmarks: z.record(z.string(), z.object({ memo: z.string(), created_at: z.string() })),
  reviewPlans: z
    .array(z.object({ passage_id: z.string(), review_date: z.string(), completed_at: z.string().nullable() }))
    .default([]),
  settings: z.object({
    englishLevel: z.enum(["all", ...LEVELS]),
    dailyGoalMin: z.number(),
    theme: z.enum(["system", "light", "dark"]),
    fontSize: z.enum(["sm", "md", "lg"]),
    fontFamily: z.enum(["serif", "sans"]),
  }),
});

export type StoreState = z.infer<typeof stateSchema>;
export type Attempt = StoreState["attempts"][number];
export type ReviewPlan = StoreState["reviewPlans"][number];
export type Settings = StoreState["settings"];

const initialState: StoreState = {
  attempts: [],
  bookmarks: {},
  reviewPlans: [],
  settings: { englishLevel: "all", dailyGoalMin: 40, theme: "system", fontSize: "md", fontFamily: "serif" },
};

let current: StoreState | null = null;
const listeners = new Set<() => void>();

function load(): StoreState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? stateSchema.parse(JSON.parse(raw)) : initialState;
  } catch {
    return initialState;
  }
}

function getSnapshot(): StoreState {
  return (current ??= load());
}

function update(next: StoreState) {
  current = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // 저장 공간이 막힌 환경에서는 이번 방문 동안만 유지된다.
  }
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY && e.key !== null) return;
  current = null;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function useStore(): StoreState {
  return useSyncExternalStore(subscribe, getSnapshot, () => initialState);
}

export type Answer = { question: Question; selected: number; tryNo: number };

/** 한 번 채점할 때마다 부른다. readSec은 직전 채점 이후에 읽은 시간. */
export function recordAnswers(answers: Answer[], readSec: number) {
  const state = getSnapshot();
  const attempted_at = new Date().toISOString();
  const added = answers.map(({ question, selected, tryNo }) => ({
    question_id: question.id,
    passage_id: question.passage_id,
    selected_index: selected,
    is_correct: selected === question.answer_index,
    read_duration_sec: readSec,
    try_no: tryNo,
    attempted_at,
  }));
  update({ ...state, attempts: [...state.attempts, ...added] });
}

export function toggleBookmark(passageId: string) {
  const state = getSnapshot();
  const bookmarks = { ...state.bookmarks };
  if (bookmarks[passageId]) delete bookmarks[passageId];
  else bookmarks[passageId] = { memo: "", created_at: new Date().toISOString() };
  update({ ...state, bookmarks });
}

export function saveMemo(passageId: string, memo: string) {
  const state = getSnapshot();
  const created_at = state.bookmarks[passageId]?.created_at ?? new Date().toISOString();
  update({ ...state, bookmarks: { ...state.bookmarks, [passageId]: { memo, created_at } } });
}

export function updateSettings(patch: Partial<Settings>) {
  const state = getSnapshot();
  update({ ...state, settings: { ...state.settings, ...patch } });
}

export function clearRecords() {
  update({ ...getSnapshot(), attempts: [], bookmarks: {}, reviewPlans: [] });
}

export function addReviewPlan(passageId: string, date: string) {
  const state = getSnapshot();
  if (state.reviewPlans.some((p) => p.passage_id === passageId && p.review_date === date)) return;
  update({
    ...state,
    reviewPlans: [...state.reviewPlans, { passage_id: passageId, review_date: date, completed_at: null }],
  });
}

export function removeReviewPlan(passageId: string, date: string) {
  const state = getSnapshot();
  update({
    ...state,
    reviewPlans: state.reviewPlans.filter((p) => p.passage_id !== passageId || p.review_date !== date),
  });
}

/** 지문을 끝까지 풀면 오늘까지로 잡아 둔 복습을 마친 것으로 표시한다. */
export function completeReviewPlans(passageId: string) {
  const state = getSnapshot();
  const now = new Date();
  const today = toKstDate(now);
  update({
    ...state,
    reviewPlans: state.reviewPlans.map((p) =>
      p.passage_id === passageId && p.review_date <= today && !p.completed_at
        ? { ...p, completed_at: now.toISOString() }
        : p,
    ),
  });
}

/** 문제별 가장 최근 풀이의 첫 시도. 정답률은 이 값으로 계산한다. */
export function firstTries(attempts: Attempt[]): Map<string, Attempt> {
  return new Map(attempts.filter((a) => a.try_no === 1).map((a) => [a.question_id, a]));
}

/** 문제별 가장 최근 답안 */
export function latestAttempts(attempts: Attempt[]): Map<string, Attempt> {
  return new Map(attempts.map((a) => [a.question_id, a]));
}

export type PassageResult = { status: "new" | "started" | "done"; correct: number };

export function passageResult(passage: Passage, latest: Map<string, Attempt>): PassageResult {
  const found = passage.questions.map((q) => latest.get(q.id)).filter((a) => a !== undefined);
  const resolved = found.filter((a) => a.is_correct || a.try_no >= MAX_TRIES).length;
  return {
    status: resolved === passage.questions.length ? "done" : found.length ? "started" : "new",
    correct: found.filter((a) => a.is_correct).length,
  };
}
