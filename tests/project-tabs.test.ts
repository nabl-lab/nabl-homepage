/**
 * 연구과제 탭 규칙 단위 테스트 (lib/project-tabs.ts).
 *
 * 실행: npm test
 */
import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { projectTab, projectsByTab, checkProjectCategories } from "../src/lib/project-tabs.ts";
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

test("국가연구과제: 진행 중이면 국가 탭, 종료면 완료 탭", () => {
  assert.equal(projectTab(proj(ONGOING), BUILD), "national");
  assert.equal(projectTab(proj({}), BUILD), "completed");
  // 종료일이 비어 있으면 진행 중으로 본다 (isOngoing 규칙)
  assert.equal(projectTab(proj({ endDate: null, status: "" }), BUILD), "national");
});

test("교내과제는 진행·종료 무관하게 교내 탭", () => {
  assert.equal(projectTab(proj({ category: "교내과제" }), BUILD), "internal");
  assert.equal(projectTab(proj({ category: "교내과제", ...ONGOING }), BUILD), "internal");
});

test("산학·기타: 진행 중이면 국가연구과제 탭, 종료면 완료 탭", () => {
  assert.equal(projectTab(proj({ category: "산학·기타" }), BUILD), "completed");
  assert.equal(projectTab(proj({ category: "산학·기타", ...ONGOING }), BUILD), "national");
});

test("Category 가 비었거나 모르는 값이면 완료 탭 (진행 중이어도)", () => {
  assert.equal(projectTab(proj({ category: "" }), BUILD), "completed");
  assert.equal(projectTab(proj({ category: "국가과제", ...ONGOING }), BUILD), "completed");
});

test("탭 안 정렬은 기존 규칙: 진행 중 먼저, 시작일 늦은 순", () => {
  const list = [
    proj({ id: "old", startDate: "2018-03-01" }),
    proj({ id: "new", startDate: "2022-03-01" }),
    proj({ id: "x", category: "교내과제", startDate: "2019-01-01" }),
    proj({ id: "live", ...ONGOING, startDate: "2024-01-01" }),
    proj({ id: "ind", category: "산학·기타", ...ONGOING, startDate: "2025-01-01" }),
  ];
  const tabs = projectsByTab(list, BUILD, "ko");
  assert.deepEqual(tabs.national.map((p) => p.id), ["ind", "live"]);
  assert.deepEqual(tabs.internal.map((p) => p.id), ["x"]);
  assert.deepEqual(tabs.completed.map((p) => p.id), ["new", "old"]);
});

test("Category 경고: 빈 값·모르는 값만 (진행 중 산학·기타는 경고 없음)", () => {
  checkProjectCategories([
    proj({ title_ko: "정상" }),
    proj({ title_ko: "빈칸", category: "" }),
    proj({ title_ko: "오타", category: "국가과제" }),
    proj({ title_ko: "산학진행", category: "산학·기타", ...ONGOING }),
  ]);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2건 → 완료과제 탭/);
  assert.match(warnings[0], /빈칸, 오타 \("국가과제"\)/);
});

test("정상 데이터면 경고 없음", () => {
  checkProjectCategories([proj({}), proj({ category: "교내과제" })]);
  assert.deepEqual(warnings, []);
});
