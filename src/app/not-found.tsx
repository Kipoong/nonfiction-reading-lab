import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl py-16">
      <h1 className="font-serif text-2xl font-semibold">찾는 지문이 없습니다</h1>
      <p className="mt-3 text-muted">주소가 바뀌었거나 삭제된 지문일 수 있습니다.</p>
      <Link href="/archive" className="btn mt-6 inline-block">
        아카이브에서 찾기
      </Link>
    </div>
  );
}
