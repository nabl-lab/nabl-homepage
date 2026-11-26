/**
 * PI(책임교수) 식별.
 *
 * 정렬·수상 고르기(awardsOf)는 lib/person.ts 에 있다. 여기는 "누가 PI 인가" 하나만 둔다.
 */
import { members, PI_POSITION } from "./content";
import type { Member } from "./content";

/** PI 멤버. `직책·과정` 이 지도교수인 항목으로 식별한다. 없으면 null. */
export const pi: Member | null =
  members.find((m) => m.position === PI_POSITION) ?? null;
