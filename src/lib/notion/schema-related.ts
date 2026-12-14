/**
 * Notion 속성명 — **관련 기관 (Related Organizations)**. /about/related 의 데이터.
 *
 * 같은 축의 다른 파일: schema-people.ts, schema-work.ts, schema-news.ts, schema-other.ts.
 */
export const P_RELATED = {
  name: "Name",
  nameKo: "Name_ko",
  /** select. 구분 소제목 — 값은 RELATED_CATEGORY. */
  category: "Category",
  description: "Description",
  descriptionKo: "Description_ko",
  /** url. 외부 링크 (새 탭). */
  website: "Website_url",
  /** files. 선택. prebuild 가 public/notion/ 으로 내려받는다 (scripts/fetch-notion-assets.mjs). */
  logo: "Logo",
  /** number. 오름차순. */
  order: "Order",
  publish: "Publish",
} as const;

/**
 * `Category` 선택지 값 — **이 순서가 화면 소제목 순서다.**
 * 소제목 라벨: 한국어는 값 그대로, 영어는 i18n/options.ts 의 relatedCategory.
 */
export const RELATED_CATEGORY = ["연구센터", "대학·학과", "기업", "학회", "기타"] as const;
