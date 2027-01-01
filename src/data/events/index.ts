// 이 파일은 scripts/generate-data-index.mjs 가 자동으로 만들어요. 직접 고치지 마세요.
import type { MonthEvents } from "@/types/event";
import m2026_11 from "./2026-11.json";
import m2026_12 from "./2026-12.json";
import m2027_01 from "./2027-01.json";
import m2027_02 from "./2027-02.json";

/** 월별 이벤트 데이터 목록 */
export const MONTH_DATA = [m2026_11, m2026_12, m2027_01, m2027_02] as MonthEvents[];
