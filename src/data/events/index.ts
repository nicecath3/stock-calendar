import type { MonthEvents } from "@/types/event";
import m2026_11 from "./2026-11.json";
import m2026_12 from "./2026-12.json";
import m2027_01 from "./2027-01.json";

/**
 * 월별 이벤트 데이터 목록.
 * 새 달 파일(YYYY-MM.json)을 추가하면 여기에도 한 줄 추가해 주세요.
 */
export const MONTH_DATA = [m2026_11, m2026_12, m2027_01] as MonthEvents[];
