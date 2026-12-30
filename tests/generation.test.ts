import assert from "node:assert/strict";
import { test } from "node:test";
import { addDays, setDateFor } from "../src/lib/cycle.ts";
import { generatePassage, UnusableOutputError, type CallModel } from "../src/lib/generation/generate.ts";
import { planSet, slotKey, type Slot } from "../src/lib/generation/plan.ts";
import type { ModelOutput } from "../src/lib/generation/prompt.ts";
import { runDaily, type GenerationLog, type GenerationStore } from "../src/lib/generation/run-daily.ts";
import { CATEGORIES, LEVELS, splitParagraphs, type PassageDraft } from "../src/lib/schema.ts";
import { seedPassages } from "../src/lib/seed/index.ts";

const DATE = "2027-01-05";
const signal = new AbortController().signal;

/** 검증을 통과한 시드를 모델 응답 모양으로 되돌린다. */
function validOutput(slot: Slot): ModelOutput {
  const seed = seedPassages.find((p) => p.language === slot.language && p.level === slot.level)!;
  const { title, questions, key_vocab } = seed;
  const paragraphs = splitParagraphs(seed.body);
  if (seed.language === "ko") return { title, questions, key_vocab, paragraphs };
  const ko = splitParagraphs(seed.translation_ko!);
  return { title, questions, key_vocab, paragraphs: paragraphs.map((en, i) => ({ en, ko: ko[i] })) };
}

function fakeStore(existing: Slot[] = []) {
  const saved: PassageDraft[] = [];
  const logs: GenerationLog[] = [];
  const store: GenerationStore = {
    existingSlots: async () => existing,
    recentTitles: async () => [],
    savePassage: async (draft) => saved.push(draft) > 0,
    saveLogs: async (rows) => void logs.push(...rows),
  };
  return { store, saved, logs };
}

test("세트 편성은 난이도와 분야가 고르다", () => {
  for (let i = -4; i <= 20; i++) {
    const plan = planSet(addDays("2026-12-30", i * 3));
    const korean = plan.filter((s) => s.language === "ko");
    const english = plan.filter((s) => s.language === "en");
    assert.equal(korean.length, 5);
    assert.equal(english.length, 5);
    assert.ok(korean.every((s) => s.level === "h3"));
    assert.deepEqual(new Set(english.map((s) => s.level)), new Set(LEVELS));
    assert.equal(new Set(korean.map((s) => s.topic_category)).size, 5);
    assert.equal(new Set(english.map((s) => s.topic_category)).size, 5);
    assert.equal(new Set(plan.map((s) => s.topic_category)).size, CATEGORIES.length);
    assert.equal(new Set(plan.map(slotKey)).size, 10);
  }
});

test("검증에 걸리면 문제점을 알려 주고 다시 만든다", async () => {
  const slot = planSet(DATE)[0];
  const prompts: string[] = [];
  const callModel: CallModel = async (s, prompt) => {
    prompts.push(prompt);
    const output = validOutput(s);
    if (prompts.length === 1) output.questions = output.questions.map((q) => ({ ...q, evidence_quote: "지문에 없는 문장" }));
    return output;
  };
  const draft = await generatePassage({ slot, studyDate: DATE, avoidTitles: [], callModel, signal });
  assert.equal(draft.study_date, DATE);
  assert.equal(prompts.length, 2);
  assert.match(prompts[1], /evidence_quote가 지문의 한 문단 안에 없습니다/);
});

test("쓸 수 없는 출력은 최대 2회까지만 다시 시도한다", async () => {
  let calls = 0;
  const callModel: CallModel = async () => {
    calls++;
    throw new UnusableOutputError("max_tokens");
  };
  await assert.rejects(generatePassage({ slot: planSet(DATE)[0], studyDate: DATE, avoidTitles: [], callModel, signal }), /3회 시도/);
  assert.equal(calls, 3);
});

test("인증 오류 같은 API 오류는 다시 시도하지 않는다", async () => {
  let calls = 0;
  const callModel: CallModel = async () => {
    calls++;
    throw new Error("401");
  };
  await assert.rejects(generatePassage({ slot: planSet(DATE)[0], studyDate: DATE, avoidTitles: [], callModel, signal }), /401/);
  assert.equal(calls, 1);
});

test("비어 있는 자리만 채우고, 한 편이 실패해도 나머지는 저장한다", async () => {
  const plan = planSet(DATE);
  const { store, saved, logs } = fakeStore(plan.slice(0, 2));
  const callModel: CallModel = async (slot) => {
    if (slotKey(slot) === "ko-h3-5") throw new Error("고장");
    return validOutput(slot);
  };
  const result = await runDaily({ studyDate: DATE, store, callModel, signal });
  assert.equal(result.skipped.length, 2);
  assert.equal(result.created.length, 7);
  assert.equal(saved.length, 7);
  assert.deepEqual(result.failed, [{ slot: "ko-h3-5", error: "고장" }]);
  const korean = logs.find((l) => l.language === "ko")!;
  assert.equal(korean.status, "partial");
  assert.equal(korean.total_created, 2);
  assert.match(korean.error_message!, /고장/);
});

test("모두 채워져 있으면 모델을 부르지 않는다", async () => {
  const { store, logs } = fakeStore(planSet(DATE));
  const callModel: CallModel = async () => assert.fail("호출되면 안 됩니다");
  const result = await runDaily({ studyDate: DATE, store, callModel, signal });
  assert.equal(result.skipped.length, 10);
  assert.equal(logs.length, 0);
});

test("시간 제한에 걸려도 실패 기록을 남긴다", async () => {
  const { store, logs } = fakeStore();
  const callModel: CallModel = (_slot, _prompt, s) =>
    new Promise((_, reject) => s.addEventListener("abort", () => reject(new Error("시간 제한")), { once: true }));
  const result = await runDaily({ studyDate: DATE, store, callModel, signal: AbortSignal.timeout(20) });
  assert.equal(result.failed.length, 10);
  assert.ok(logs.length > 0 && logs.every((l) => l.status === "failed"));
});

test("세트 날짜는 달이 바뀌어도 3일 간격이다", () => {
  assert.equal(setDateFor("2026-12-30"), "2026-12-30");
  assert.equal(setDateFor("2027-01-01"), "2026-12-30");
  assert.equal(setDateFor("2027-01-02"), "2027-01-02");
  assert.equal(setDateFor("2026-12-29"), "2026-12-27");
});
