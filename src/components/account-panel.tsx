"use client";

import { useState } from "react";
import Link from "next/link";
import { describeAuthError } from "@/lib/auth-errors";
import type { Account } from "@/lib/store";
import { browserClient } from "@/lib/supabase/browser";

export function AccountPanel({ account }: { account: Account }) {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  if (account.mode === "loading") return <p className="text-sm text-muted">불러오는 중입니다.</p>;
  if (account.mode !== "user") {
    return (
      <Link href="/login" className="btn">
        로그인
      </Link>
    );
  }

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await browserClient().auth.updateUser({ password });
    setBusy(false);
    setMessage(error ? describeAuthError(error) : "비밀번호를 바꿨습니다.");
    if (!error) setPassword("");
  }

  async function signOut() {
    setBusy(true);
    // 이 기기에서만 로그아웃한다. 끝나면 store가 로그인 화면으로 보낸다.
    const { error } = await browserClient().auth.signOut({ scope: "local" });
    if (error) {
      setBusy(false);
      setMessage(describeAuthError(error));
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2">
        <form onSubmit={changePassword} className="flex min-w-72 flex-1 gap-2">
          <input
            type="password"
            aria-label="새 비밀번호"
            placeholder="새 비밀번호 (8자 이상)"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="field min-w-0 flex-1 text-sm"
          />
          <button type="submit" className="btn" disabled={busy}>
            비밀번호 바꾸기
          </button>
        </form>
        <button type="button" className="btn" disabled={busy} onClick={signOut}>
          로그아웃
        </button>
      </div>
      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
