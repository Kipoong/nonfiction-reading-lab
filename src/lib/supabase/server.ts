import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { supabaseConfig } from "./config";

/** 요청한 사용자의 권한으로 조회한다. RLS가 적용된다. 요청마다 새로 만들어야 한다. */
export async function serverClient() {
  if (!supabaseConfig) throw new Error("Supabase 환경 변수가 없습니다");
  const store = await cookies();
  return createServerClient(supabaseConfig.url, supabaseConfig.anonKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (items) => {
        try {
          items.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // 화면을 그리는 중에는 쿠키를 쓸 수 없다. 세션 갱신은 proxy.ts가 맡는다.
        }
      },
    },
  });
}
