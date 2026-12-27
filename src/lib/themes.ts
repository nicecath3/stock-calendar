import { cacheLife } from "next/cache";
import fallback from "@/data/themes/fallback.json";
import themes from "@/data/themes/themes.json";

const API = "https://apis.data.go.kr/1160100/GetStockSecuritiesInfoService_V3/getStockPriceInfo_V3";
/** 설·추석 연휴에도 마지막 거래일을 찾을 만큼 */
const LOOKBACK_DAYS = 14;
/** 테마 종목 중 이만큼은 거래돼야 평균을 믿을 수 있어요 */
const MIN_COVERAGE = 0.6;

/** 테마 하나를 계산한 값. 종목별 시세는 담지 않아요 */
interface ThemeStat {
  id: string;
  /** 거래된 종목의 등락률 단순 평균 (%) */
  change: number;
  /** 거래대금 합계 (원) */
  value: number;
  up: number;
  down: number;
  /** 평균에 들어간 종목 수 */
  count: number;
}

interface ThemeResult extends ThemeStat {
  name: string;
  stocks: string[];
}

interface Heatmap {
  /** 시세 기준일 (YYYY-MM-DD) */
  date: string;
  themes: ThemeStat[];
}

/** 금융위원회_주식시세정보에서 쓰는 항목만 */
interface Price {
  srtnCd: string;
  fltRt: string;
  trqu: string;
  trPrc: string;
}

/** 한국 날짜 YYYYMMDD (daysAgo 일 전) */
function koreaDate(daysAgo: number): string {
  const day = new Date(Date.now() - daysAgo * 86_400_000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(day).replaceAll("-", "");
}

/** 하루치 전체 종목. 아직 안 나온 날이나 쉬는 날은 빈 배열이에요 */
async function fetchDay(key: string, basDt: string, signal: AbortSignal): Promise<Price[]> {
  const query = new URLSearchParams({ serviceKey: key, resultType: "json", numOfRows: "5000", pageNo: "1", basDt });
  const res = await fetch(`${API}?${query}`, { signal });
  if (!res.ok) throw new Error(`시세 API 가 HTTP ${res.status} 로 답했어요`);
  const text = await res.text();
  let response;
  try {
    ({ response } = JSON.parse(text));
  } catch {
    // 키 오류 등은 JSON 이 아닌 글로 와요. 키가 로그에 남지 않게 가려요
    throw new Error(`시세 API 답을 읽지 못했어요: ${text.slice(0, 200).replaceAll(key, "***")}`);
  }
  if (response.header.resultCode !== "00") throw new Error(`시세 API 오류: ${response.header.resultMsg}`);
  const items: Price[] = [response.body.items?.item ?? []].flat();
  if (items.length < Number(response.body.totalCount)) throw new Error("시세를 일부만 받았어요");
  return items;
}

async function fetchHeatmap(): Promise<Heatmap> {
  const key = process.env.DATA_GO_KR_KEY?.trim();
  if (!key) throw new Error("DATA_GO_KR_KEY 환경 변수가 없어요");

  const signal = AbortSignal.timeout(40_000);
  let basDt = "";
  let prices: Price[] = [];
  for (let ago = 0; ago <= LOOKBACK_DAYS && prices.length === 0; ago++) {
    basDt = koreaDate(ago);
    prices = await fetchDay(key, basDt, signal);
  }
  if (prices.length === 0) throw new Error(`최근 ${LOOKBACK_DAYS}일 시세가 없어요`);

  const byCode = new Map(prices.map((p) => [p.srtnCd, p]));
  return {
    date: `${basDt.slice(0, 4)}-${basDt.slice(4, 6)}-${basDt.slice(6)}`,
    themes: themes.map((theme) => {
      // 거래정지 종목(거래량 0)은 등락률이 0으로 나와 평균을 흐려서 빼요
      const traded = theme.stocks.flatMap((s) => byCode.get(s.code) ?? []).filter((p) => Number(p.trqu) > 0);
      if (traded.length < theme.stocks.length * MIN_COVERAGE) throw new Error(`${theme.name}: 거래된 종목이 너무 적어요`);
      const rates = traded.map((p) => Number(p.fltRt));
      const value = traded.reduce((sum, p) => sum + Number(p.trPrc), 0);
      if (rates.some(Number.isNaN) || !(value > 0)) throw new Error(`${theme.name}: 숫자가 아닌 값이 있어요`);
      return {
        id: theme.id,
        // 소수 둘째 자리까지. "+ 0" 은 -0 을 0 으로 바꿔요
        change: Math.round((rates.reduce((a, b) => a + b, 0) / rates.length) * 100) / 100 + 0,
        value,
        up: rates.filter((r) => r > 0).length,
        down: rates.filter((r) => r < 0).length,
        count: rates.length,
      };
    }),
  };
}

/**
 * 많이 오른 테마부터. 방문할 때마다 부르지 않고 1시간 동안 저장해 둬요.
 * 운영 중에 실패하면 오류를 그대로 던져요: Next.js 가 마지막으로 성공한 화면을 계속 보여주고 다음 방문 때 다시 받아요.
 * 빌드·개발 중에는 그럴 화면이 없어서 저장해 둔 값(fallback.json)을 써요.
 */
export async function getHeatmap(): Promise<{ date: string; themes: ThemeResult[] }> {
  "use cache";
  let heatmap: Heatmap;
  try {
    heatmap = await fetchHeatmap();
    cacheLife({ stale: 300, revalidate: 3600, expire: 60 * 60 * 24 * 30 });
  } catch (e) {
    const noPreviousPage = process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV === "development";
    if (!noPreviousPage) throw e;
    console.warn(`테마 시세를 받지 못해 저장해 둔 값을 써요 (${fallback.date}): ${e instanceof Error ? e.message : e}`);
    heatmap = fallback;
    cacheLife({ stale: 300, revalidate: 300, expire: 60 * 60 * 24 * 30 });
  }

  const byId = new Map(themes.map((t) => [t.id, t]));
  return {
    date: heatmap.date,
    themes: heatmap.themes
      .flatMap((r) => {
        const theme = byId.get(r.id);
        return theme ? [{ ...r, name: theme.name, stocks: theme.stocks.map((s) => s.name) }] : [];
      })
      .sort((a, b) => b.change - a.change),
  };
}
