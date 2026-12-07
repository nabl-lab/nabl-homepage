/**
 * 기타 성과 — **Notion 미연동일 때만 쓰는 폴백** (빈 배열).
 *
 * 실제 데이터는 Notion 「기타 성과 (Other Achievements)」 DB 에서 온다
 * (환경변수 NOTION_OTHER_ACHIEVEMENTS_DATA_SOURCE_ID, 2026-12-07 연결).
 * 토큰이나 ID 가 없으면 이 빈 배열이 쓰이고, 화면에는 "준비 중입니다 / Coming soon." 이 나온다.
 * 실데이터처럼 보이는 예시는 넣지 않는다 (2026-11-26 에 예시 5건을 지웠다).
 */
import type { EtcItem } from "../lib/work-types";

const achievementsEtc: EtcItem[] = [];

export default achievementsEtc;
