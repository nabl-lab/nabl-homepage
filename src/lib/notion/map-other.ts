/**
 * Notion 행 → 사이트 모델 변환 — **기타 성과** (/achievements/etc).
 * 속성명은 schema-other.ts 에서만 가져온다.
 *
 * 내부용 칸(거래 유형·계약 기간·메모·관련 특허)은 **읽지 않는다** — 읽지 않으면
 * 빌드된 HTML·JS 어디에도 들어갈 수 없다 (tests/other-achievements.test.ts 가 지킨다).
 * 제목이 양쪽 다 비면 null (조용히 건너뜀 — 제목 빈 행 경고는 titleless.ts 가 낸다).
 *
 * import 에 `.ts` 를 붙인 이유: npm test 가 이 파일을 그대로 불러온다.
 */
import type { NotionPage } from "./client";
import type { EtcItem } from "../work-types";
import { P_OTHER } from "./schema-other.ts";
import { text, num, select, date } from "./parsers.ts";

export function mapOtherAchievement(page: NotionPage): EtcItem | null {
  const title = text(page, P_OTHER.title);
  const titleKo = text(page, P_OTHER.titleKo);
  if (!title && !titleKo) return null;
  return {
    id: page.id,
    title,
    title_ko: titleKo,
    category: select(page, P_OTHER.category) ?? "",
    date: date(page, P_OTHER.date) ?? "",
    organization: text(page, P_OTHER.organization),
    organization_ko: text(page, P_OTHER.organizationKo),
    techType: select(page, P_OTHER.techType) ?? "",
    order: num(page, P_OTHER.order),
  };
}
