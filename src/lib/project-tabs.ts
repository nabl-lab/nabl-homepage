/**
 * 연구과제 목록의 탭 3개 — 어느 과제가 어느 탭에 들어가는지 정하는 규칙.
 *
 *   국가연구과제(기본) `#national`           : Category = 국가연구과제 이면서 진행 중
 *   완료국가과제       `#national-completed` : Category = 국가연구과제 이면서 종료
 *   기타과제           `#other`              : Category = 기타과제 전체 (진행·종료 무관)
 *                                             + Category 가 비었거나 모르는 값 (빌드 경고)
 *
 * "진행 중" 판정은 projects.ts 의 isOngoing 이다. Notion 수식 `Sort_group`
 * (0 = 진행, 1 = 종료)과 같은 뜻이지만 수식 값은 쓰지 않는다 (projects.ts 머리말 참고).
 * 각 탭 안의 정렬은 sortProjects 그대로다. 모든 과제는 반드시 한 탭에 들어간다.
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { ResearchProject } from "./content-types";
import { isOngoing, sortProjects } from "./projects.ts";
import { PROJECT_CATEGORY } from "./notion/schema-work.ts";

/** 탭 순서 = 화면 순서. id 는 URL 해시(#national …)로도 쓴다. 첫 탭이 기본 선택이다. */
export const PROJECT_TABS = ["national", "national-completed", "other"] as const;
export type ProjectTab = (typeof PROJECT_TABS)[number];

/**
 * 예전 탭 해시 → 지금 탭. 공유된 옛 링크(#internal, #completed)도 맞는 탭을 연다.
 * 화면(project-tabs.astro)이 이 목록으로 보이지 않는 앵커를 만든다.
 */
export const LEGACY_TAB_HASHES: Record<string, ProjectTab> = {
  internal: "other",
  completed: "national-completed",
};

const KNOWN = new Set<string>(Object.values(PROJECT_CATEGORY));

/** 과제가 들어갈 탭. */
export function projectTab(p: ResearchProject, buildDate: string): ProjectTab {
  if (p.category === PROJECT_CATEGORY.national) {
    return isOngoing(p, buildDate) ? "national" : "national-completed";
  }
  // 기타과제, 그리고 비었거나 모르는 값 — 사라지지 않게 기타과제 탭에 둔다.
  return "other";
}

/** 탭별 과제 목록. 각 탭 안은 sortProjects 정렬 (진행 중 먼저, 시작일 늦은 순). */
export function projectsByTab(
  list: ResearchProject[],
  buildDate: string,
  lang: "en" | "ko",
): Record<ProjectTab, ResearchProject[]> {
  const sorted = sortProjects(list, buildDate, lang);
  const out: Record<ProjectTab, ResearchProject[]> = {
    national: [],
    "national-completed": [],
    other: [],
  };
  for (const p of sorted) out[projectTab(p, buildDate)].push(p);
  return out;
}

/**
 * Category 점검 — **경고만 하고 빌드는 멈추지 않는다.**
 * 비었거나 선택지에 없는 값 → 기타과제 탭에 나온다.
 */
export function checkProjectCategories(list: ResearchProject[]): void {
  const label = (p: ResearchProject) => p.title_ko || p.title;
  const unknown = list.filter((p) => !KNOWN.has(p.category));
  if (unknown.length > 0) {
    console.warn(
      `[warn] projects: Category 가 비었거나 선택지에 없는 과제 ${unknown.length}건 → 기타과제 탭에 표시됩니다. ` +
        `Notion 에서 Category(${[...KNOWN].join(" / ")})를 골라 주세요: ` +
        unknown.map((p) => `${label(p)}${p.category ? ` ("${p.category}")` : ""}`).join(", "),
    );
  }
}
