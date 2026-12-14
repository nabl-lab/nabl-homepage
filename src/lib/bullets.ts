/**
 * Notion 평문 → 개조식 줄 목록. 오시는 길 교통편·연구원 「주요 연구·담당 업무」가 같이 쓴다.
 * 화면은 components/bullet-text.astro 가 그린다 (줄 안의 주소 링크는 linkify.ts).
 *
 *   정리 (cleanNotionText) : `<br>`·`<br/>` → 줄바꿈, 그 밖의 HTML 태그는 지운다(렌더하지 않음),
 *                            `\[` `\]` 의 백슬래시를 지운다 (Notion 마크다운 이스케이프 흔적)
 *   줄 나누기 (bulletLines) : 줄바꿈 기준, 앞뒤 공백 제거, 빈 줄은 버린다
 *   라벨 (splitLabel)       : 줄에 "콜론 + 공백"(`: `)이 있으면 그 앞을 라벨(굵게)로 본다.
 *                            시간 "08:30" 처럼 뒤에 공백이 없는 콜론은 라벨로 보지 않는다.
 *
 * 이 파일은 다른 모듈을 import 하지 않는다 (npm test 가 그대로 불러온다).
 */

export function cleanNotionText(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/\\([[\]])/g, "$1");
}

export function bulletLines(text: string): string[] {
  return cleanNotionText(text)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/** "오송역 → 조치원역: 1003번" → { label: "오송역 → 조치원역:", rest: " 1003번" }. 라벨 없으면 label 은 "". */
export function splitLabel(line: string): { label: string; rest: string } {
  const i = line.indexOf(": ");
  if (i <= 0) return { label: "", rest: line };
  return { label: line.slice(0, i + 1), rest: line.slice(i + 1) };
}
