"use client";

import { retrySave, useStore } from "@/lib/store";

export function SaveStatus() {
  const { account, saveFailed } = useStore();
  if (!saveFailed) return null;
  return (
    <div role="alert" className="border-b border-rule bg-panel">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 text-sm sm:px-6">
        <p>
          {account.mode === "loading" ? "학습 기록을 불러오지 못했습니다." : "학습 기록을 저장하지 못했습니다."} 인터넷 연결과 로그인
          상태를 확인해 주세요.
        </p>
        <button type="button" className="btn" onClick={() => void retrySave()}>
          다시 시도
        </button>
      </div>
    </div>
  );
}
