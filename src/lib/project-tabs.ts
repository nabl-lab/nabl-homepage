/**
 * 연구과제 목록의 탭 3개 — 어느 과제가 어느 탭에 들어가는지 정하는 규칙.
 *
 *   국가연구과제(기본) : Category = 국가연구과제 이면서 진행 중
 *   교내과제           : Category = 교내과제 전체 (진행·종료 무관)
 *   완료과제           : Category ∈ {국가연구과제, 산학·기타} 이면서 종료
 *                        + Category 가 비었거나 모르는 값인 과제 (빌드 경고)
 *
 * "진행 중" 판정은 projects.ts 의 isOngoing 이다. Notion 수식 `Sort_group`
 * (0 = 진행, 1 = 종료)과 같은 뜻이지만 수식 값은 쓰지 않는다 (projects.ts 머리말 참고).
 * 각 탭 안의 정렬은 sortProjects 그대로다.
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { ResearchProject } from "./content-types";
import { isOngoing, sortProjects } from "./projects.ts";
import { PROJECT_CATEGORY } from "./notion/schema-work.ts";

/** 탭 순서 = 화면 순서. id 는 URL 해시(#national …)로도 쓴다. 첫 탭이 기본 선택이다. */
export const PROJECT_TABS = ["national", "internal", "completed"] as const;
export type ProjectTab = (typeof PROJECT_TABS)[number];

const KNOWN = new Set<string>(Object.values(PROJECT_CATEGORY));

/**
 * 과제가 들어갈 탭. 어느 탭에도 넣지 않으면 null.
 * null 이 되는 경우는 하나뿐이다 — 진행 중인 `산학·기타` 과제 (지시서의 세 탭 정의 밖).
 * 그때는 checkProjectCategories 가 경고한다.
 */
export function projectTab(p: ResearchProject, buildDate: string): ProjectTab | null {
  const ongoing = isOngoing(p, buildDate);
  switch (p.category) {
    case PROJECT_CATEGORY.national:
      return ongoing ? "national" : "completed";
    case PROJECT_CATEGORY.internal:
      return "internal";
    case PROJECT_CATEGORY.industry:
      return ongoing ? null : "completed";
    default:
      // 비었거나 모르는 값 — 사라지지 않게 완료과제 탭에 둔다.
      return "completed";
  }
}

/** 탭별 과제 목록. 각 탭 안은 sortProjects 정렬 (진행 중 먼저, 시작일 늦은 순). */
export function projectsByTab(
  list: ResearchProject[],
  buildDate: string,
  lang: "en" | "ko",
): Record<ProjectTab, ResearchProject[]> {
  const sorted = sortProjects(list, buildDate, lang);
  const out: Record<ProjectTab, ResearchProject[]> = { national: [], internal: [], completed: [] };
  for (const p of sorted) {
    const tab = projectTab(p, buildDate);
    if (tab) out[tab].push(p);
  }
  return out;
}

/**
 * Category 점검 — **경고만 하고 빌드는 멈추지 않는다.**
 *  - 비었거나 선택지에 없는 값 → 완료과제 탭에 나온다
 *  - 진행 중인 산학·기타 → 어느 탭에도 나오지 않는다
 */
export function checkProjectCategories(list: ResearchProject[], buildDate: string): void {
  const label = (p: ResearchProject) => p.title_ko || p.title;
  const unknown = list.filter((p) => !KNOWN.has(p.category));
  if (unknown.length > 0) {
    console.warn(
      `[warn] projects: Category 가 비었거나 선택지에 없는 과제 ${unknown.length}건 → 완료과제 탭에 표시됩니다. ` +
        `Notion 에서 Category(${[...KNOWN].join(" / ")})를 골라 주세요: ` +
        unknown.map((p) => `${label(p)}${p.category ? ` ("${p.category}")` : ""}`).join(", "),
    );
  }
  const hidden = list.filter((p) => projectTab(p, buildDate) === null);
  if (hidden.length > 0) {
    console.warn(
      `[warn] projects: 진행 중인 "${PROJECT_CATEGORY.industry}" 과제 ${hidden.length}건은 어느 탭에도 나오지 않습니다 ` +
        `(탭은 국가연구과제·교내과제·완료과제뿐): ` +
        hidden.map(label).join(", "),
    );
  }
}
