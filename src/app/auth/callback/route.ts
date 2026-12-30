import { NextResponse, type NextRequest } from "next/server";
import { supabaseConfig } from "@/lib/supabase/config";
import { serverClient } from "@/lib/supabase/server";

// 이동할 수 있는 화면을 정해 두어 외부 주소로 보내는 데 쓰이지 않게 한다.
const DESTINATIONS = ["/", "/settings"];

/** 가입 확인 메일, 비밀번호 재설정 메일, Google 로그인이 돌아오는 주소 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/";

  if (supabaseConfig && code) {
    const supabase = await serverClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(DESTINATIONS.includes(next) ? next : "/", origin));
    console.error("[auth] 로그인 코드 교환 실패", error.code, error.message);
  }
  return NextResponse.redirect(new URL("/login?error=link", origin));
}
