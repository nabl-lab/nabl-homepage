/**
 * 기타 성과 (초청강연·저서·언론 등) — /achievements/etc 의 데이터.
 *
 * **지금은 비어 있습니다.** 대응하는 Notion DB 가 없어 이 파일이 유일한 출처이고,
 * 예전에 들어 있던 예시 5건은 실데이터처럼 보여 2026-11-26 에 지웠습니다.
 * 비어 있으면 화면에는 "준비 중입니다 / Coming soon." 이 나옵니다.
 *
 * 항목을 넣을 때는 아래 형식으로 배열 안에 추가합니다 (주석이라 화면에는 나오지 않음).
 * 언어 짝은 영문 = 접두어 없는 칸, 한글 = `_ko` 칸이고, 한쪽만 채워도 됩니다.
 * `title`(또는 `title_ko`)과 `date` 는 필수입니다 — 비면 그 항목은 빌드에서 빠집니다.
 *
 *   {
 *     id: "etc-2025-invited-talk",          // 겹치지 않는 영문 식별자
 *     kind: "Invited Talk",                 // 종류 (영문)
 *     kind_ko: "초청 강연",                  // 종류 (한글)
 *     title: "Talk title in English",
 *     title_ko: "",
 *     venue: "Name of the symposium",       // 장소·매체
 *     venue_ko: "",
 *     date: "2025-05-20",                   // YYYY-MM-DD — 연도별 묶음에 쓰인다
 *   },
 *
 * 장기적으로 Notion 「공개 자료(Resources)」 DB 로 옮길지는 따로 정한다.
 */
import type { EtcItem } from "../lib/work-types";

const achievementsEtc: EtcItem[] = [];

export default achievementsEtc;
