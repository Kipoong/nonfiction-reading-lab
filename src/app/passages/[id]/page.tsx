import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Reader } from "@/components/reader";
import { getPassage } from "@/lib/passages";

export default function Page({ params }: PageProps<"/passages/[id]">) {
  return (
    <Suspense fallback={<p className="text-muted">지문을 불러오는 중입니다.</p>}>
      <PassageContent params={params} />
    </Suspense>
  );
}

async function PassageContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const passage = await getPassage(id);
  if (!passage) notFound();
  return <Reader key={passage.id} passage={passage} />;
}
