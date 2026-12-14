/**
 * 관련 기관 (/about/related) — Notion 「관련 기관 (Related Organizations)」 DB 한 행.
 * 언어 짝은 영문 = 접두어 없는 칸, 한글 = `_ko` (11번 규칙).
 */
export interface RelatedOrg {
  id: string;
  name: string;
  name_ko: string;
  /** Notion `Category` 값 그대로 (연구센터 / 대학·학과 / 기업 / 학회 / 기타). */
  category: string;
  description: string;
  description_ko: string;
  /** 외부 링크. 비면 버튼을 그리지 않는다. */
  website: string;
  /** 내려받은 로고 경로 (/notion/relatedOrgs/…). 없으면 undefined → 로고 자리를 그리지 않는다. */
  logo?: string;
  order: number | null;
}
