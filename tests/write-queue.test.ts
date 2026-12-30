import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { createWriteQueue } from "../src/lib/write-queue.ts";

test("순서대로 하나씩 보내고, 기다리는 같은 요청은 마지막 것만 보낸다", async () => {
  const sent: string[] = [];
  const queue = createWriteQueue(() => {});
  const send = (name: string) => async () => {
    await new Promise((r) => setTimeout(r, 1));
    sent.push(name);
  };
  const done = queue.add("memo", send("가"));
  void queue.add("memo", send("가나"));
  void queue.add("memo", send("가나다"));
  void queue.add("plan", send("복습"));
  await done;
  assert.deepEqual(sent, ["가", "가나다", "복습"]);
  assert.equal(queue.pending, false);
});

test("실패하면 멈추고, 다시 시도하면 잃어버리지 않고 이어서 보낸다", async () => {
  mock.method(console, "error", () => {});
  const states: boolean[] = [];
  const sent: string[] = [];
  let online = false;
  const queue = createWriteQueue((failed) => states.push(failed));
  const send = (name: string) => async () => {
    if (!online) throw new Error("offline");
    sent.push(name);
  };
  await queue.add("a", send("a"));
  await queue.add("b", send("b"));
  assert.deepEqual(sent, []);
  assert.equal(queue.pending, true);
  online = true;
  await queue.retry();
  assert.deepEqual(sent, ["a", "b"]);
  assert.deepEqual(states, [true, true, false]);
});
