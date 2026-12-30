import assert from "node:assert/strict";
import { test } from "node:test";
import { splitParagraphs } from "../src/lib/schema.ts";
import { seedPassages } from "../src/lib/seed/index.ts";
import { compareSpeech, splitSentences } from "../src/lib/speech.ts";

test("문장을 나누어도 본문이 그대로 남는다", () => {
  for (const p of seedPassages.filter((x) => x.language === "en")) {
    for (const paragraph of splitParagraphs(p.body)) {
      const sentences = splitSentences(paragraph);
      assert.equal(sentences.join(" "), paragraph);
      assert.ok(sentences.every((s) => /[.!?:][”’)]*$/.test(s)), sentences.join(" | "));
    }
  }
});

test("빠뜨리거나 틀린 단어만 표시한다", () => {
  const missed = (expected: string, spoken: string) =>
    compareSpeech(expected, spoken).filter((w) => !w.matched).map((w) => w.word);
  assert.deepEqual(missed("Nobody planned it.", "nobody planned it"), []);
  assert.deepEqual(missed("They wait and watch.", "they weight and watch"), ["wait"]);
  assert.deepEqual(missed("The dog saw the cat.", "dog saw the cat"), ["The"]);
  assert.deepEqual(missed("It’s a well-known rule.", "it's a well known rule"), []);
  assert.equal(missed("One two three.", "").length, 3);
});
