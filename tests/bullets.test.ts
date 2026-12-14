/**
 * 개조식 줄 처리 단위 테스트 — src/lib/bullets.ts.
 *
 * 실행: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { bulletLines, cleanNotionText, splitLabel } from "../src/lib/bullets.ts";

test("줄바꿈으로 나누고 빈 줄·앞뒤 공백은 버린다", () => {
  assert.deepEqual(bulletLines("  첫째 \n\n둘째\r\n  \n셋째"), ["첫째", "둘째", "셋째"]);
  assert.deepEqual(bulletLines(""), []);
});

test("줄바꿈 없는 문단은 한 줄 그대로", () => {
  assert.deepEqual(bulletLines("한 문단짜리 연구 설명입니다."), ["한 문단짜리 연구 설명입니다."]);
});

test("<br/> 는 줄바꿈, 그 밖의 태그는 지운다", () => {
  assert.deepEqual(bulletLines("가<br/>나<br>다 <b>굵게</b>"), ["가", "나", "다 굵게"]);
  assert.equal(cleanNotionText('<script>x</script>'), "x");
});

test("\\[ \\] 의 백슬래시를 지운다", () => {
  assert.equal(cleanNotionText("\\[나노바디\\] 연구"), "[나노바디] 연구");
});

test("콜론+공백 앞을 라벨로, 시간 콜론은 라벨 아님", () => {
  assert.deepEqual(splitLabel("오송역 → 조치원역: 1003번·1005번"), {
    label: "오송역 → 조치원역:",
    rest: " 1003번·1005번",
  });
  assert.deepEqual(splitLabel("평일 08:30 출발"), { label: "", rest: "평일 08:30 출발" });
  assert.deepEqual(splitLabel("① 오송역 → 조치원역: 1003번"), {
    label: "① 오송역 → 조치원역:",
    rest: " 1003번",
  });
});
