import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, IBM_Plex_Sans_KR } from "next/font/google";
import { SiteAnalytics } from "@/components/SiteAnalytics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/site";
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

// 검색엔진 소유 확인 코드. 네이버 서치어드바이저·구글 서치 콘솔에서 받은 값을
// Vercel 환경 변수(NAVER_SITE_VERIFICATION, GOOGLE_SITE_VERIFICATION)에 넣으면 자동으로 들어가요.
const naverVerification = process.env.NAVER_SITE_VERIFICATION;
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  // 공유 이미지·대표 주소 같은 URL 을 이 주소 기준으로 만들어요
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: ["증시 캘린더", "증시 일정", "주식 캘린더", "네 마녀의 날", "FOMC", "CPI", "선물옵션 만기일"],
  alternates: { canonical: "/" },
  openGraph: {
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: "네 마녀의 날, FOMC, CPI까지 변동성 큰 날을 한눈에 확인하세요.",
    url: "/",
    locale: "ko_KR",
    type: "website",
  },
  verification: {
    google: googleVerification,
    other: naverVerification ? { "naver-site-verification": naverVerification } : undefined,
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
      <body className="min-h-full flex flex-col">
        {children}
        {/* 방문자 수 집계 (Vercel 대시보드 Analytics 탭에서 확인). 배포 환경에서만 기록돼요.
            본인 방문 제외: 사이트 주소 뒤에 ?analytics=off 를 붙여 한 번 접속 */}
        <SiteAnalytics />
      </body>
    </html>
  );
}
