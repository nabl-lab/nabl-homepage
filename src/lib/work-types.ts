/**
 * 콘텐츠 데이터 형식 — **과제·성과** (논문, 특허, 수상, 기타 성과, 연구 과제).
 * 연구 분야는 relation 이 붙어 research-types.ts 로 따로 뺐다.
 *
 * 같은 축의 다른 파일: people-types.ts(사람), research-types.ts(연구 분야),
 * news-types.ts(소식·자료).
 * 페이지·컴포넌트는 이 파일을 직접 import 하지 않고 content.ts 에서 타입을 가져온다.
 */

/**
 * 연구 항목 (Notion Research). 한 DB 안에서 `Category` 로 두 역할을 나눈다.
 *  - Scope : 연구 범위 소개문 (여러 건이면 Order 순으로 모두 표시)
 *  - Theme : 세부 연구주제 카드
 */
export interface ResearchProject {
  id: string;
  title: string;
  title_ko: string;
  /**
   * 기간은 **미리 문자열로 만들지 않는다.** "진행 중"/"Present" 처럼 언어에 따라
   * 달라지는 표현이 들어가므로 화면에서 formatPeriod(lib/projects.ts) 로 만든다.
   */
  startDate: string | null;
  endDate: string | null;
  /** Notion `Status` 값 그대로 (Planned | Ongoing | Completed). 진행 중 판정에 쓴다. */
  status: string;
  /** Notion `Category` 값 그대로 (국가연구과제 | 기타과제). 탭을 가른다. */
  category: string;
  funder: string;
  funder_ko: string;
  description: string;
  description_ko: string;
  /** 비어 있을 수 있다. 있을 때만 상세 페이지를 만든다 (코드가 임의로 만들지 않는다). */
  slug: string;
  /** 대표 과제 표시. 지금은 쓰는 화면이 없고 값만 담아 둔다. */
  featured: boolean;
  /** 내부용(과제 번호). **화면에 표시하지 않는다.** 나중에 쓸 수 있게 담아만 둔다. */
  grantNumber: string;
  /** 이 과제를 사사한 논문의 Notion 페이지 id. **화면에 표시하지 않는다.** */
  publicationIds: string[];
}

export interface Publication {
  id: string;
  title: string;
  title_ko: string;
  authors: string;
  venue: string;
  venue_ko: string;
  /**
   * 화면의 연도 그룹에 쓰는 값. Published_date 의 연도 → Year 숫자 순으로 정한다.
   * 둘 다 없으면 **null = "연도 미상"** 이다 (0 을 쓰면 실제 연도처럼 정렬돼 섞인다).
   */
  year: number | null;
  /** 게재일(ISO). 같은 연도 안의 정렬 기준. 없으면 그 연도 뒤로 밀린다. */
  publishedDate: string | null;
  /**
   * Notion `Type` 값 그대로 (International | Domestic | Conference | Book | Patent).
   * 유니온으로 좁히지 않는다 — Notion 에서 선택지가 추가돼도 빌드가 죽지 않게 하고,
   * 라벨은 optionLabel("publicationType", …) 이 없으면 원문을 그대로 보여준다.
   */
  category: string;
  link: string;
  featured?: boolean; // true 인 것만 PI 페이지 "대표 논문" 에 노출
  /** 내부용(사사 여부). **화면에 표시하지 않는다.** 나중에 쓸 수 있게 담아만 둔다. */
  personalGrant: boolean;
  /** 사사 과제(Projects) 의 Notion 페이지 id. **화면에 표시하지 않는다.** */
  fundingProjectIds: string[];
}

export interface Patent {
  id: string;
  title: string;
  title_ko: string;
  /** 화면에 찍는 번호. 등록번호가 있으면 등록번호, 없으면 출원번호. */
  number: string;
  /** 연도 그룹용 날짜. 등록일이 있으면 등록일, 없으면 출원일. */
  date: string;
  /**
   * Notion `Status` 값 그대로 (Filed | Published | Registered | Transferred | Expired).
   * 라벨은 optionLabel("patentStatus", …). 모르는 값은 원문을 그대로 보여준다.
   *
   * 주의: 등록/출원 구분에는 **쓰지 않는다.** 선택지 철자에 의존하면 Notion 에서
   * 값이 하나 바뀌는 순간 조용히 틀린 목록이 나오기 때문이다.
   * 구분은 registrationNumber / registrationDate 유무로 판단한다 (src/lib/patents.ts).
   */
  status: string;
  /** 등록번호. 등록/출원 구분의 근거 중 하나. */
  registrationNumber: string;
  /** 등록일(ISO). 등록/출원 구분의 근거 중 하나. */
  registrationDate: string | null;
  /** Notion `Country` 값 그대로 (KR | US | EP | PCT | …). 목록의 국가 배지에 쓴다. */
  country: string;
  inventors: string;
}

export interface Award {
  id: string;
  title: string;
  title_ko: string;
  recipient: string;
  recipient_ko: string;
  /**
   * 수상자 구성원의 Notion 페이지 id (`Recipient` relation 그대로).
   * 지도교수 페이지가 "지도교수가 수상자인 행" 만 고르는 데 쓴다 (lib/person.ts 의 awardsOf).
   */
  recipientIds: string[];
  organization: string;
  organization_ko: string;
  date: string;
  year: number;
}

/**
 * 기타 성과 (기술이전·초청강연·저서·언론보도·기타) — Notion 「기타 성과」 DB.
 * 내부용 칸(거래 유형·계약 기간·메모·관련 특허)은 일부러 담지 않는다 (map-other.ts).
 */
export interface EtcItem {
  id: string;
  title: string;
  title_ko: string;
  /** Notion `Category` 값 그대로 (기술이전 / 초청강연 / 저서 / 언론보도 / 기타). */
  category: string;
  /** YYYY-MM-DD. 화면에는 YYYY.MM. */
  date: string;
  organization: string;
  organization_ko: string;
  /** 특허 / 노하우 (기술이전만). 비면 태그 없음. */
  techType: string;
  /** 같은 날짜일 때 순서. 비면 뒤로. */
  order: number | null;
}
