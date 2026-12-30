"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";

const LINKS = [
  { href: "/", label: "오늘의 지문" },
  { href: "/archive", label: "달력" },
  { href: "/review", label: "오답노트" },
  { href: "/settings", label: "설정" },
];

export function NavLinks() {
  const pathname = usePathname();
  const { account } = useStore();
  const links = account.mode === "guest" ? [...LINKS, { href: "/login", label: "로그인" }] : LINKS;
  return (
    <nav aria-label="주 메뉴" className="-mx-2 flex text-sm">
      {links.map(({ href, label }) => {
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
