// src/data/events 폴더의 YYYY-MM.json 파일을 모두 읽어 index.ts 를 새로 만들어요.
// 새 달 파일이 생겨도 손으로 등록할 필요가 없어요. (npm run data:index, 빌드 전에 자동 실행)
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "src", "data", "events");
const files = readdirSync(dir)
  .filter((f) => /^\d{4}-\d{2}\.json$/.test(f))
  .sort();

if (files.length === 0) {
  console.error("src/data/events 에 YYYY-MM.json 파일이 하나도 없어요.");
  process.exit(1);
}

const name = (f) => `m${f.replace(".json", "").replace("-", "_")}`;
const content = `// 이 파일은 scripts/generate-data-index.mjs 가 자동으로 만들어요. 직접 고치지 마세요.
import type { MonthEvents } from "@/types/event";
${files.map((f) => `import ${name(f)} from "./${f}";`).join("\n")}

/** 월별 이벤트 데이터 목록 */
export const MONTH_DATA = [${files.map(name).join(", ")}] as MonthEvents[];
`;

const target = join(dir, "index.ts");
const before = (() => {
  try {
    return readFileSync(target, "utf8");
  } catch {
    return "";
  }
})();

if (before !== content) {
  writeFileSync(target, content);
  console.log(`index.ts 갱신: ${files.join(", ")}`);
} else {
  console.log(`index.ts 변경 없음: ${files.join(", ")}`);
}
