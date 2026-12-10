/**
 * 줄바꿈·주소 링크 변환 단위 테스트 — src/lib/linkify.ts.
 *
 * 실행: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { linkifyLine, linkifyText } from "../src/lib/linkify.ts";

test("www. 주소는 https:// 를 붙여 링크, 괄호·마침표는 주소에서 뺀다", () => {
  assert.deepEqual(linkifyLine("총괄 운영합니다. (www.bca2rlrc.com)"), [
    { text: "총괄 운영합니다. (" },
    { text: "www.bca2rlrc.com", href: "https://www.bca2rlrc.com" },
    { text: ")" },
  ]);
});

test("맨 도메인(.kr 등)도 링크", () => {
  assert.deepEqual(linkifyLine("버스정보시스템(bis.sejong.go.kr)에서"), [
    { text: "버스정보시스템(" },
    { text: "bis.sejong.go.kr", href: "https://bis.sejong.go.kr" },
    { text: ")에서" },
  ]);
});

test("http(s) 주소는 그대로, 경로 포함, 끝 마침표 제외", () => {
  assert.deepEqual(linkifyLine("See https://sejong.korea.ac.kr/koreaSejong/7803/subview.do."), [
    { text: "See " },
    {
      text: "https://sejong.korea.ac.kr/koreaSejong/7803/subview.do",
      href: "https://sejong.korea.ac.kr/koreaSejong/7803/subview.do",
    },
    { text: "." },
  ]);
});

test("주소가 아닌 글은 건드리지 않는다", () => {
  for (const s of ["Bldg. 38, Rooms 301", "ITX-Saemaeul (about 6 minutes)", "약 15~20분", "e.g. test"]) {
    assert.deepEqual(linkifyLine(s), [{ text: s }]);
  }
});

test("줄바꿈은 줄로 나눈다", () => {
  const lines = linkifyText("첫 줄\n둘째 줄 www.a.com");
  assert.equal(lines.length, 2);
  assert.deepEqual(lines[0], [{ text: "첫 줄" }]);
  assert.equal(lines[1][1].href, "https://www.a.com");
});
