/**
 * 콘텐츠 데이터 가공 헬퍼 — 언어 폴백, 정렬, 그룹핑 (순수 함수).
 *
 * 데이터 로딩·export 는 content.ts 담당이고 여기는 변형 로직만 둔다.
 * content.ts 가 이 파일을 그대로 re-export 하므로, 페이지는 여전히
 * `src/lib/content.ts` 에서만 가져오면 된다.
 */
import type { Member, Locale } from "./content-types";

/**
 * `base` 와 `${base}_ko` **두 칸이 모두** 문자열로 있는 객체.
 * 한 칸만 있는 타입은 여기에 대입되지 않는다 → localizedText 호출이 컴파일 에러가 된다.
 */
export type LocalizedPair<K extends string> = Record<K | `${K}_ko`, string>;

/**
 * 언어 폴백 헬퍼 — 콘텐츠 텍스트는 반드시 이 함수로 가져온다.
 * `base` 는 영문 필드명, `${base}_ko` 는 한글 필드명.
 * 현재 로케일 값 우선 → 없으면 반대 언어 → 둘 다 비었으면 null (호출부에서 항목을 건너뛴다).
 *
 * 타입이 `x` 와 `x_ko` 를 둘 다 갖고 있어야 통과한다. 예전에는 아무 객체나 받아서,
 * 타입에 `_ko` 칸이 없으면 **조용히 영문만** 돌려줬다 (지도교수 이력 기관명 버그가
 * 그렇게 지나갔다). `K` 는 `base` 에서만 추론한다 (NoInfer) — item 에서 추론하면
 * 키 전체가 K 로 잡혀 검사가 무의미해진다.
 */
export function localizedText<K extends string>(
  item: LocalizedPair<NoInfer<K>>,
  base: K,
  locale: Locale,
): string | null {
  // 타입상 두 칸이 있어도 JSON 폴백에는 칸이 빠져 있을 수 있어 런타임에도 비어 있음을 견딘다.
  const en = String(item[base] ?? "").trim();
  const ko = String(item[`${base}_ko` as const] ?? "").trim();
  const [primary, secondary] = locale === "ko" ? [ko, en] : [en, ko];
  return primary || secondary || null;
}

/**
 * 값 두 개 중 현재 언어에 맞는 것을 고른다 — Notion 매핑 계층용.
 *
 * `localizedText` 는 `title`/`title_ko` 처럼 이름 규칙이 있는 객체에서 꺼내지만,
 * Notion 은 속성명이 제각각이라 이미 꺼낸 값 두 개를 받아야 한다.
 * 폴백 규칙은 동일하다: 현재 언어 → 반대 언어 → 둘 다 비면 null.
 */
export function localized(
  primary: string | null | undefined,
  korean: string | null | undefined,
  locale: Locale,
): string | null {
  const en = (primary ?? "").trim();
  const ko = (korean ?? "").trim();
  const [first, second] = locale === "ko" ? [ko, en] : [en, ko];
  return first || second || null;
}

/**
 * 직책 표시 순서 — Notion `직책·과정` 선택지의 한국어 값 그대로.
 * 값이 비어 있거나 목록에 없는 직책은 맨 뒤로 보낸다 (화면에 "미분류" 같은 문구는 쓰지 않는다).
 * 영문 화면 라벨은 i18n 의 optionLabel("memberPosition", …) 이 담당한다.
 */
export const POSITION_ORDER = [
  "책임교수",
  "지도교수", // 옛 이름. Notion 값 전환 기간 동안 같이 인식한다 (PI_POSITIONS)
  "연구교수",
  "박사후연구원",
  "박사과정",
  "석사과정",
  "학부연구생",
  "연구원",
  "행정",
] as const;

/**
 * 책임교수(PI)를 가리키는 직책 값. 새 이름 `책임교수` 와 옛 이름 `지도교수` 를 **둘 다** 인식한다
 * (Notion 값을 바꾸는 동안 어느 쪽이든 PI 로 본다). PI 판별은 반드시 isPiPosition 을 쓴다.
 */
export const PI_POSITIONS: readonly string[] = ["책임교수", "지도교수"];

export function isPiPosition(position: string): boolean {
  return PI_POSITIONS.includes(position);
}

export function positionRank(position: string): number {
  const i = (POSITION_ORDER as readonly string[]).indexOf(position);
  return i === -1 ? POSITION_ORDER.length : i;
}

/**
 * 구성원 정렬: 직책 순 → 홈페이지 순서(비면 뒤) → 이름 가나다순.
 * 이름은 영문 화면에서도 같은 순서가 되도록 항상 한국어 이름(name_ko)으로 비교한다.
 */
export function sortMembers(list: Member[]): Member[] {
  const far = Number.MAX_SAFE_INTEGER;
  return [...list].sort(
    (a, b) =>
      positionRank(a.position) - positionRank(b.position) ||
      (a.order ?? far) - (b.order ?? far) ||
      (a.name_ko || "").localeCompare(b.name_ko || "", "ko"),
  );
}

/**
 * `position` 필드로 묶는다. 그룹 순서는 POSITION_ORDER 를 따르고, 목록에 없는
 * 직책은 맨 뒤로 간다. 그룹 안의 정렬은 호출부에서 미리 해서 넘긴다
 * (JS sort 는 안정적이라 여기서 다시 정렬해도 그 순서가 유지된다).
 * 예) 구성원: groupByPosition(sortMembers(members))
 *     졸업생: groupByPosition([...alumni].sort(졸업연도·이름순))
 */
export function groupByPosition<T extends { position: string }>(
  list: T[],
): { position: string; items: T[] }[] {
  const sorted = [...list].sort(
    (a, b) => positionRank(a.position) - positionRank(b.position),
  );
  const groups: { position: string; items: T[] }[] = [];
  for (const item of sorted) {
    const g = groups.find((x) => x.position === item.position);
    if (g) g.items.push(item);
    else groups.push({ position: item.position, items: [item] });
  }
  return groups;
}


/** 날짜 문자열(ISO) 내림차순 정렬. 뉴스·수상 목록에 쓴다. */
export function byDateDesc<T extends { date: string }>(list: T[]): T[] {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * 날짜가 있는 목록을 연도별로 묶는다. 연도 내림차순, 각 그룹 안도 날짜 내림차순.
 * 수상·특허·기타 성과 목록에서 같은 연도를 한 번만 표시할 때 쓴다.
 */
export function groupByYear<T extends { date: string }>(
  list: T[],
): { year: number; items: T[] }[] {
  const groups = new Map<number, T[]>();
  for (const item of byDateDesc(list)) {
    const year = new Date(item.date).getFullYear();
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(item);
  }
  return [...groups.entries()]
    .sort((a, b) => b[0] - a[0])
    .map(([year, items]) => ({ year, items }));
}
