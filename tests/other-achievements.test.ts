/**
 * 기타 성과(/achievements/etc) 단위 테스트 — 매퍼(map-other.ts)와 섹션 규칙(other-achievements.ts).
 *
 * 특히 **내부용 칸(거래 유형·계약 기간·메모·관련 특허)이 매퍼 출력에 없는지** 본다.
 * 출력에 없어야 빌드된 HTML·JS 어디에도 남지 않는다. (값은 가상의 예시 — 실데이터 아님)
 *
 * 실행: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { mapOtherAchievement } from "../src/lib/notion/map-other.ts";
import {
  checkOtherCategories,
  otherSections,
  yearMonth,
} from "../src/lib/other-achievements.ts";
import type { NotionPage } from "../src/lib/notion/client.ts";
import type { EtcItem } from "../src/lib/work-types.ts";

const rt = (v: string) => ({ type: "rich_text", rich_text: [{ plain_text: v }] });
const sel = (v: string) => ({ type: "select", select: { name: v } });

function page(): NotionPage {
  return {
    id: "row-1",
    properties: {
      Title: { type: "title", title: [{ plain_text: "Example technology" }] },
      Title_ko: rt("예시 기술"),
      Category: sel("기술이전"),
      Date: { type: "date", date: { start: "2024-12-31" } },
      Organization: rt(""),
      Organization_ko: rt("(주)예시기업"),
      Tech_type: sel("특허"),
      Order: { type: "number", number: 2 },
      Publish: { type: "checkbox", checkbox: true },
      Transfer_type: sel("전용실시"),
      Contract_period: rt("SECRET-PERIOD"),
      Note: rt("SECRET-NOTE"),
      Related_patents: { type: "relation", relation: [{ id: "SECRET-PATENT" }] },
    },
  } as unknown as NotionPage;
}

test("매퍼는 공개 칸만 담고 내부용 칸은 출력하지 않는다", () => {
  const x = mapOtherAchievement(page());
  assert.ok(x);
  assert.deepEqual(x, {
    id: "row-1",
    title: "Example technology",
    title_ko: "예시 기술",
    category: "기술이전",
    date: "2024-12-31",
    organization: "",
    organization_ko: "(주)예시기업",
    techType: "특허",
    order: 2,
  });
  const dumped = JSON.stringify(x);
  for (const secret of ["전용실시", "SECRET-PERIOD", "SECRET-NOTE", "SECRET-PATENT"]) {
    assert.ok(!dumped.includes(secret), `${secret} 가 출력에 남았다`);
  }
});

const item = (id: string, category: string, date: string, order: number | null = null): EtcItem => ({
  id, title: id, title_ko: "", category, date, organization: "", organization_ko: "", techType: "", order,
});

test("섹션 순서 고정, 0건 섹션 없음, 섹션 안은 날짜 내림차순 → Order 오름차순", () => {
  const list = [
    item("talk", "초청강연", "2023-05-01"),
    item("b", "기술이전", "2024-12-30"),
    item("a", "기술이전", "2024-12-31"),
    item("c2", "기술이전", "2021-01-01"),
    item("c1", "기술이전", "2021-01-01", 1),
  ];
  assert.deepEqual(
    otherSections(list).map((g) => [g.category, g.items.map((x) => x.id)]),
    [["기술이전", ["a", "b", "c1", "c2"]], ["초청강연", ["talk"]]],
  );
  assert.deepEqual(otherSections([]), []);
});

test("Category 가 비었거나 모르는 값이면 기타 섹션 + 경고", () => {
  const list = [item("x", "", "2020-01-01"), item("y", "수상", "2021-01-01")];
  assert.deepEqual(
    otherSections(list).map((g) => [g.category, g.items.map((x) => x.id)]),
    [["기타", ["y", "x"]]],
  );
  const warnings: string[] = [];
  const orig = console.warn;
  console.warn = (msg: string) => warnings.push(msg);
  try {
    checkOtherCategories(list);
  } finally {
    console.warn = orig;
  }
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], /2건/);
});

test("날짜는 YYYY.MM", () => {
  assert.equal(yearMonth("2024-12-31"), "2024.12");
  assert.equal(yearMonth(""), "");
});
