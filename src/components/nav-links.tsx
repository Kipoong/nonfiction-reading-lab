"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "오늘의 지문" },
  { href: "/archive", label: "아카이브" },
  { href: "/review", label: "오답노트" },
  { href: "/settings", label: "설정" },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="주 메뉴" className="-mx-2 flex text-sm">
      {LINKS.map(({ href, label }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 px-2 py-3 sm:px-3 ${active ? "border-accent font-semibold" : "border-transparent text-muted hover:text-ink"}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
