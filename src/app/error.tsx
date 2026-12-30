"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl py-12">
      <h1 className="font-serif text-2xl font-semibold">화면을 불러오지 못했습니다</h1>
      <p className="mt-3 text-muted">인터넷 연결을 확인한 뒤 다시 시도해 주세요.</p>
      <button type="button" className="btn mt-6" onClick={retry}>
        다시 시도
      </button>
    </div>
  );
}
