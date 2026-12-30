"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { LEVELS, type Passage, type Question } from "./schema";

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
      attempted_at: z.string(),
    }),
  ),
  bookmarks: z.record(z.string(), z.object({ memo: z.string(), created_at: z.string() })),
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
export type Settings = StoreState["settings"];

const initialState: StoreState = {
  attempts: [],
  bookmarks: {},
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

export function recordAnswers(questions: Question[], answers: Record<string, number>, readSec: number) {
  const state = getSnapshot();
  const attempted_at = new Date().toISOString();
  const added = questions.map((q) => ({
    question_id: q.id,
    passage_id: q.passage_id,
    selected_index: answers[q.id],
    is_correct: answers[q.id] === q.answer_index,
    read_duration_sec: readSec,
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
  update({ ...getSnapshot(), attempts: [], bookmarks: {} });
}

/** 문제별 가장 최근 답안 */
export function latestAttempts(attempts: Attempt[]): Map<string, Attempt> {
  return new Map(attempts.map((a) => [a.question_id, a]));
}

export type PassageResult = { done: boolean; correct: number; answered: number };

export function passageResult(passage: Passage, latest: Map<string, Attempt>): PassageResult {
  const found = passage.questions.map((q) => latest.get(q.id)).filter((a) => a !== undefined);
  return {
    done: found.length === passage.questions.length,
    correct: found.filter((a) => a.is_correct).length,
    answered: found.length,
  };
}
