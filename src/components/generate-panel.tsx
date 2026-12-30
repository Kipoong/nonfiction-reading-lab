"use client";

import { useState } from "react";
import type { DailyResult } from "@/lib/generation/run-daily";

export function GeneratePanel() {
  const [secret, setSecret] = useState("");
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setRunning(true);
    setMessage("지문을 만들고 있습니다. 최대 5분쯤 걸립니다.");
    try {
      const response = await fetch("/api/cron/generate-daily", {
        headers: { Authorization: `Bearer ${secret}` },
        cache: "no-store",
      });
      const body: DailyResult | { error: string } = await response.json();
      setMessage("error" in body ? body.error : describe(body));
    } catch {
      setMessage("응답을 받지 못했습니다. 잠시 뒤 다시 실행하면 빠진 지문만 만듭니다.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <form onSubmit={run} className="w-full">
      <div className="flex flex-wrap gap-2">
        <input
          type="password"
          aria-label="CRON_SECRET"
          placeholder="CRON_SECRET"
          autoComplete="off"
          required
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          className="field min-w-0 flex-1 text-sm"
        />
        <button type="submit" className="btn" disabled={running}>
          {running ? "생성하는 중" : "이번 세트 만들기"}
        </button>
      </div>
      <p className="mt-2 whitespace-pre-line text-sm text-muted" aria-live="polite">
        {message}
      </p>
    </form>
  );
}

function describe({ created, skipped, failed }: DailyResult): string {
  const summary = `새로 만든 지문 ${created.length}편, 이미 있던 지문 ${skipped.length}편, 실패 ${failed.length}편`;
  if (!failed.length) return summary;
  return [`${summary}. 다시 실행하면 실패한 지문만 만듭니다.`, ...failed.map((f) => `${f.slot}: ${f.error}`)].join("\n");
}
