import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Sans_KR } from "next/font/google";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

// 한글 본문용. 한글 글리프는 용량이 커서 미리 불러오지 않고 필요한 글자만 받아요.
const plexKr = IBM_Plex_Sans_KR({
  variable: "--font-plex-kr",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  preload: false,
});

// 날짜 숫자용 좁은 서체
const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  weight: ["500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  applicationName: "증시 캘린더",
  title: {
    default: "증시 캘린더 | 한국·미국 증시 일정",
    template: "%s | 증시 캘린더",
  },
  description:
    "네 마녀의 날, FOMC, CPI 발표 등 한국·미국 증시 변동성에 영향을 주는 일정을 캘린더로 한눈에 확인하세요.",
  keywords: ["증시 캘린더", "증시 일정", "주식 캘린더", "네 마녀의 날", "FOMC", "CPI", "선물옵션 만기일"],
  openGraph: {
    siteName: "증시 캘린더",
    title: "증시 캘린더 | 한국·미국 증시 일정",
    description: "네 마녀의 날, FOMC, CPI까지 변동성 큰 날을 한눈에 확인하세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      data-theme="light"
      // 테마 스크립트가 data-theme 를 바꾸므로 서버 렌더 값과 달라도 경고하지 않아요
      suppressHydrationWarning
      className={`${plexKr.variable} ${barlow.variable} h-full antialiased`}
    >
      <head>
        {/* 첫 화면이 그려지기 전에 저장된 테마 적용 (Next 가이드: preventing-flash-before-hydration) */}
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
