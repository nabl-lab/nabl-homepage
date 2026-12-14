/**
 * 헤더 네비게이션 정의 — **메뉴 구조는 이 파일 하나에서만 관리한다.**
 *
 * 메뉴를 추가·삭제·재배치하려면 아래 `NAV` 배열만 고치면 된다.
 * 문구는 여기 두지 않는다. Notion 콘텐츠 종류는 `collection`(→ config/collections.ts),
 * 그 밖의 항목은 `key`(→ ui.ts 사전)를 참조한다.
 * 헤더 컴포넌트(site-nav.astro / site-nav-mobile.astro)는 이 데이터를 읽어 렌더링만 한다.
 */
import { withLocale, type Locale } from "./utils";
import type { UiKey } from "./ui";
import { collectionLabel } from "../config/collections";
import type { NotionCollection } from "../config/notion";

export interface NavNode {
  /** 표시 문구의 ui 키. collection 을 주면 생략한다. */
  key?: UiKey;
  /** Notion 콘텐츠 종류. 주면 collections.ts 의 라벨을 쓴다 (key 보다 우선). */
  collection?: NotionCollection;
  /**
   * 언어 접두사 없는 경로. `#앵커` 포함 가능. withLocale 이 한국어에만 /ko 를 붙인다.
   * **하위 메뉴가 있는 상위 항목은 링크가 아니다**(눌러도 이동하지 않고 하위 메뉴만 연다).
   * 그때 path 는 활성 표시용 접두어로만 쓴다 (예: /achievements → /achievements/patents 도 강조).
   */
  path: string;
  /** 활성 판정을 정확 일치로 (기본은 접두 일치). */
  exact?: boolean;
  /** 하위 메뉴 (없으면 단일 링크). */
  children?: NavNode[];
}

export const NAV: NavNode[] = [
  { key: "nav.home", path: "" },
  {
    // 연구실 소개 = 소개 · 오시는 길 · (관련 기관). 2026-12-14 '연락처' 단독 메뉴를 여기로 합쳤다.
    // 오시는 길은 경로 /contact 를 그대로 쓴다 (리다이렉트 불필요). 상위 path 는 활성 표시용.
    key: "nav.about",
    path: "/about",
    children: [
      // exact: /about/related 에서 '연구실 소개' 하위 항목까지 강조되지 않게.
      { key: "nav.about.lab", path: "/about", exact: true },
      { key: "nav.directions", path: "/contact" },
      { key: "nav.about.related", path: "/about/related" },
    ],
  },
  {
    // 상위 메뉴 이름은 Notion DB 이름(collections.ts)이 아니라 ui 사전 nav.members 한 곳에서
    // 관리한다 — 이름이 바뀌어도 사전 두 줄만 고치면 된다. URL(/members)은 그대로.
    key: "nav.members",
    path: "/members",
    children: [
      { collection: "piProfile", path: "/members/pi" },
      { key: "members.labTitle", path: "/members", exact: true },
      { key: "alumni.title", path: "/members/alumni" },
    ],
  },
  {
    key: "nav.research",
    path: "/research",
    children: [
      // 연구 범위·분야는 About 페이지에 있다 (/research 에는 연구 과제만).
      { key: "nav.research.scope", path: "/about#scope" },
      { collection: "research", path: "/about#areas" },
      { collection: "projects", path: "/research#projects" },
    ],
  },
  {
    // 연구성과 = 논문 · 특허 · 기타. 수상은 책임교수 페이지 하단(/members/pi#awards)에 있다.
    // 옛 /research/publications 는 public/_redirects 가 301 로 논문 페이지에 보낸다.
    key: "nav.achievements",
    path: "/achievements",
    children: [
      { collection: "publications", path: "/achievements/publications" },
      { collection: "patents", path: "/achievements/patents" },
      { key: "nav.achievements.etc", path: "/achievements/etc" },
    ],
  },
  { collection: "news", path: "/news" },
];

/**
 * 메뉴 항목의 화면 라벨. collection 이 있으면 Notion DB 이름(collections.ts),
 * 없으면 ui 사전 키를 쓴다.
 */
export function navLabel(
  node: NavNode,
  lang: Locale,
  t: (key: UiKey) => string,
): string {
  if (node.collection) return collectionLabel(node.collection, lang, "nav");
  return node.key ? t(node.key) : "";
}

/**
 * 현재 경로가 이 노드에 해당하는지. 하위 페이지에 있으면 상위 노드도 활성으로 본다.
 * 앵커(`#`) 링크는 서버에서 구분할 수 없으므로 개별 활성 표시를 하지 않는다(상위만).
 */
export function isNavActive(pathname: string, lang: Locale, node: NavNode): boolean {
  // 상위 항목: 하위 항목 중 하나라도 현재 페이지면 강조한다.
  if (node.children?.some((c) => isNavActive(pathname, lang, c))) return true;
  if (node.path.includes("#")) return false;
  const here = pathname.replace(/\/$/, "");
  const target = withLocale(lang, node.path).replace(/\/$/, "");
  if (node.exact || node.path === "") return here === target;
  return here === target || here.startsWith(target + "/");
}
