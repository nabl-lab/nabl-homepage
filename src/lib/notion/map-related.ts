/**
 * Notion 행 → 사이트 모델 변환 — **관련 기관** (/about/related).
 * 속성명은 schema-related.ts 에서만 가져온다. 이름이 양쪽 다 비면 null (titleless.ts 가 경고).
 * 로고는 Notion 서명 URL 이 아니라 prebuild 가 내려받은 로컬 경로만 쓴다 (assets.ts).
 */
import type { NotionPage } from "./client";
import type { RelatedOrg } from "../related-types";
import { P_RELATED } from "./schema-related";
import { text, num, select, url } from "./parsers";
import { assetPath } from "./assets";

export function mapRelatedOrg(page: NotionPage): RelatedOrg | null {
  const name = text(page, P_RELATED.name);
  const nameKo = text(page, P_RELATED.nameKo);
  if (!name && !nameKo) return null;
  return {
    id: page.id,
    name,
    name_ko: nameKo,
    category: select(page, P_RELATED.category) ?? "",
    description: text(page, P_RELATED.description),
    description_ko: text(page, P_RELATED.descriptionKo),
    website: url(page, P_RELATED.website) ?? "",
    logo: assetPath(page.id),
    order: num(page, P_RELATED.order),
  };
}
