import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없어요",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
    <SiteHeader />
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-display text-6xl font-semibold text-ink-soft">404</p>
      <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        주소가 바뀌었거나 없는 페이지예요. 캘린더에서 이번 달 증시 일정을 확인해 보세요.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-surface hover:opacity-90"
      >
        캘린더로 가기
      </Link>
    </main>
    </>
  );
}
