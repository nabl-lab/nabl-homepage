/**
 * 랩 연구원 페이지(/members) 섹션 규칙 단위 테스트 — src/lib/lab-members.ts.
 *
 * 실행: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LAB_SECTIONS,
  checkLabPositions,
  labMemberSections,
} from "../src/lib/lab-members.ts";
import type { Member } from "../src/lib/people-types.ts";

// 테스트에 필요한 칸만 채운다 (가상의 이름 — 실존 인물 아님).
const m = (id: string, position: string, extra: Partial<Member> = {}): Member =>
  ({ id, name: id, name_ko: id, position, status: "재직·재학", ...extra }) as Member;

const shape = (list: Member[]) =>
  labMemberSections(list).map((g) => [g.section.position, g.items.map((x) => x.id)]);

test("섹션 순서는 연구교수 → 박사후연구원 → 박사과정 → 석사과정 → 학부연구생 → 연구원", () => {
  assert.deepEqual(
    LAB_SECTIONS.map((s) => s.position),
    ["연구교수", "박사후연구원", "박사과정", "석사과정", "학부연구생", "연구원"],
  );
});

test("책임교수·행정은 빠지고, 0명인 섹션은 아예 없다", () => {
  const list = [
    m("pi", "책임교수"),
    m("admin", "행정"),
    m("r1", "연구원"),
    m("p1", "연구교수"),
    m("d1", "박사과정"),
  ];
  assert.deepEqual(shape(list), [
    ["연구교수", ["p1"]],
    ["박사과정", ["d1"]],
    ["연구원", ["r1"]],
  ]);
});

test("섹션 안: 홈페이지 순서 오름차순 → 비면 뒤, 같으면 이름 가나다순", () => {
  const list = [
    m("c", "박사과정", { name_ko: "다" }),
    m("a", "박사과정", { name_ko: "가", order: 2 }),
    m("b", "박사과정", { name_ko: "나" }),
    m("z", "박사과정", { name_ko: "하", order: 1 }),
  ];
  assert.deepEqual(shape(list), [["박사과정", ["z", "a", "b", "c"]]]);
});

test("직책이 비었거나 모르는 값이면 맨 아래 연구원 섹션 + 경고", () => {
  const list = [m("x", ""), m("y", "객원연구원"), m("r", "연구원", { order: 1 })];
  assert.deepEqual(shape(list), [["연구원", ["r", "x", "y"]]]);

  const warnings: string[] = [];
  const orig = console.warn;
  console.warn = (msg: string) => warnings.push(msg);
  try {
    checkLabPositions(list);
  } finally {
    console.warn = orig;
  }
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2명/);
  assert.match(warnings[0], /객원연구원/);
});

test("옛 값 지도교수는 책임교수로 보지 않는다 → 연구원 섹션 (경고로 드러남)", () => {
  assert.deepEqual(shape([m("old", "지도교수")]), [["연구원", ["old"]]]);
});
