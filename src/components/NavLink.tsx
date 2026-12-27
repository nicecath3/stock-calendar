"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** 사이트 메뉴 링크: 지금 보고 있는 페이지면 진하게 표시해요 */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex h-10 items-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm font-medium min-[360px]:px-2.5 sm:px-3 ${
        active ? "bg-surface text-ink" : "text-ink-soft hover:bg-surface hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}
