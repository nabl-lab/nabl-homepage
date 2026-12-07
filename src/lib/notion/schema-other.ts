/**
 * Notion 속성명 — **기타 성과 (Other Achievements)**. /achievements/etc 의 데이터.
 *
 * 홈페이지가 읽는 칸만 여기 적는다. 아래 칸은 **내부용이라 코드가 읽지 않는다**
 * (여기 적지도 않는다 — 읽지 않아야 빌드 결과 어디에도 남지 않는다):
 *   Transfer_type(거래 유형), Contract_period(계약 기간), Note(메모), Related_patents(관련 특허)
 *
 * 같은 축의 다른 파일: schema-people.ts, schema-work.ts, schema-news.ts, schema-content.ts.
 */
export const P_OTHER = {
  title: "Title",
  titleKo: "Title_ko",
  /** select. 섹션 구분 — 값은 OTHER_CATEGORY. */
  category: "Category",
  date: "Date",
  /** 기술이전은 수요기업. 영문이 비면 화면이 한글로 폴백한다. */
  organization: "Organization",
  organizationKo: "Organization_ko",
  /** select: 특허 / 노하우. 기술이전에만 있고, 작은 태그로 보인다. */
  techType: "Tech_type",
  /** number. 같은 날짜일 때 순서. */
  order: "Order",
  publish: "Publish",
} as const;

/**
 * `Category` 선택지 값 — **이 순서가 화면 섹션 순서다.**
 * 섹션 제목(KO/EN)은 i18n 의 `etc.section.*`(lib/other-achievements.ts 가 연결).
 */
export const OTHER_CATEGORY = ["기술이전", "초청강연", "저서", "언론보도", "기타"] as const;
