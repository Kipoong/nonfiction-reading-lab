import { createHash, timingSafeEqual } from "node:crypto";
import { setDateFor } from "@/lib/cycle";
import { toKstDate } from "@/lib/date";
import { createAnthropicCaller } from "@/lib/generation/anthropic";
import { runDaily } from "@/lib/generation/run-daily";
import { createSupabaseStore } from "@/lib/generation/supabase-store";

// Vercel 무료 플랜의 최대 실행 시간. 끊기기 전에 기록을 남기도록 생성은 30초 먼저 멈춘다.
export const maxDuration = 300;
const GENERATION_TIMEOUT_MS = 270_000;

const DEFAULT_MODEL = "claude-opus-5-6";

export async function GET(request: Request) {
  if (!isAuthorized(request.headers.get("authorization"))) {
    return Response.json({ error: "인증에 실패했습니다" }, { status: 401 });
  }

  const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: dbKey, LLM_API_KEY: llmKey } = process.env;
  const missing = Object.entries({ NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: dbKey, LLM_API_KEY: llmKey })
    .filter(([, value]) => !value)
    .map(([name]) => name);
  if (!url || !dbKey || !llmKey) {
    return Response.json({ error: `환경 변수가 없습니다: ${missing.join(", ")}` }, { status: 503 });
  }
  const provider = process.env.LLM_PROVIDER || "anthropic";
  if (provider !== "anthropic") {
    return Response.json({ error: `지원하지 않는 LLM_PROVIDER입니다: ${provider}` }, { status: 503 });
  }

  try {
    const result = await runDaily({
      // 크론은 매일 돌지만 세트는 3일마다 바뀐다. 세트가 다 찼으면 AI를 부르지 않고, 빠진 지문은 다음 날 채운다.
      studyDate: setDateFor(toKstDate(new Date())),
      store: createSupabaseStore(url, dbKey),
      callModel: createAnthropicCaller(llmKey, process.env.LLM_MODEL || DEFAULT_MODEL),
      signal: AbortSignal.timeout(GENERATION_TIMEOUT_MS),
    });
    // 일부라도 실패하면 Vercel 로그에서 오류로 보이도록 500을 돌려준다.
    return Response.json(result, { status: result.failed.length ? 500 : 200 });
  } catch (error) {
    console.error("[generate] 실행 실패", error);
    return Response.json({ error: error instanceof Error ? error.message : "알 수 없는 오류" }, { status: 500 });
  }
}

function isAuthorized(header: string | null): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret || !header) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(header), digest(`Bearer ${secret}`));
}
