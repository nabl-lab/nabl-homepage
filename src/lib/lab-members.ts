/**
 * 랩 연구원 페이지(/members)에 누가, 어느 섹션에 나오는지 정하는 규칙.
 *
 *   대상 : 현재 구성원(구성원 상태 = 재직·재학 / 휴학 / 수료 — lib/members.ts)
 *          중에서 `직책·과정` 이 책임교수·행정이 **아닌** 사람.
 *          (`홈페이지 공개` 가 꺼진 행은 Notion 조회 단계에서 이미 빠져 있다)
 *   책임교수 → /members/pi,  졸업생 → /members/alumni 에만 나온다.
 *
 * 섹션은 LAB_SECTIONS 순서이고, **사람이 0명인 섹션은 돌려주지 않는다**(제목까지 숨김).
 * 섹션 목록은 직책 값 기준이라, Notion 에 새 사람이 공개되면 다음 빌드에 저절로 나온다.
 * `직책·과정` 이 비었거나 목록에 없는 값이면 맨 아래 "연구원" 섹션에 넣는다
 * (빌드 경고는 checkLabPositions — content.ts 에서 한 번만 부른다).
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { Member } from "./content-types";
import { isPiPosition } from "./content-helpers.ts";

/** 섹션 순서 = 화면 순서. position 은 Notion `직책·과정` 값, key 는 섹션 제목의 ui 키. */
export const LAB_SECTIONS = [
  { position: "연구교수", key: "members.section.researchProfessor" },
  { position: "박사후연구원", key: "members.section.postdoc" },
  { position: "박사과정", key: "members.section.phd" },
  { position: "석사과정", key: "members.section.ms" },
  { position: "학부연구생", key: "members.section.undergrad" },
  { position: "연구원", key: "members.section.researcher" },
] as const;

export type LabSection = (typeof LAB_SECTIONS)[number];

/** 랩 연구원 페이지에 넣지 않는 직책 (책임교수는 isPiPosition 으로 따로 본다). */
const EXCLUDED = new Set(["행정"]);
/** 직책이 비었거나 모르는 값일 때 들어가는 섹션. */
const FALLBACK = "연구원";
const KNOWN = new Set<string>(LAB_SECTIONS.map((s) => s.position));

export const isLabMember = (m: Member): boolean =>
  !isPiPosition(m.position) && !EXCLUDED.has(m.position);

/** 섹션 안 정렬: 홈페이지 순서 오름차순(비면 뒤) → 한국어 이름 가나다순. */
function byOrderThenName(a: Member, b: Member): number {
  const far = Number.MAX_SAFE_INTEGER;
  return (
    (a.order ?? far) - (b.order ?? far) ||
    (a.name_ko || a.name).localeCompare(b.name_ko || b.name, "ko")
  );
}

/** 현재 구성원 목록 → 섹션 목록 (빈 섹션 없음). */
export function labMemberSections(
  current: Member[],
): { section: LabSection; items: Member[] }[] {
  const lab = current.filter(isLabMember);
  return LAB_SECTIONS.map((section) => ({
    section,
    items: lab
      .filter((m) => (KNOWN.has(m.position) ? m.position : FALLBACK) === section.position)
      .sort(byOrderThenName),
  })).filter((g) => g.items.length > 0);
}

/** 직책 점검 — **경고만 하고 빌드는 멈추지 않는다.** 그런 사람은 "연구원" 섹션에 나온다. */
export function checkLabPositions(current: Member[]): void {
  const odd = current.filter(isLabMember).filter((m) => !KNOWN.has(m.position));
  if (odd.length === 0) return;
  console.warn(
    `[warn] members: 직책·과정이 비었거나 선택지에 없는 구성원 ${odd.length}명 → ` +
      `랩 연구원 페이지의 "연구원" 섹션에 표시됩니다. Notion 에서 직책·과정을 골라 주세요: ` +
      odd.map((m) => `${m.name_ko || m.name}${m.position ? ` ("${m.position}")` : ""}`).join(", "),
  );
}
