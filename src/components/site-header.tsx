import { Suspense } from "react";
import Link from "next/link";
import { NavLinks } from "./nav-links";

export function SiteHeader() {
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 sm:px-6">
        <Link href="/" className="py-3 font-serif font-semibold">
          비문학 독해 연습실
        </Link>
        <Suspense>
          <NavLinks />
        </Suspense>
      </div>
    </header>
  );
}
