/**
 * **선택 DB** 조회 — 기타 성과 · 관련 기관.
 *
 * 핵심 DB(구성원·논문 …)와 달리, 이 DB 들은 **조회에 실패해도 빌드를 멈추지 않는다**
 * (경고만 남기고 빈 목록). 환경변수가 없으면 null → content.ts 가 빈 폴백을 쓴다.
 * 페이지 하나가 비는 편이 사이트 전체 배포가 막히는 것보다 낫기 때문이다 (15번 원칙).
 */
import type { EtcItem } from "../work-types";
import type { RelatedOrg } from "../related-types";
import type { NotionCollection } from "../../config/notion";
import { queryAllRows, type NotionPage } from "./client";
import { P_OTHER } from "./schema-other";
import { P_RELATED } from "./schema-related";
import { mapOtherAchievement } from "./map-other";
import { mapRelatedOrg } from "./map-related";
import { checkAllTitleless } from "./titleless";
import { published } from "./relation-index";

export interface OptionalContent {
  otherAchievements: EtcItem[] | null;
  relatedOrgs: RelatedOrg[] | null;
}

/** 조회 실패 → 경고 + 빈 배열. 미설정(null)은 그대로 null. */
async function safeRows(collection: NotionCollection): Promise<NotionPage[] | null> {
  try {
    return await queryAllRows(collection);
  } catch (e) {
    console.warn(
      `[warn] ${collection}: ${(e as Error).message} → 빈 목록으로 빌드합니다.`,
    );
    return [];
  }
}

function mapRows<T>(rows: NotionPage[] | null, publishProp: string, fn: (p: NotionPage) => T | null): T[] | null {
  if (rows === null) return null;
  return published(rows, publishProp)
    .map(fn)
    .filter((v): v is T => v !== null);
}

export async function loadOptional(): Promise<OptionalContent> {
  const [oaRows, roRows] = await Promise.all([
    safeRows("otherAchievements"),
    safeRows("relatedOrgs"),
  ]);
  checkAllTitleless({ otherAchievements: oaRows, relatedOrgs: roRows });
  return {
    otherAchievements: mapRows(oaRows, P_OTHER.publish, mapOtherAchievement),
    relatedOrgs: mapRows(roRows, P_RELATED.publish, mapRelatedOrg),
  };
}
