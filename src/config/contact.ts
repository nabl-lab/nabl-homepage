/**
 * 연락처 페이지(/contact)의 고정 값 — 지도 검색어와 학교 안내 페이지 주소.
 * 화면 문구는 i18n 사전(contact.*), 교통편 본문은 Notion 「페이지 문구」 DB(contact.* Key)에 있다.
 * 지도는 API 키가 필요 없는 공개 검색 주소만 쓴다 (계정 고유 값 없음).
 */

/** 지도 3종(구글 임베드·네이버·카카오)에 같이 쓰는 검색어. */
export const MAP_QUERY = "고려대학교 세종캠퍼스 산학협력관";

const q = encodeURIComponent(MAP_QUERY);

export const MAP_LINKS = {
  /** iframe 용 (키 없는 embed 방식). */
  googleEmbed: `https://maps.google.com/maps?q=${q}&output=embed`,
  naver: `https://map.naver.com/p/search/${q}`,
  kakao: `https://map.kakao.com/?q=${q}`,
} as const;

/** 고려대학교 세종캠퍼스 안내 페이지. */
export const CAMPUS_LINKS = {
  /** 학교 셔틀버스 안내 */
  shuttle: "https://sejong.korea.ac.kr/koreaSejong/7803/subview.do",
  /** 오시는 길 */
  directions: "https://sejong.korea.ac.kr/koreaSejong/7804/subview.do",
} as const;

/**
 * 「오시는 길」 블록 순서. key = Notion 「페이지 문구」 Key, label = 블록 제목 ui 키.
 * Notion 문구가 비었거나 Publish 가 꺼진 블록은 화면에서 블록째 빠진다.
 */
export const TRANSIT_BLOCKS = [
  { key: "contact.transit.train", label: "contact.label.train" },
  { key: "contact.transit.shuttle", label: "contact.label.shuttle", link: CAMPUS_LINKS.shuttle },
  { key: "contact.transit.bus", label: "contact.label.bus" },
  { key: "contact.transit.taxi", label: "contact.label.taxi" },
] as const;
