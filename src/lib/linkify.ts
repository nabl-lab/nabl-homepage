/**
 * Notion 평문 → 줄·조각 목록. 줄바꿈(`\n`)은 줄로 나누고, 글 속 주소는 링크 조각으로 만든다.
 * 화면은 components/linked-text.astro 가 그린다 (연구 분야 설명·연락처 문구 공용).
 *
 * 링크로 바꾸는 주소 (2026-12-10):
 *   - `http://` · `https://` 로 시작하는 주소           → 그대로
 *   - `www.` 로 시작하는 주소                           → 앞에 https:// 를 붙인다
 *   - `.kr` · `.com` · `.org` · `.net` 으로 끝나는 맨 도메인 (예: bis.sejong.go.kr) → https://
 * 끝에 붙은 문장부호 `. , ; : ! ? ) ” ’ " '` 는 주소에서 뺀다 — "(www.a.com)." 의 괄호·마침표.
 * HTML 을 만들지 않고 조각만 돌려주므로, 화면에서 Astro 가 글자를 이스케이프한다 (주입 위험 없음).
 *
 * import 에 `.ts` 가 필요 없는 이유: 이 파일은 다른 모듈을 import 하지 않는다 (npm test 직접 실행).
 */

export type TextPart = { text: string; href?: string };

// 주소 글자는 ASCII 로 제한한다 — "go.kr)에서" 처럼 바로 뒤 한글이 주소에 붙지 않게.
const C = String.raw`[\w\-.~:/?#@!$&'()*+,;=%]`;
const URL_RE = new RegExp(
  String.raw`\bhttps?:\/\/${C}+|\bwww\.${C}+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:kr|com|org|net)\b(?:\/${C}*)?`,
  "gi",
);
const TRAILING = /[.,;:!?)”’"']+$/;

/** 끝 문장부호를 떼되, 주소 안에 "(" 가 있으면 짝이 되는 ")" 는 남긴다. */
function trimTrailing(raw: string): string {
  let url = raw.replace(TRAILING, "");
  const opens = (url.match(/\(/g) ?? []).length;
  const closes = (url.match(/\)/g) ?? []).length;
  if (opens > closes && raw.charAt(url.length) === ")") url += ")";
  return url;
}

/** 한 줄 → 조각 목록. 주소는 href 가 붙은 조각이 된다. */
export function linkifyLine(line: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const m of line.matchAll(URL_RE)) {
    const url = trimTrailing(m[0]);
    if (!url) continue;
    const start = m.index ?? 0;
    if (start > last) parts.push({ text: line.slice(last, start) });
    const href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    parts.push({ text: url, href });
    last = start + url.length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

/** 여러 줄 글 → 줄마다 조각 목록. 빈 줄도 남긴다 (문단 사이 간격). */
export function linkifyText(text: string): TextPart[][] {
  return text.split(/\r?\n/).map(linkifyLine);
}
