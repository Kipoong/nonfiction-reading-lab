"use client";

import { createBrowserClient } from "@supabase/ssr";
import { supabaseConfig } from "./config";

/** 여러 번 불러도 같은 클라이언트를 돌려준다. */
export function browserClient() {
  if (!supabaseConfig) throw new Error("Supabase 환경 변수가 없습니다");
  return createBrowserClient(supabaseConfig.url, supabaseConfig.anonKey);
}
