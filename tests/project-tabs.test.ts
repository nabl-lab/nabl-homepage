/**
 * 연구과제 탭 규칙 단위 테스트 (lib/project-tabs.ts).
 *
 * 실행: npm test
 */
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import {
  LEGACY_TAB_HASHES,
  PROJECT_TABS,
  projectTab,
  projectsByTab,
  checkProjectCategories,
} from "../src/lib/project-tabs.ts";
import type { ResearchProject } from "../src/lib/content-types.ts";

const BUILD = "2026-11-26";
const proj = (p: Partial<ResearchProject>): ResearchProject => ({
  id: "id",
  title: "T",
  title_ko: "",
  startDate: "2020-01-01",
  endDate: "2021-12-31",
  status: "Completed",
  category: "국가연구과제",
  funder: "",
  funder_ko: "",
  description: "",
  description_ko: "",
  slug: "",
  featured: false,
  grantNumber: "",
  publicationIds: [],
  ...p,
});
const ONGOING = { status: "Ongoing", endDate: "2028-02-29" };

let warnings: string[] = [];
const realWarn = console.warn;
beforeEach(() => {
  warnings = [];
  console.warn = (msg?: unknown) => void warnings.push(String(msg));
});
afterEach(() => {
  console.warn = realWarn;
});

test("국가연구과제: 진행 중이면 국가 탭, 종료면 완료국가과제 탭", () => {
  assert.equal(projectTab(proj(ONGOING), BUILD), "national");
  assert.equal(projectTab(proj({}), BUILD), "national-completed");
  // 종료일이 비어 있으면 진행 중으로 본다 (isOngoing 규칙)
  assert.equal(projectTab(proj({ endDate: null, status: "" }), BUILD), "national");
});

test("기타과제는 진행·종료 무관하게 기타과제 탭", () => {
  assert.equal(projectTab(proj({ category: "기타과제" }), BUILD), "other");
  assert.equal(projectTab(proj({ category: "기타과제", ...ONGOING }), BUILD), "other");
});

test("Category 가 비었거나 모르는 값이면 기타과제 탭 (진행 중이어도)", () => {
  assert.equal(projectTab(proj({ category: "" }), BUILD), "other");
  assert.equal(projectTab(proj({ category: "국가과제", ...ONGOING }), BUILD), "other");
});

test("예전 해시는 새 탭으로 연결된다", () => {
  assert.deepEqual(LEGACY_TAB_HASHES, { internal: "other", completed: "national-completed" });
  for (const target of Object.values(LEGACY_TAB_HASHES)) assert.ok((PROJECT_TABS as readonly string[]).includes(target));
});

test("탭 순서와 탭 안 정렬: 진행 중 먼저, 시작일 늦은 순", () => {
  assert.deepEqual([...PROJECT_TABS], ["national", "national-completed", "other"]);
  const list = [
    proj({ id: "old", startDate: "2018-03-01" }),
    proj({ id: "new", startDate: "2022-03-01" }),
    proj({ id: "x-old", category: "기타과제", startDate: "2019-01-01" }),
    proj({ id: "x-live", category: "기타과제", ...ONGOING, startDate: "2015-01-01" }),
    proj({ id: "live", ...ONGOING, startDate: "2024-01-01" }),
  ];
  const tabs = projectsByTab(list, BUILD, "ko");
  assert.deepEqual(tabs.national.map((p) => p.id), ["live"]);
  assert.deepEqual(tabs["national-completed"].map((p) => p.id), ["new", "old"]);
  assert.deepEqual(tabs.other.map((p) => p.id), ["x-live", "x-old"]);
});

test("Category 경고: 빈 값·모르는 값만", () => {
  checkProjectCategories([
    proj({ title_ko: "정상" }),
    proj({ title_ko: "기타", category: "기타과제" }),
    proj({ title_ko: "빈칸", category: "" }),
    proj({ title_ko: "오타", category: "국가과제" }),
  ]);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2건 → 기타과제 탭/);
  assert.match(warnings[0], /빈칸, 오타 \("국가과제"\)/);
});

test("정상 데이터면 경고 없음", () => {
  checkProjectCategories([proj({}), proj({ category: "기타과제" })]);
  assert.deepEqual(warnings, []);
});
