import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";
import { UnusableOutputError, type CallModel } from "./generate";
import { outputSchemaFor, SYSTEM_PROMPT, type ModelOutput } from "./prompt";

export function createAnthropicCaller(apiKey: string, model: string): CallModel {
  // 429·5xx·연결 오류는 SDK가 최대 2회 다시 시도한다.
  const client = new Anthropic({ apiKey, maxRetries: 2 });

  return async (slot, prompt, signal) => {
    const outputSchema = outputSchemaFor(slot);
    // SDK의 자동 해석은 거절·중단된 응답에서 중단 사유 대신 JSON 오류를 내므로 스키마만 넘기고 직접 해석한다.
    const { type, schema } = betaZodOutputFormat(outputSchema);
    try {
      const message = await client.beta.messages
        .stream(
          {
            model,
            max_tokens: 32000,
            // 안전 필터가 요청을 거절하면 API가 다른 모델로 이어서 처리한다.
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
            system: SYSTEM_PROMPT,
            messages: [{ role: "user", content: prompt }],
            output_config: { effort: "medium", format: { type, schema } },
          },
          { signal },
        )
        .finalMessage();

      const text = message.content.findLast((block) => block.type === "text")?.text;
      if (message.stop_reason !== "end_turn" || !text) {
        throw new UnusableOutputError(`모델 응답을 쓸 수 없습니다 (${message.stop_reason})`);
      }
      return parseOutput(outputSchema, text);
    } catch (error) {
      if (signal.aborted) throw new Error("시간 제한에 걸려 생성을 중단했습니다");
      if (error instanceof Anthropic.AuthenticationError) throw new Error("LLM_API_KEY가 올바르지 않습니다");
      if (error instanceof Anthropic.RateLimitError) throw new Error("Claude API 사용 한도를 넘었습니다");
      if (error instanceof Anthropic.APIError) throw new Error(`Claude API 오류 (${error.status ?? "연결 실패"}): ${error.message}`);
      throw error;
    }
  };
}

function parseOutput(schema: z.ZodType<ModelOutput>, text: string): ModelOutput {
  try {
    return schema.parse(JSON.parse(text));
  } catch {
    throw new UnusableOutputError("모델 응답이 정해진 JSON 형식과 다릅니다");
  }
}
