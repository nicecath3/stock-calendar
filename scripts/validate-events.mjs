// src/data/events/*.json 데이터 형식을 검사해요. 하나라도 틀리면 종료 코드 1로 끝나요.
//   node scripts/validate-events.mjs              기본 검사
//   node scripts/validate-events.mjs --no-samples 예시 값(sample: true)이 남아 있어도 실패로 처리
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const dir = join(root, "src", "data", "events");
const noSamples = process.argv.includes("--no-samples");

// 허용 값은 src/types/event.ts 의 배열을 그대로 읽어서 써요 (한 곳에서만 관리)
const typesSource = readFileSync(join(root, "src", "types", "event.ts"), "utf8");
function readConstArray(name) {
  const match = typesSource.match(new RegExp(`export const ${name} = \\[([\\s\\S]*?)\\] as const`));
  if (!match) throw new Error(`src/types/event.ts 에서 ${name} 배열을 찾지 못했어요.`);
  return [...match[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}
const COUNTRIES = readConstArray("COUNTRIES");
const CATEGORIES = readConstArray("EVENT_CATEGORIES");
const VS_EXPECTATIONS = readConstArray("VS_EXPECTATIONS");

const errors = [];
const seenIds = new Map();

const isStr = (v) => typeof v === "string" && v.trim().length > 0;
const isOptStr = (v) => v === undefined || isStr(v);
const isDate = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(`${v}T00:00:00Z`));

function checkEvent(file, month, e, i) {
  const where = `${file} events[${i}]${e && e.id ? ` (${e.id})` : ""}`;
  const err = (msg) => errors.push(`${where}: ${msg}`);
  if (!e || typeof e !== "object") return err("객체가 아니에요");

  if (!isStr(e.id)) err("id 가 비어 있어요");
  else if (seenIds.has(e.id)) err(`id 가 ${seenIds.get(e.id)} 와 겹쳐요`);
  else seenIds.set(e.id, file);

  if (!isDate(e.date)) err(`date 형식이 YYYY-MM-DD 가 아니에요: ${e.date}`);
  else if (!e.date.startsWith(month)) err(`date(${e.date}) 가 이 파일의 달(${month}) 이 아니에요`);
  if (e.time !== undefined && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.time)) err(`time 형식이 HH:mm 이 아니에요: ${e.time}`);
  if (!COUNTRIES.includes(e.country)) err(`country 값이 잘못됐어요: ${e.country} (허용: ${COUNTRIES.join(", ")})`);
  if (!CATEGORIES.includes(e.category)) err(`category 값이 잘못됐어요: ${e.category} (허용: ${CATEGORIES.join(", ")})`);
  if (![1, 2, 3].includes(e.importance)) err(`importance 는 1, 2, 3 중 하나여야 해요: ${e.importance}`);
  if (!isStr(e.title)) err("title 이 비어 있어요");
  if (!isStr(e.summary)) err("summary 가 비어 있어요");
  if (typeof e.confirmed !== "boolean") err("confirmed 는 true/false 여야 해요");

  const f = e.forecast;
  if (f !== undefined) {
    if (typeof f !== "object" || f === null) err("forecast 가 객체가 아니에요");
    else {
      for (const k of ["metric", "consensus", "previous", "actual", "source"]) {
        if (!isOptStr(f[k])) err(`forecast.${k} 는 비어 있지 않은 문자열이어야 해요`);
      }
      if (f.asOf !== undefined && !isDate(f.asOf)) err(`forecast.asOf 형식이 YYYY-MM-DD 가 아니에요: ${f.asOf}`);
      if (f.probabilities !== undefined) {
        if (!Array.isArray(f.probabilities) || f.probabilities.length === 0) err("forecast.probabilities 는 비어 있지 않은 배열이어야 해요");
        else
          f.probabilities.forEach((p, j) => {
            if (!isStr(p?.label)) err(`forecast.probabilities[${j}].label 이 비어 있어요`);
            if (typeof p?.percent !== "number" || p.percent < 0 || p.percent > 100) err(`forecast.probabilities[${j}].percent 는 0~100 숫자여야 해요`);
          });
      }
      if (f.sample !== undefined && typeof f.sample !== "boolean") err("forecast.sample 은 true/false 여야 해요");
      if (noSamples && f.sample) err("forecast 에 예시 값(sample: true)이 남아 있어요");
    }
  }

  const r = e.result;
  if (r !== undefined) {
    if (typeof r !== "object" || r === null) err("result 가 객체가 아니에요");
    else {
      if (!isStr(r.headline)) err("result.headline 이 비어 있어요");
      if (r.vsExpectation !== undefined && !VS_EXPECTATIONS.includes(r.vsExpectation)) err(`result.vsExpectation 값이 잘못됐어요: ${r.vsExpectation}`);
      if (!isOptStr(r.marketReaction)) err("result.marketReaction 은 비어 있지 않은 문자열이어야 해요");
      if (r.sample !== undefined && typeof r.sample !== "boolean") err("result.sample 은 true/false 여야 해요");
      if (noSamples && r.sample) err("result 에 예시 값(sample: true)이 남아 있어요");
    }
  }
}

const files = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .sort();

for (const file of files) {
  if (!/^\d{4}-\d{2}\.json$/.test(file)) {
    errors.push(`${file}: 파일 이름은 YYYY-MM.json 이어야 해요`);
    continue;
  }
  let data;
  try {
    data = JSON.parse(readFileSync(join(dir, file), "utf8"));
  } catch (e) {
    errors.push(`${file}: JSON 문법 오류 (${e.message})`);
    continue;
  }
  const month = file.replace(".json", "");
  if (data.month !== month) errors.push(`${file}: month 값(${data.month}) 이 파일 이름과 달라요`);
  if (data.updatedAt !== null && (typeof data.updatedAt !== "string" || Number.isNaN(Date.parse(data.updatedAt)))) {
    errors.push(`${file}: updatedAt 이 ISO 날짜 형식이 아니에요: ${data.updatedAt}`);
  }
  if (!Array.isArray(data.events)) {
    errors.push(`${file}: events 가 배열이 아니에요`);
    continue;
  }
  data.events.forEach((e, i) => checkEvent(file, month, e, i));
}

if (errors.length > 0) {
  console.error(`데이터 검사 실패 (${errors.length}건)`);
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}
console.log(`데이터 검사 통과: ${files.join(", ")} (일정 ${seenIds.size}개)`);
