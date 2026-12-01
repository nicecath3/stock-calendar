// 사이트 기본 정보. 검색엔진·공유 정보(메타데이터, sitemap, robots)에서 같이 써요.

/** 실제 서비스 주소. 다른 주소로 옮기면 Vercel 환경 변수 NEXT_PUBLIC_SITE_URL 로 바꿀 수 있어요. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kgrstock.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "증시 캘린더";
export const SITE_TITLE = "증시 캘린더 | 한국·미국 증시 일정";
export const SITE_DESCRIPTION =
  "네 마녀의 날, FOMC, CPI 발표 등 한국·미국 증시 변동성에 영향을 주는 일정을 캘린더로 한눈에 확인하세요.";
