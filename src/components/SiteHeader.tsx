import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_NAME } from "@/lib/site";

/** 모든 페이지 맨 위: 사이트 이름(첫 화면으로 이동), 용어 사전, 테마 전환 */
export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 rounded-md text-base font-bold text-ink">
          {/* 사이트 아이콘과 같은 그림: 변동성 지도의 막대 세 개 */}
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
            <rect width="32" height="32" rx="7" className="fill-ink" />
            <rect x="6.5" y="17" width="5" height="9" rx="1.2" className="fill-heat-1" />
            <rect x="13.5" y="11" width="5" height="15" rx="1.2" className="fill-heat-2" />
            <rect x="20.5" y="5" width="5" height="21" rx="1.2" className="fill-heat-3" />
          </svg>
          {SITE_NAME}
        </Link>

        <nav aria-label="사이트 메뉴" className="flex items-center gap-2">
          <Link
            href="/terms"
            className="flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-ink-soft hover:bg-surface hover:text-ink"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
              <path d="M8 7h8M8 11h6" />
            </svg>
            용어 사전
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
