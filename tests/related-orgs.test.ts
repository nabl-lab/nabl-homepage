/**
 * 관련 기관(/about/related) 묶음 규칙 단위 테스트 — src/lib/related-orgs.ts.
 * (기관명은 가상의 예시 — 실데이터 아님)
 *
 * 실행: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { checkRelatedCategories, relatedGroups } from "../src/lib/related-orgs.ts";
import type { RelatedOrg } from "../src/lib/related-types.ts";

const org = (id: string, category: string, order: number | null = null): RelatedOrg => ({
  id, name: id, name_ko: "", category, description: "", description_ko: "", website: "", order,
});
const shape = (list: RelatedOrg[]) => relatedGroups(list).map((g) => [g.category, g.items.map((x) => x.id)]);

test("구분 순서 고정, 0건 구분 없음, 구분 안은 Order 오름차순 → 비면 뒤", () => {
  const list = [org("co", "기업"), org("c2", "연구센터", 20), org("c1", "연구센터", 10), org("c3", "연구센터")];
  assert.deepEqual(shape(list), [["연구센터", ["c1", "c2", "c3"]], ["기업", ["co"]]]);
  assert.deepEqual(shape([]), []);
});

test("Category 가 비었거나 모르는 값이면 기타 + 경고", () => {
  const list = [org("x", ""), org("y", "재단")];
  assert.deepEqual(shape(list), [["기타", ["x", "y"]]]);
  const warnings: string[] = [];
  const orig = console.warn;
  console.warn = (msg: string) => warnings.push(msg);
  try {
    checkRelatedCategories(list);
  } finally {
    console.warn = orig;
  }
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2건/);
});
