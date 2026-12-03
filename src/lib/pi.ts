/**
 * PI(책임교수) 식별.
 *
 * 정렬·수상 고르기(awardsOf)는 lib/person.ts 에 있다. 여기는 "누가 PI 인가" 하나만 둔다.
 */
import { members, isPiPosition } from "./content";
import type { Member } from "./content";

/** PI 멤버. `직책·과정` 이 책임교수(또는 옛 값 지도교수)인 항목. 없으면 null. */
export const pi: Member | null =
  members.find((m) => isPiPosition(m.position)) ?? null;
