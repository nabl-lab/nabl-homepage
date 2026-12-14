/**
 * 관련 기관 페이지(/about/related)의 묶음 규칙.
 *
 *   구분 순서 : 연구센터 → 대학·학과 → 기업 → 학회 → 기타 (RELATED_CATEGORY 순). 0건 구분은 없다.
 *   구분 안   : Order 오름차순(비면 뒤) → 이름순
 *   Category 가 비었거나 모르는 값 → "기타" + 빌드 경고 (checkRelatedCategories)
 *   구분이 하나뿐이면 화면이 소제목을 숨긴다 (페이지 쪽 판단).
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { RelatedOrg } from "./related-types";
import { RELATED_CATEGORY } from "./notion/schema-related.ts";

export type RelatedCategory = (typeof RELATED_CATEGORY)[number];

const FALLBACK: RelatedCategory = "기타";
const isKnown = (c: string): c is RelatedCategory =>
  (RELATED_CATEGORY as readonly string[]).includes(c);

function byOrderThenName(a: RelatedOrg, b: RelatedOrg): number {
  const far = Number.MAX_SAFE_INTEGER;
  return (
    (a.order ?? far) - (b.order ?? far) ||
    (a.name || a.name_ko).localeCompare(b.name || b.name_ko, "en")
  );
}

/** 구분별 묶음 (빈 구분 없음). */
export function relatedGroups(
  list: RelatedOrg[],
): { category: RelatedCategory; items: RelatedOrg[] }[] {
  return RELATED_CATEGORY.map((category) => ({
    category,
    items: list
      .filter((x) => (isKnown(x.category) ? x.category : FALLBACK) === category)
      .sort(byOrderThenName),
  })).filter((g) => g.items.length > 0);
}

/** Category 점검 — **경고만 하고 빌드는 멈추지 않는다.** */
export function checkRelatedCategories(list: RelatedOrg[]): void {
  const odd = list.filter((x) => !isKnown(x.category));
  if (odd.length === 0) return;
  console.warn(
    `[warn] relatedOrgs: Category 가 비었거나 선택지에 없는 기관 ${odd.length}건 → "기타" 로 표시됩니다: ` +
      odd.map((x) => x.name_ko || x.name).join(", "),
  );
}
