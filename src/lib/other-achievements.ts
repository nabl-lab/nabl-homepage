/**
 * 기타 성과 페이지(/achievements/etc)의 섹션 규칙.
 *
 *   섹션 순서 : 기술이전 → 초청강연 → 저서 → 언론보도 → 기타 (OTHER_CATEGORY 순)
 *   0건 섹션  : 제목까지 숨긴다 (돌려주지 않는다). 전부 0건이면 화면이 "준비 중" 을 보인다.
 *   섹션 안   : Date 내림차순 → Order 오름차순(비면 뒤)
 *   Category 가 비었거나 모르는 값 → "기타" 섹션 + 빌드 경고 (checkOtherCategories)
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { EtcItem } from "./work-types";
import { OTHER_CATEGORY } from "./notion/schema-other.ts";

export type OtherCategory = (typeof OTHER_CATEGORY)[number];

/** 섹션 제목의 ui 키. */
export const OTHER_SECTION_KEY = {
  기술이전: "etc.section.techTransfer",
  초청강연: "etc.section.talks",
  저서: "etc.section.books",
  언론보도: "etc.section.media",
  기타: "etc.section.others",
} as const satisfies Record<OtherCategory, string>;

const FALLBACK: OtherCategory = "기타";
const isKnown = (c: string): c is OtherCategory =>
  (OTHER_CATEGORY as readonly string[]).includes(c);

function byDateThenOrder(a: EtcItem, b: EtcItem): number {
  const far = Number.MAX_SAFE_INTEGER;
  return b.date.localeCompare(a.date) || (a.order ?? far) - (b.order ?? far);
}

/** 섹션 목록 (빈 섹션 없음). */
export function otherSections(
  list: EtcItem[],
): { category: OtherCategory; items: EtcItem[] }[] {
  return OTHER_CATEGORY.map((category) => ({
    category,
    items: list
      .filter((x) => (isKnown(x.category) ? x.category : FALLBACK) === category)
      .sort(byDateThenOrder),
  })).filter((g) => g.items.length > 0);
}

/** "2024-12-31" → "2024.12". 형식이 다르면 빈 문자열. */
export function yearMonth(iso: string): string {
  const m = /^(\d{4})-(\d{2})/.exec(iso);
  return m ? `${m[1]}.${m[2]}` : "";
}

/** Category 점검 — **경고만 하고 빌드는 멈추지 않는다.** */
export function checkOtherCategories(list: EtcItem[]): void {
  const odd = list.filter((x) => !isKnown(x.category));
  if (odd.length === 0) return;
  console.warn(
    `[warn] otherAchievements: Category 가 비었거나 선택지에 없는 항목 ${odd.length}건 → ` +
      `기타 섹션에 표시됩니다. Notion 에서 Category(${OTHER_CATEGORY.join(" / ")})를 골라 주세요: ` +
      odd.map((x) => `${x.title_ko || x.title}${x.category ? ` ("${x.category}")` : ""}`).join(", "),
  );
}
