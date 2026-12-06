// 2027년 연간 일정 (연간 일정 페이지용). 공식 발표로 확인한 날짜만 넣어요.
// 시각은 모두 한국시간이에요. 미국 서머타임: 2027-03-14 ~ 2027-11-06 (11-07 새벽에 끝나요. 이 기간은 1시간 빨라져요)

export interface AnnualItem {
  /** 한국시간 날짜 YYYY-MM-DD */
  date: string;
  /** 한국시간 HH:mm, 모르면 생략 */
  time?: string;
  label: string;
  note?: string;
}

export interface AnnualSource {
  name: string;
  url: string;
}

export const YEAR = 2027;

/** FOMC: 둘째 날 미국 동부 14:00 발표 → 한국시간 다음 날 새벽 */
export const FOMC: AnnualItem[] = [
  { date: "2027-01-28", time: "04:00", label: "1월 FOMC", note: "현지 1/26~27" },
  { date: "2027-03-18", time: "03:00", label: "3월 FOMC", note: "현지 3/16~17" },
  { date: "2027-04-29", time: "03:00", label: "4월 FOMC", note: "현지 4/27~28" },
  { date: "2027-06-10", time: "03:00", label: "6월 FOMC", note: "현지 6/8~9" },
  { date: "2027-07-29", time: "03:00", label: "7월 FOMC", note: "현지 7/27~28" },
  { date: "2027-09-16", time: "03:00", label: "9월 FOMC", note: "현지 9/14~15" },
  { date: "2027-10-28", label: "10월 FOMC (전략 회의)", note: "현지 10/26~27, 금리 결정 없음" },
  { date: "2027-11-18", time: "04:00", label: "11월 FOMC", note: "현지 11/16~17, 올해 마지막 금리 결정" },
];

/** 한국은행 금융통화위원회 통화정책방향 결정회의 */
export const BOK: AnnualItem[] = [
  "2027-01-14",
  "2027-02-25",
  "2027-04-09",
  "2027-05-27",
  "2027-07-15",
  "2027-08-26",
  "2027-10-15",
  "2027-11-25",
].map((date) => ({ date, label: `${Number(date.slice(5, 7))}월 금통위` }));

/** 미국 CPI: 동부 08:30 발표 */
const CPI_DATES: [string, number][] = [
  ["2027-01-13", 12],
  ["2027-02-11", 1],
  ["2027-03-10", 2],
  ["2027-04-13", 3],
  ["2027-05-12", 4],
  ["2027-06-10", 5],
  ["2027-07-14", 6],
  ["2027-08-11", 7],
  ["2027-09-14", 8],
  ["2027-10-14", 9],
  ["2027-11-10", 10],
  ["2027-12-10", 11],
];
export const CPI: AnnualItem[] = CPI_DATES.map(([date, ref]) => ({
  date,
  time: isUsSummerTime(date) ? "21:30" : "22:30",
  label: `${ref}월 소비자물가`,
}));

/** 미국 증시 휴장일 (NYSE 공식). 미국 현지 날짜 */
export const US_HOLIDAYS: AnnualItem[] = [
  { date: "2027-01-01", label: "새해 첫날" },
  { date: "2027-01-18", label: "마틴 루서 킹 데이" },
  { date: "2027-02-15", label: "대통령의 날" },
  { date: "2027-03-26", label: "성금요일" },
  { date: "2027-05-31", label: "메모리얼 데이" },
  { date: "2027-06-18", label: "준틴스 (6/19 대체)" },
  { date: "2027-07-05", label: "독립기념일 (7/4 대체)" },
  { date: "2027-09-06", label: "노동절" },
  { date: "2027-11-25", label: "추수감사절" },
  { date: "2027-11-26", label: "조기폐장 (현지 13:00)", note: "휴장 아님 · 추수감사절 다음 날" },
  { date: "2027-12-24", label: "크리스마스 (12/25 대체)" },
];

/**
 * 한국 증시 휴장일 (예상). 2027년 공휴일·대체공휴일 기준이고, 한국거래소 공식 공지는 보통 연말에 나와요.
 * 주말과 겹치는 공휴일은 빼고, 평일에 쉬는 날만 넣어요.
 */
export const KR_HOLIDAYS: AnnualItem[] = [
  { date: "2027-01-01", label: "신정" },
  { date: "2027-02-08", label: "설 연휴" },
  { date: "2027-02-09", label: "설 대체공휴일" },
  { date: "2027-03-01", label: "삼일절" },
  { date: "2027-05-03", label: "노동절 대체공휴일 (5/1 토)" },
  { date: "2027-05-05", label: "어린이날" },
  { date: "2027-05-13", label: "부처님오신날" },
  { date: "2027-07-19", label: "제헌절 대체공휴일 (7/17 토)" },
  { date: "2027-08-16", label: "광복절 대체공휴일 (8/15 일)" },
  { date: "2027-09-14", label: "추석 연휴" },
  { date: "2027-09-15", label: "추석" },
  { date: "2027-09-16", label: "추석 연휴" },
  { date: "2027-10-04", label: "개천절 대체공휴일 (10/3 일)" },
  { date: "2027-10-11", label: "한글날 대체공휴일 (10/9 토)" },
  { date: "2027-12-27", label: "성탄절 대체공휴일 (12/25 토)" },
  { date: "2027-12-31", label: "연말 휴장" },
];

/** 선물·옵션 만기일 (규칙으로 계산) */
export interface ExpiryRow {
  month: number;
  /** 3·6·9·12월: 네 마녀의 날 */
  quarterly: boolean;
  kr: string;
  us: string;
}

export const EXPIRY: ExpiryRow[] = Array.from({ length: 12 }, (_, i) => {
  const month = i + 1;
  return {
    month,
    quarterly: month % 3 === 0,
    // 한국: 둘째 목요일, 휴장이면 앞당겨요
    kr: previousOpenDay(nthWeekday(YEAR, month, 4, 2), KR_HOLIDAYS),
    // 미국: 셋째 금요일, 휴장이면 앞당겨요
    us: previousOpenDay(nthWeekday(YEAR, month, 5, 3), US_HOLIDAYS.filter((h) => !h.label.startsWith("조기폐장"))),
  };
});

export const SOURCES: AnnualSource[] = [
  { name: "미국 연준 (FOMC 2027 일정, 2026.11.12 수정 발표)", url: "https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm" },
  { name: "한국은행 금융통화위원회 2027 일정 (SBS Biz)", url: "https://biz.sbs.co.kr/amp/article/20000343023" },
  { name: "미국 노동통계국 (CPI 발표 일정)", url: "https://www.bls.gov/schedule/news_release/cpi.htm" },
  { name: "NYSE (휴장일·조기폐장)", url: "https://www.nyse.com/trade/hours-calendars" },
  { name: "2027년 공휴일 (Korea JoongAng Daily)", url: "https://www.koreajoongangdaily.com/korea/koreans-to-get-119-days-off-in-2027-including-4day-lunar-new-year-break/12746461" },
];

// ── 날짜 계산 도우미 ──

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** month 의 n 번째 weekday (0=일 … 6=토) */
function nthWeekday(year: number, month: number, weekday: number, n: number): string {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const day = 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  return `${year}-${pad(month)}-${pad(day)}`;
}

function previousOpenDay(date: string, holidays: AnnualItem[]): string {
  const closed = new Set(holidays.map((h) => h.date));
  const d = new Date(`${date}T00:00:00Z`);
  while (closed.has(d.toISOString().slice(0, 10)) || d.getUTCDay() === 0 || d.getUTCDay() === 6) {
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return d.toISOString().slice(0, 10);
}

function isUsSummerTime(date: string): boolean {
  return date >= "2027-03-14" && date < "2027-11-07";
}
