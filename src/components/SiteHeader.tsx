import Link from "next/link";
import { NavLink } from "@/components/NavLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_NAME } from "@/lib/site";

/** 모든 페이지 맨 위: 사이트 이름(첫 화면으로 이동), 테마 히트맵, 연간 일정, 용어 사전, 밝기 전환 */
export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md text-base font-bold text-ink">
          {/* 사이트 아이콘과 같은 그림: 변동성 지도의 막대 세 개 */}
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
            <rect width="32" height="32" rx="7" className="fill-ink" />
            <rect x="6.5" y="17" width="5" height="9" rx="1.2" className="fill-heat-1" />
            <rect x="13.5" y="11" width="5" height="15" rx="1.2" className="fill-heat-2" />
            <rect x="20.5" y="5" width="5" height="21" rx="1.2" className="fill-heat-3" />
          </svg>
          {SITE_NAME}
        </Link>

        <nav aria-label="사이트 메뉴" className="flex items-center min-[360px]:gap-1 sm:gap-2">
          <NavLink href="/themes">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="hidden sm:block">
              <rect x="3" y="3" width="10" height="10" rx="1.5" />
              <rect x="16" y="3" width="5" height="10" rx="1.5" />
              <rect x="3" y="16" width="5" height="5" rx="1.5" />
              <rect x="11" y="16" width="10" height="5" rx="1.5" />
            </svg>
            {/* 휴대폰: 메뉴 셋이 한 줄에 들어가게 뒷말을 줄여요 (화면 낭독기는 전부 읽어요) */}
            <span>테마<span className="sr-only sm:not-sr-only"> 히트맵</span></span>
          </NavLink>
          <NavLink href="/schedule/2027">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="hidden sm:block">
              <rect x="3" y="4" width="18" height="17" rx="2" />
              <path d="M3 9h18M8 2v4M16 2v4" />
            </svg>
            <span>연간<span className="sr-only sm:not-sr-only"> 일정</span></span>
          </NavLink>
          <NavLink href="/terms">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="hidden sm:block">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14z" />
              <path d="M8 7h8M8 11h6" />
            </svg>
            <span>용어<span className="sr-only sm:not-sr-only"> 사전</span></span>
          </NavLink>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
