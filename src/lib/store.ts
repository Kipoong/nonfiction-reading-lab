"use client";

import { useSyncExternalStore } from "react";
import { z } from "zod";
import { toKstDate } from "./date";
import * as remote from "./remote-records";
import { LEVELS, MAX_TRIES, type PassageSummary, type Question } from "./schema";
import { browserClient } from "./supabase/browser";
import { supabaseConfig } from "./supabase/config";
import { createWriteQueue } from "./write-queue";

// 로그인하면 학습 기록을 Supabase에, 아니면 이 브라우저의 localStorage에 둔다. 화면 설정은 항상 localStorage에 둔다.

const KEY = "reading-lab:v1";

const localSchema = z.object({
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

type LocalState = z.infer<typeof localSchema>;
export type Settings = LocalState["settings"];
export type Records = Omit<LocalState, "settings">;
export type Attempt = Records["attempts"][number];
export type ReviewPlan = Records["reviewPlans"][number];

/** sample: DB 없이 샘플로 동작, guest: 로그인 전, user: 로그인함 */
export type Account = { mode: "sample" | "loading" | "guest" } | { mode: "user"; email: string };

export type StoreState = LocalState & { account: Account; saveFailed: boolean };

const noRecords: Records = { attempts: [], bookmarks: {}, reviewPlans: [] };
const initialLocal: LocalState = {
  ...noRecords,
  settings: { englishLevel: "all", dailyGoalMin: 40, theme: "system", fontSize: "md", fontFamily: "serif" },
};
const initialState: StoreState = {
  ...initialLocal,
  account: { mode: supabaseConfig ? "loading" : "sample" },
  saveFailed: false,
};

let current: StoreState | null = null;
const listeners = new Set<() => void>();

function readLocal(): LocalState {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? localSchema.parse(JSON.parse(raw)) : initialLocal;
  } catch {
    return initialLocal;
  }
}

function writeLocal(patch: Partial<LocalState>) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readLocal(), ...patch }));
  } catch {
    // 저장 공간이 막힌 환경에서는 이번 방문 동안만 유지된다.
  }
}

function getSnapshot(): StoreState {
  return (current ??= supabaseConfig
    ? { ...initialState, settings: readLocal().settings }
    : { ...initialState, ...readLocal() });
}

function update(patch: Partial<StoreState>) {
  current = { ...getSnapshot(), ...patch };
  listeners.forEach((l) => l());
}

function onStorage(e: StorageEvent) {
  if (e.key !== KEY && e.key !== null) return;
  const { settings, ...records } = readLocal();
  const { mode } = getSnapshot().account;
  update(mode === "sample" || mode === "guest" ? { settings, ...records } : { settings });
}

const queue = createWriteQueue((failed) => {
  if (failed !== getSnapshot().saveFailed) update({ saveFailed: failed });
});

/** 실패한 저장이나 불러오기를 다시 시도한다. */
export const retrySave = queue.retry;

/** 기록을 다 불러온 뒤에 실행할 변경. 먼저 바꾸면 불러온 값에 덮인다. */
const waiting: (() => void)[] = [];

function whenLoaded(change: () => void) {
  if (getSnapshot().account.mode === "loading") waiting.push(change);
  else change();
}

/** 화면에 먼저 반영하고, 로그인했으면 DB에, 아니면 이 브라우저에 저장한다. */
function saveRecords(patch: Partial<Records>, key: string, saveRemote: () => Promise<void>) {
  update(patch);
  if (getSnapshot().account.mode === "user") void queue.add(key, saveRemote);
  else writeLocal(patch);
}

let started = false;

function loadAccount() {
  if (started || !supabaseConfig) return;
  started = true;
  const { auth } = browserClient();
  let userId: string | undefined;

  void queue.add("load", async () => {
    const { data, error } = await auth.getSession();
    if (error) throw error;
    const user = data.session?.user;
    if (user) {
      const records = await remote.loadRecords();
      userId = user.id;
      update({ ...records, account: { mode: "user", email: user.email ?? "" } });
    } else {
      const { attempts, bookmarks, reviewPlans } = readLocal();
      update({ attempts, bookmarks, reviewPlans, account: { mode: "guest" } });
    }
    waiting.splice(0).forEach((change) => change());
  });

  // 다른 탭에서 로그아웃하거나 계정을 바꾸면 이전 사용자의 기록이 남지 않게 새로 연다.
  auth.onAuthStateChange((_event, session) => {
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (userId && session?.user.id !== userId) location.assign("/login");
  });
  window.addEventListener("beforeunload", (e) => {
    if (userId && queue.pending) e.preventDefault();
  });
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  loadAccount();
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
  whenLoaded(() =>
    saveRecords(
      { attempts: [...getSnapshot().attempts, ...added] },
      `attempts ${attempted_at}`,
      getSnapshot().account.mode === "user" ? remote.insertAttempts(added) : async () => {},
    ),
  );
}

export function toggleBookmark(passageId: string) {
  whenLoaded(() => {
    const { [passageId]: existing, ...others } = getSnapshot().bookmarks;
    const bookmarks = existing ? others : { ...others, [passageId]: { memo: "", created_at: new Date().toISOString() } };
    saveRecords({ bookmarks }, `bookmark ${passageId}`, () => remote.putBookmark(passageId, existing ? null : ""));
  });
}

export function saveMemo(passageId: string, memo: string) {
  whenLoaded(() => {
    const { bookmarks } = getSnapshot();
    const created_at = bookmarks[passageId]?.created_at ?? new Date().toISOString();
    saveRecords({ bookmarks: { ...bookmarks, [passageId]: { memo, created_at } } }, `bookmark ${passageId}`, () =>
      remote.putBookmark(passageId, memo),
    );
  });
}

export function updateSettings(patch: Partial<Settings>) {
  const settings = { ...getSnapshot().settings, ...patch };
  update({ settings });
  writeLocal({ settings });
}

export function clearRecords() {
  whenLoaded(() => saveRecords(noRecords, "clear", remote.deleteAllRecords));
}

export function addReviewPlan(passageId: string, date: string) {
  whenLoaded(() => {
    const { reviewPlans } = getSnapshot();
    if (reviewPlans.some((p) => p.passage_id === passageId && p.review_date === date)) return;
    saveRecords(
      { reviewPlans: [...reviewPlans, { passage_id: passageId, review_date: date, completed_at: null }] },
      `plan ${passageId} ${date}`,
      () => remote.insertReviewPlan(passageId, date),
    );
  });
}

export function removeReviewPlan(passageId: string, date: string) {
  whenLoaded(() =>
    saveRecords(
      { reviewPlans: getSnapshot().reviewPlans.filter((p) => p.passage_id !== passageId || p.review_date !== date) },
      `plan ${passageId} ${date}`,
      () => remote.deleteReviewPlan(passageId, date),
    ),
  );
}

/** 지문을 끝까지 풀면 오늘까지로 잡아 둔 복습을 마친 것으로 표시한다. */
export function completeReviewPlans(passageId: string) {
  const now = new Date();
  const today = toKstDate(now);
  const isDue = (p: ReviewPlan) => p.passage_id === passageId && p.review_date <= today && !p.completed_at;
  whenLoaded(() => {
    const { reviewPlans } = getSnapshot();
    if (!reviewPlans.some(isDue)) return;
    saveRecords(
      { reviewPlans: reviewPlans.map((p) => (isDue(p) ? { ...p, completed_at: now.toISOString() } : p)) },
      `complete ${passageId}`,
      () => remote.finishReviewPlans(passageId, today, now.toISOString()),
    );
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

export function passageResult(passage: PassageSummary, latest: Map<string, Attempt>): PassageResult {
  const found = passage.questions.map((q) => latest.get(q.id)).filter((a) => a !== undefined);
  const resolved = found.filter((a) => a.is_correct || a.try_no >= MAX_TRIES).length;
  return {
    status: resolved === passage.questions.length ? "done" : found.length ? "started" : "new",
    correct: found.filter((a) => a.is_correct).length,
  };
}
