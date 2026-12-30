import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/login-form";
import { supabaseConfig } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "로그인" };

export default function Page({ searchParams }: PageProps<"/login">) {
  if (!supabaseConfig) redirect("/");
  return (
    <Suspense fallback={<p className="text-muted">로그인 화면을 불러오는 중입니다.</p>}>
      <Login searchParams={searchParams} />
    </Suspense>
  );
}

async function Login({ searchParams }: Pick<PageProps<"/login">, "searchParams">) {
  const { error } = await searchParams;
  return (
    <LoginForm
      notice={
        error === "link"
          ? "링크로 로그인하지 못했습니다. 만료되었거나 요청한 곳과 다른 브라우저에서 열었을 수 있습니다. 가입 확인 링크였다면 아래에서 로그인해 보세요."
          : ""
      }
    />
  );
}
