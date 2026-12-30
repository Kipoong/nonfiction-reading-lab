"use client";

import { useState } from "react";
import { describeAuthError } from "@/lib/auth-errors";
import { browserClient } from "@/lib/supabase/browser";
import { Segmented } from "./segmented";

const MODES = [
  { value: "signin", label: "로그인" },
  { value: "signup", label: "회원가입" },
  { value: "reset", label: "비밀번호 찾기" },
] as const;

const SUBMIT = { signin: "로그인", signup: "가입하기", reset: "재설정 메일 받기" };

export function LoginForm({ notice }: { notice: string }) {
  const [mode, setMode] = useState<(typeof MODES)[number]["value"]>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(notice);
  const [busy, setBusy] = useState(false);

  /** 학습 기록을 새 계정으로 다시 불러오도록 페이지를 새로 연다. */
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  const enter = () => location.assign("/");
  const callback = (next: string) => `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const { auth } = browserClient();

    if (mode === "signin") {
      const { error } = await auth.signInWithPassword({ email, password });
      if (!error) return enter();
      setMessage(describeAuthError(error));
    } else if (mode === "signup") {
      const { data, error } = await auth.signUp({ email, password, options: { emailRedirectTo: callback("/") } });
      if (data.session) return enter();
      setMessage(
        error
          ? describeAuthError(error)
          : "확인 메일을 보냈습니다. 이 브라우저에서 메일의 링크를 열어 주세요. 메일이 오지 않으면 이미 가입한 주소일 수 있습니다.",
      );
    } else {
      const { error } = await auth.resetPasswordForEmail(email, { redirectTo: callback("/settings") });
      setMessage(
        error
          ? describeAuthError(error)
          : "가입한 주소라면 재설정 메일이 도착합니다. 이 브라우저에서 링크를 연 뒤 설정 화면에서 새 비밀번호를 정하세요.",
      );
    }
    setBusy(false);
  }

  async function google() {
    setBusy(true);
    const { error } = await browserClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callback("/") },
    });
    if (error) {
      setMessage(describeAuthError(error));
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="font-serif text-3xl font-semibold">로그인</h1>
      <p className="mt-3 text-sm text-muted">로그인하면 풀이 기록과 북마크, 복습 날짜를 어느 기기에서나 이어서 볼 수 있습니다.</p>

      <div className="mt-8">
        <Segmented
          label="로그인 방법"
          options={MODES}
          value={mode}
          onChange={(value) => {
            setMode(value);
            setMessage("");
          }}
        />
      </div>

      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-semibold">
          이메일
          <input
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field mt-1 block w-full text-base font-normal"
          />
        </label>
        {mode !== "reset" && (
          <label className="block text-sm font-semibold">
            비밀번호{mode === "signup" && " (8자 이상)"}
            <input
              type="password"
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
              minLength={mode === "signup" ? 8 : undefined}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field mt-1 block w-full text-base font-normal"
            />
          </label>
        )}
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>
          {SUBMIT[mode]}
        </button>
      </form>

      <button type="button" className="btn mt-3 w-full" disabled={busy} onClick={google}>
        Google 계정으로 계속하기
      </button>
      <p role="status" className="mt-4 text-sm">
        {message}
      </p>
    </div>
  );
}
