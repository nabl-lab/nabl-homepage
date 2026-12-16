# CLAUDE.md — 이 프로젝트를 AI로 이어받는 사람을 위한 규칙서

이 문서는 NABL 연구실 홈페이지를 유지보수하는 사람이 **가장 먼저 읽어야 할 규칙서**입니다.
AI 도구(Claude Code 등)로 작업할 때도 이 규칙을 지키도록 하세요.
모든 대화·코드 주석·문서는 **한국어**로 작성합니다.

> **코드를 다루지 않는 관리자라면 이 문서가 아니라 [docs/OPERATOR.md](docs/OPERATOR.md)
> 를 보세요.** 내용 고치기·배포하기·문제 해결만 다룹니다.

---

## 1. 프로젝트 개요

- 대학교 연구실(NABL) 소개 홈페이지.
- **정적 사이트**입니다. 서버에서 도는 코드가 없고, 빌드하면 순수 HTML/CSS/JS 파일만
  나옵니다. 커스텀 백엔드나 자체 로그인 기능은 만들지 않습니다.
- 기술 스택:
  - **Astro** — 페이지를 만드는 정적 사이트 생성기 (SSG)
  - **Tailwind CSS** — 클래스로 스타일을 입히는 CSS 도구 (v4, 공식 통합)
  - **Netlify** — 배포. GitHub 저장소와 연결되어 push 하면 자동 빌드·배포됩니다.
- 콘텐츠 데이터(구성원·논문·소식)는 지금은 `src/data/` 의 더미 JSON이지만,
  나중에 **Google Sheets(CSV 게시)** 와 **Notion API** 에서 빌드 시점에 가져올 예정입니다.

---

## 2. 폴더 구조

```
nabl-homepage/
├── public/              정적 파일 그대로 복사됨 (favicon, brand/ 로고 원본 등)
├── src/
│   ├── pages/           페이지. [...lang] 폴더 아래에 둔다 (11번 항목 참고)
│   ├── layouts/         여러 페이지가 공유하는 공통 뼈대 (base-layout: <head> 메타·SEO)
│   ├── components/      재사용하는 화면 조각 (home/ 등 하위 폴더로 묶음)
│   ├── config/
│   │   ├── site.ts        도메인·OG 이미지 경로 (12번 항목). 도메인 바뀌면 여기만 수정
│   │   └── collections.ts Notion DB 9종의 화면 표시 이름·이모지 (13번 항목)
│   ├── i18n/            다국어. ui.ts(문구 사전) + utils.ts(라우팅) + nav.ts(메뉴 구조)
│   ├── lib/             로직 모듈
│   │   ├── content.ts         콘텐츠 데이터를 읽는 유일한 통로 (4번 항목 참고)
│   │   ├── content-types.ts   콘텐츠 데이터의 형식(타입) 정의
│   │   ├── content-helpers.ts 정렬·그룹핑·언어 폴백 헬퍼 (content.ts 가 re-export)
│   │   └── pi.ts              PI 페이지용 파생 데이터 (content.ts 에서만 데이터를 받음)
│   ├── data/            콘텐츠 더미 데이터 (JSON). 자세한 설명은 src/data/README.md
│   └── styles/
│       └── global.css   Tailwind 불러오기 + 색상·폰트 토큰(@theme)
├── astro.config.mjs     Astro 설정         ← 5번 항목: 함부로 건드리지 말 것
├── netlify.toml         배포 설정          ← 5번 항목: 함부로 건드리지 말 것
├── tsconfig.json        TypeScript 설정    ← 5번 항목: 함부로 건드리지 말 것
├── package.json         의존성·명령        ← 5번 항목: 함부로 건드리지 말 것
├── .nvmrc              Node 버전 고정       ← 5번 항목: 함부로 건드리지 말 것
├── .env.example        필요한 환경변수 목록 (값은 비어 있음)
└── .env               로컬 비밀 값 (git에 안 올라감. 직접 만들어 사용)
```

---

## 3. 실행 명령

프로젝트 루트에서 터미널로 실행합니다.

| 명령 | 하는 일 |
| --- | --- |
| `npm install` | 의존성 설치 (처음 한 번, 또는 package.json이 바뀌었을 때) |
| `npm run dev` | 로컬 개발 서버 실행 → 브라우저에서 `http://localhost:4321` |
| `npm run build` | 배포용 정적 파일을 `dist/` 폴더에 생성 |
| `npm run preview` | 빌드 결과물을 로컬에서 미리보기 |
| `npx astro check` | 타입·문법 검사 |

---

## 4. 콘텐츠는 코드가 아니라 데이터 소스에서 고친다 (가장 중요)

구성원 목록, 논문 목록, 소식, 그 밖의 본문 텍스트 같은 **콘텐츠**는
`.astro` 파일을 열어 고치는 것이 아닙니다.

- **지금:** `src/data/members.json`, `src/data/publications.json`,
  `src/data/news.json` 을 편집합니다. (형식은 `src/data/README.md` 참고)
- **나중에 Google Sheets / Notion 연동이 붙은 뒤:** 콘텐츠는 **그 시트나 Notion에서만**
  수정합니다. 코드는 건드리지 않습니다.
- 코드에서 콘텐츠 데이터를 읽을 때는 **항상 `src/lib/content.ts` 를 통해서만** 가져옵니다.
  페이지가 `src/data/*.json` 을 직접 import 하지 않도록 합니다.
- 데이터 출처를 Sheets/Notion으로 바꿀 때는 **`src/lib/content.ts` 한 파일만** 고치면
  되도록 설계되어 있습니다. 이 구조를 깨지 마세요.

---

## 5. 함부로 건드리면 안 되는 것

아래 파일·설정은 사이트가 빌드되고 배포되는 방식을 결정합니다.
변경이 필요해 보이면 **AI에게 알아서 고치라고 맡기지 말고, 코드를 다룰 수 있는 사람에게
검토를 요청**하세요.

- `astro.config.mjs` (Astro / Tailwind 설정)
- `netlify.toml` (빌드 명령, 출력 경로, Node 버전)
- `tsconfig.json` (TypeScript 설정)
- `package.json` 의 `dependencies` / `scripts` (의존성 추가·삭제·버전 변경)
- `.nvmrc` (Node 버전)
- `.env` 및 모든 비밀 값 / 계정 고유 값

---

## 6. 계정 고유 정보를 코드에 넣지 않는다

이 사이트는 **개인 계정에서 시작하지만 나중에 연구실 공용 계정으로 넘어갑니다.**
그래서 특정 계정에만 딸린 값이 코드나 설정 파일에 박히면 안 됩니다.

- 개인 이메일, 개인 API 토큰, 개인 사이트 ID, 개인 대시보드 URL 등을
  `.astro` / `.ts` / `.mjs` / `.toml` 파일에 **직접 쓰지 마세요.**
- 그런 값은 전부:
  - 로컬: `.env` 파일 (git에 올라가지 않음)
  - 배포: Netlify 대시보드 → Site settings → Environment variables
- 새로 필요한 환경변수가 생기면 `.env.example` 에 **키 이름과 한국어 설명만** 추가합니다
  (값은 비워 둠).

---

## 7. 파일 줄 수 상한

| 대상 | 상한 |
| --- | --- |
| `src/pages/` 의 `.astro` 페이지 | 200줄 |
| `src/components/` 의 컴포넌트 | 120줄 |
| `.ts` / `.js` 스크립트 | 150줄 |
| `src/data/` 아래 데이터 파일 | **상한 없음 (예외)** |
| `tests/` 아래 테스트 파일 | **상한 없음 (예외)** |

---

## 8. 분리 원칙 — 줄 수가 아니라 역할로 나눈다

- 파일을 나누는 기준은 **줄 수가 아니라 "하는 일(역할)"** 입니다.
- 위의 줄 수 상한은 **"한 파일에 역할이 너무 많이 섞였다"는 신호**일 뿐입니다.
- 줄 수를 맞추려고 의미 없이 파일을 쪼개는 **기계적 분할은 하지 마세요.**
  (예: 한 컴포넌트를 억지로 반으로 잘라 `part-a`, `part-b` 로 만드는 짓)
- 상한을 넘길 수밖에 없는 상황이라면, **임의로 넘기지 말고 사람(관리자)에게 먼저
  물어보세요.** "이 파일이 왜 길어졌는지, 나눌 수 있는지, 넘겨도 되는지"를 함께 판단합니다.

---

## 9. 의존성은 최소로

- 라이브러리를 추가하기 전에 **정말 필요한지** 다시 생각하세요.
  의존성이 적을수록 나중에 인수인계와 유지보수가 쉽습니다.
- 현재 의존성: `astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`.
  (`@astrojs/sitemap` 은 빌드 시 sitemap.xml 만 만드는 공식 통합입니다.)
- 새 라이브러리 추가는 5번 항목(`package.json` 변경)에 해당합니다. 사람에게 확인하세요.

---

## 10. 작성 규칙

- **언어:** 대화, 코드 주석, 문서 모두 한국어.
- **파일명·폴더명:** 영문 소문자 + 하이픈 (`base-layout.astro`, `src/lib/`).
  공백·대문자·한글 파일명 금지.
- **커밋 메시지:** 한국어로, 무엇을 왜 바꿨는지 짧게.

---

## 11. 다국어(i18n) 규칙

이 사이트는 **영어(en) / 한국어(ko)** 두 언어로 만들어집니다. 새 페이지를 만들 때
아래 규칙을 지키지 않으면 언어 전환이나 폴백이 깨집니다.

### URL 구조
- **영어(기본 언어)는 접두어 없이 루트**(`/`, `/members/`, `/achievements/publications/`),
  **한국어는 `/ko/…`** 입니다. 규칙은 `src/i18n/paths.ts` 한 곳에 있고
  `tests/i18n-paths.test.ts` 가 지킵니다.
- 예전 주소 `/en/…` 는 `public/_redirects` 가 접두어 없는 주소로 **301** 이동시킵니다
  (`/en` → `/`, `/en/*` → `/:splat`). 이미 공유된 링크가 깨지지 않게 남겨 두세요.
- 새 페이지 파일은 반드시 **`src/pages/[...lang]/` 아래**에 둡니다. rest 파라미터라서
  값이 비면 루트에 생깁니다 — 영어는 `lang` 이 비고(`undefined`), 한국어만 `"ko"` 입니다.
  `getStaticPaths` 는 직접 만들지 말고 `src/i18n/utils.ts` 의 `localePaths` 를 쓰고,
  언어는 **`pageLocale`** 로 읽습니다 (`Astro.params.lang` 을 그대로 쓰면 영어에서 `undefined`).
  ```
  export const getStaticPaths = localePaths;
  const lang = pageLocale(Astro.params.lang);
  ```
  상세 페이지처럼 getStaticPaths 를 직접 만들 때는 `params: { lang: langParam(lang), … }`
  로 넣습니다 (영어에 `"en"` 을 넣으면 `/en/…` 이 다시 생깁니다).
- 링크는 직접 쓰지 말고 **`withLocale(lang, "/members")`** 로 만듭니다
  (영어 → `/members`, 한국어 → `/ko/members`). `"/en/"` 를 코드에 쓰지 마세요.

### UI 문구 (메뉴·버튼·라벨·섹션 제목)
- 반드시 `src/i18n/ui.ts` 사전에 **en 과 ko 를 둘 다** 추가하고, 컴포넌트에서는
  `useTranslations(lang)` 로 꺼내 씁니다. 화면 문구를 `.astro` 에 직접 쓰지 마세요.
  (실제 문구는 `src/i18n/en.ts` / `ko.ts` 에 있고 `ui.ts` 가 둘을 묶습니다.)

### 헤더 네비게이션 메뉴
- 메뉴 구조(상위 항목·하위 드롭다운·경로)는 **`src/i18n/nav.ts` 의 `NAV` 배열 한 곳**에서만
  정의합니다. 메뉴를 추가·삭제·재배치하려면 이 파일만 고칩니다.
- 헤더 컴포넌트(`site-nav.astro` = 데스크톱, `site-nav-mobile.astro` = 모바일)는 `NAV` 를
  읽어 렌더링만 합니다. 두 컴포넌트에 메뉴 항목을 직접 쓰지 마세요.
- 각 항목의 문구는 `nav.ts` 에 직접 쓰지 않고 둘 중 하나로 참조합니다.
  - `collection: "publications"` — **Notion 데이터베이스 이름**인 항목 (13번 항목 참고)
  - `key: "nav.contact"` — 그 밖의 일반 메뉴 문구 (`en.ts`/`ko.ts` 사전)
  - 둘 다 있으면 `collection` 이 이깁니다. 렌더링은 `navLabel()` 이 처리합니다.
  - **상위 메뉴 '구성원'** 은 `collection` 이 아니라 `key: "nav.members"` 입니다. 이름을 바꿀 때는
    `ko-common.ts`/`en-common.ts` 의 `nav.members` 두 줄만 고칩니다(URL `/members` 는 그대로).
- **하위 메뉴가 있는 상위 항목(연구실 소개·구성원·연구·연구성과)은 링크가 아닙니다** (2026-12-07,
  연구실 소개는 2026-12-14 부터). '연락처' 단독 메뉴는 없어졌고 연구실 소개 › 오시는 길(`/contact`)입니다.
  눌러도 페이지가 바뀌지 않고 하위 메뉴만 열고 닫습니다. 이때 `path` 는 활성 표시용 접두어입니다.
  - 데스크톱: `<button aria-expanded aria-controls>`. 마우스를 올리면 CSS `hover` 로 열리고,
    클릭·Enter·Space 로 열고 닫는 것, 바깥 클릭·Esc·Tab 으로 나가면 닫는 것은
    `site-nav.astro` 안의 짧은 `<script>` 가 합니다(사이트의 유일한 JS).
  - 모바일: 중첩 `<details>` 아코디언(JS 없음). `<summary>` 는 링크가 아닙니다.
  - 현재 페이지가 하위 항목 중 하나면 상위 항목도 강조됩니다(`isNavActive`).
  - 상위 경로(`/about`, `/members`, `/research`, `/achievements/publications`)는 각 페이지가 살아 있어
    리다이렉트가 필요 없습니다.

### 콘텐츠 텍스트 (구성원·논문·뉴스 등 데이터에서 오는 값)
- 반드시 `src/lib/content.ts` 의 **`localizedText(item, '필드명', lang)`** 로 가져옵니다.
  `item.title_ko` 처럼 언어 필드에 직접 접근하지 마세요.
- 폴백 규칙: 현재 언어 값이 있으면 그것, 없으면 반대 언어 값, **둘 다 비어 있으면
  `null`** 을 돌려줍니다. `null` 이면 그 항목은 화면에서 건너뜁니다.
  (실제 운영에서 뉴스는 한글로만, 논문 제목은 영문으로만 올 수 있기 때문입니다.)
- 데이터의 언어 필드 이름: **영문 = 기본 필드명**(`title`), **한글 = `_ko` 접미사**(`title_ko`).
- `localizedText` 는 **타입에 `x` 와 `x_ko` 가 둘 다 있어야** 컴파일됩니다
  (`LocalizedPair`). 한 칸만 있으면 `astro check` 가 에러를 냅니다 — 예전에는 조용히
  영문만 나왔습니다(책임교수 이력 기관명 버그). 에러가 나면 타입에 `_ko` 칸을 추가하고
  매퍼가 두 칸을 따로 담게 하세요. `a || b` 로 합쳐 한 칸에 넣지 마세요.

### 언어 전환 버튼
- 헤더의 KO/EN 버튼은 `switchLocalePath` 로 **현재 경로의 다른 언어 버전**으로 이동합니다.
  홈으로 튕기면 안 됩니다. (`src/components/language-switcher.astro`)

### 구성원 정렬
- 직책 순서와 정렬은 `content.ts` 의 **`POSITION_ORDER` / `sortMembers`** 를 씁니다.
  목록에 없는 새 직책이 들어와도 에러 없이 맨 뒤에 배치됩니다.
- **랩 연구원 페이지(`/members`)** 는 `src/lib/lab-members.ts` 가 정합니다
  (`tests/lab-members.test.ts`).
  - 대상: 현재 구성원 중 `직책·과정` 이 책임교수·행정이 아닌 사람. 책임교수는 `/members/pi`,
    졸업생은 `/members/alumni` 에만 나옵니다.
  - 섹션 순서 `LAB_SECTIONS`: 연구교수 → 박사후연구원 → 박사과정 → 석사과정 → 연구원 → 학부연구생.
    `always: true` 인 5개(박사후연구원 제외)는 **0명이어도 제목을 보이고 내용 자리를 비웁니다**
    (빈 상태 문구 없음, 2026-12-10). 박사후연구원만 0명이면 섹션째 숨깁니다.
    사람 목록을 코드에 적지 마세요 — 공개되면 다음 빌드에 나옵니다.
  - 섹션 안: `홈페이지 순서` 오름차순 → 비면 뒤, 같으면 한국어 이름순.
  - 직책이 비었거나 목록에 없는 값 → "연구원" 섹션 + 빌드 경고(`checkLabPositions`).

### 관련 기관 (`/about/related`)
- Notion 「관련 기관 (Related Organizations)」 DB, 환경변수 `NOTION_RELATED_ORGS_DATA_SOURCE_ID`.
  속성명 `notion/schema-related.ts`, 매퍼 `notion/map-related.ts`, 묶음 규칙 `lib/related-orgs.ts`
  (`tests/related-orgs.test.ts`). 로고(`Logo`)는 prebuild 가 내려받고, 없으면 생략합니다.
- 구분(`Category`) 순서: 연구센터 → 대학·학과 → 기업 → 학회 → 기타. 구분이 하나뿐이면 소제목을 숨깁니다.
  구분 안은 `Order` 오름차순. 0건이면 "준비 중".

### 선택 DB 는 조회에 실패해도 빌드를 멈추지 않는다
기타 성과·관련 기관은 `notion/query-optional.ts` 가 불러옵니다. 핵심 DB 와 달리 **조회 오류를
경고로 바꾸고 빈 목록**으로 빌드합니다(환경변수가 없으면 처음부터 빈 목록). 새 DB 가 "없어도
사이트가 성립하는" 종류라면 여기에 붙이세요.

### 기타 성과 (`/achievements/etc`)
- Notion 「기타 성과 (Other Achievements)」 DB, 환경변수 `NOTION_OTHER_ACHIEVEMENTS_DATA_SOURCE_ID`.
  속성명은 `notion/schema-other.ts`, 매퍼는 `notion/map-other.ts`, 섹션 규칙은 `lib/other-achievements.ts`
  (`tests/other-achievements.test.ts`).
- 섹션 `Category` 순서: 기술이전 → 초청강연 → 저서 → 언론보도 → 기타. 0건 섹션은 제목까지 숨기고,
  전부 0건일 때만 "준비 중". 섹션 안은 `Date` 내림차순 → `Order` 오름차순. 모르는 Category → 기타 + 경고.
- **내부용 칸 `Transfer_type`·`Contract_period`·`Note`·`Related_patents` 는 매퍼가 읽지 않습니다.**
  화면에서 숨기는 게 아니라 읽지 않아야 빌드 결과에 남지 않습니다. 새 칸을 쓸 때도 이 원칙을 지키세요.

---

## 12. SEO · 사이트 기본 정보

- **도메인·대표 이미지 경로는 `src/config/site.ts` 한 곳**에서만 관리합니다.
  (사이트 이름·설명은 문구이므로 `en.ts`/`ko.ts` 의 `site.*` 키)
- **도메인 값은 환경변수 `SITE_URL`** 입니다. 코드에는 기본값(`https://nabl.korea.ac.kr`)만 두고,
  도메인이 바뀌면 Netlify 환경변수만 바꿉니다 — 코드 수정 없음.
  canonical·Open Graph·hreflang·sitemap·robots 가 모두 이 값을 따라갑니다.
  운영자용 절차는 [docs/OPERATOR.md](docs/OPERATOR.md) 8번에 있습니다.
- `SITE_URL` 은 **`.env` 가 아니라 `process.env` 에서만** 읽습니다. `site.ts` 는
  astro.config.mjs(Node)와 src(Vite) **두 맥락에서 평가되는데 `.env` 는 Vite 쪽에만
  주입**되기 때문입니다. `.env` 에 적으면 `site:` 설정과 페이지 canonical 이 서로 다른
  주소를 쓰는 사고가 납니다. 로컬 확인은 `SITE_URL=... npm run build` 로 합니다.
  (다른 환경변수는 src 만 읽으므로 `.env` 로 충분합니다 — 이건 이 값만의 예외입니다.)
- `<title>` / `meta description` / Open Graph / hreflang / canonical 은 전부
  **`src/layouts/base-layout.astro` 가 자동 생성**합니다. 새 페이지는 `<BaseLayout>` 에
  `title` 과 (가능하면) `description` 만 넘기면 됩니다. description 을 안 주면
  `site.description` 으로 폴백합니다. **`.astro` 에 메타 태그를 직접 쓰지 마세요.**
- 공유 미리보기 이미지: `site.ts` 의 `ogImage` 에 경로를 적으면 OG/Twitter 이미지 태그가
  자동으로 붙습니다. 지금은 `/og-image.png`(1200×630) 입니다.
- **로고로 만든 이미지 3종**(`public/og-image.png`, `public/favicon.ico` 32×32,
  `public/apple-touch-icon.png` 180×180)은 `node scripts/make-og-image.mjs` 한 번으로
  다시 만듭니다. 빌드에 들어가지 않으니 **로고를 바꾸면 직접 실행**하세요.
  favicon 링크는 `base-layout.astro`·`404.astro`·`index.astro` 세 곳에 있습니다.
- `sitemap.xml` 은 `@astrojs/sitemap` 이 빌드 시 자동 생성합니다(언어 대체 링크 포함).
  `robots.txt` 는 `src/pages/robots.txt.ts` 가 생성합니다.
- 404 페이지는 `src/pages/404.astro` (언어별이 아니라 한 파일, 두 언어 병기).

### 로고

- 원본은 **`public/brand/nabl-logo.svg`(부제 포함)·`nabl-logo-mark.svg`(마크만)** 두 파일입니다.
  글자가 전부 path 라 폰트에 의존하지 않습니다. 로고를 바꿀 때는 이 두 파일만 교체하세요.
- 화면에는 `components/brand/nabl-logo.astro` 가 **인라인 SVG** 로 넣습니다
  (헤더 = 마크, About 히어로 = 전체). 원본의 고정 색 4개를 `global.css` 의
  `--color-logo-*` 변수로 바꿔 넣으므로, 다크 모드를 켤 때 변수만 바꾸면 L·부제가 보입니다.
  새 색이 들어간 SVG 로 교체하면 `FILL_TO_VAR` 에 그 색을 추가하세요(없으면 원래 색 그대로).
- **다크 모드는 아직 없습니다.** 다크 값은 `global.css` 에 주석으로만 보관해 두었습니다.
- 로고 색(`#A40000` 적색)과 사이트 강조색(`--color-brand` 크림슨 `#7c001a`)은 **다릅니다.**
  링크·버튼은 계속 크림슨이고, 로고·About 의 분야 색만 로고 색을 씁니다.

---

## 13. 콘텐츠 종류의 화면 이름은 한 파일에서만 바꾼다

논문·특허·수상·구성원처럼 **Notion 데이터베이스에 대응하는 항목의 화면 이름**은
`src/config/collections.ts` 한 곳에서만 관리합니다.

```ts
publications: { key: "publications", emoji: "📄", label_ko: "논문", label_en: "Publications" },
//                                   ^^^^^^^^^^^ 참고용. 홈페이지에는 안 나옵니다 (아래 참고)
```

- 이 파일을 고치면 **헤더 메뉴, 페이지 제목(`<h1>`), 브라우저 탭 제목(`<title>`),
  섹션 제목**이 한꺼번에 따라 바뀝니다. 페이지 파일을 찾아다닐 필요가 없습니다.
- 이름을 바꾸고 싶으면 `label_ko` / `label_en` 만 수정하세요.
  한국어 페이지는 `label_ko`, 영어 페이지는 `label_en` 이 나갑니다.
- 화면에서 쓸 때는 `collectionLabel("publications", lang)` 을 호출합니다.
  문구를 `.astro` 에 직접 쓰지 마세요.
- **`key` 값은 바꾸지 마세요.** Notion 연동 코드가 데이터 종류를 식별하는 데 쓰는
  내부 이름이라서, 바꾸면 빌드가 깨집니다. 화면에 나오는 값도 아닙니다.

### 여기 적는 이름은 "Notion DB 이름"이 아니라 "방문자용 이름"입니다

두 이름은 **일부러 다를 수 있습니다.** Notion 쪽 DB 이름은 관리자가 알아보기 쉬운 이름이고,
사이트에 보이는 이름은 메뉴 흐름상 자연스러운 말이어야 하기 때문입니다.
현재 다른 곳은 두 군데이고, 이유는 `collections.ts` 의 해당 항목 주석에도 적혀 있습니다.

| Notion DB 이름 | 사이트에 보이는 이름 | 왜 다른가 |
| --- | --- | --- |
| 🧪 연구 분야 (Research) | 🧪 연구 분야 / 🧪 Research **Areas** | 영문 상위 메뉴가 이미 "Research" 라서 그대로 쓰면 메뉴에 Research 가 두 번 나옵니다 |
| 👨‍🏫 책임교수 이력 (PI Profile) | 👨‍🏫 책임교수 / 👨‍🏫 Principal Investigator | "이력"은 그 DB가 담는 *항목*을 가리키는 말이라 메뉴 이름으로는 어색합니다 |

Notion 쪽 DB **이름**을 바꿔도 코드는 영향받지 않습니다. 코드는 이름이 아니라
`.env` 의 데이터소스 ID로 Notion을 찾습니다.
(다만 **속성(열) 이름**을 바꾸면 `src/lib/notion/schema-*.ts` 를 함께 고쳐야 합니다.)

### 이모지는 홈페이지에 표시하지 않습니다

`COLLECTIONS` 의 각 항목에는 `emoji` 값이 들어 있지만, **이것은 Notion DB 아이콘과
맞춘 참고용이고 홈페이지에는 표시하지 않습니다.** Notion 쪽 DB 를 찾을 때 눈으로
대조하는 데 쓰려고 남겨 둔 값입니다. 지우지 마세요.

표시 여부는 `collections.ts` 맨 위의 두 스위치가 결정하고, **현재 둘 다 꺼져 있습니다.**

| 스위치 | 적용 범위 | 현재 값 |
| --- | --- | --- |
| `SHOW_EMOJI_NAV` | 헤더 메뉴 (데스크톱·모바일·드롭다운) | `false` |
| `SHOW_EMOJI_HEADING` | `<title>`, 페이지 제목(`<h1>`), 섹션 제목 | `false` |

다시 켜고 싶으면 해당 스위치만 `true` 로 바꾸면 됩니다. 코드를 더 고칠 것은 없습니다.
개별 항목만 빼려면 그 항목의 `emoji` 를 `""` 로 두세요.

화면 문구에 이모지를 **직접 써 넣지 마세요.** 넣어야 할 일이 생기면 이 표를 거치게
하세요. 그러지 않으면 "이모지 끄기" 가 한 곳에서 안 됩니다.
(화살표 `→`·`←` 와 `©` 는 이모지가 아니라 활자 기호이므로 이 규칙과 무관합니다.)

---

## 14. Notion 속성(열) 이름과 파생 규칙

Notion 각 DB의 **속성(열) 이름**은 `src/lib/notion/schema-people.ts` (구성원·PI) 와
`src/lib/notion/schema-work.ts` (연구·과제·논문·특허·수상·소식·자료) 에만 적혀 있습니다.
Notion 에서 **열 이름을 바꾸면 이 두 파일을 함께 고쳐야** 합니다.
(DB **이름**은 바꿔도 코드에 영향이 없습니다 — 13번 항목 참고)

### 화면에 표시하지 않는 속성

아래 속성은 타입 정의와 매퍼에 담아만 두고 **화면에는 내보내지 않습니다.**
나중에 쓸 일이 생겼을 때 다시 Notion 을 뒤지지 않도록 미리 연결해 둔 것입니다.

| DB | 속성 | 종류 | 메모 |
| --- | --- | --- | --- |
| 논문 | `Personal_grant` | checkbox | 내부용 |
| 논문 | `Funding_projects` | relation → 과제 | 사사 과제 |
| 과제 | `Grant_number` | rich_text | 내부용 |
| 과제 | `Publications` | relation (역방향) | `Funding_projects` 의 반대쪽 |

### 언어 짝이 있는 속성 — 접미사 없는 쪽이 영문

구성원 DB 의 `연구 주제`·`연구 설명` 은 **속성 이름만 한글이고 값은 영문** 칸입니다.
한글 값은 `_ko` 접미사 쪽(`연구 주제_ko` / `연구 설명_ko`)에 들어갑니다.
11번 항목의 규칙(영문 = 기본 필드명, 한글 = `_ko`)과 같습니다.

> 한동안 Notion 에 영문 칸이 없어서 매퍼가 영문 필드를 **항상 빈 문자열**로 두고
> `_ko` 로 폴백하던 임시 처리가 있었는데, **이제 양쪽 칸이 다 있어 없어졌습니다.**
> 한쪽이 비어 있으면 `localizedText` 가 반대 언어로 폴백하는 평소 규칙만 적용됩니다.
> (`Position` / `Office` 도 같은 짝 구조이고, 이쪽은 접미사 없는 이름이 영문입니다.)

`연구 설명` 은 rich_text 지만 **평문으로만** 씁니다. `text()` 가 조각의 `plain_text` 만
이어 붙이므로 굵게·링크 서식은 버려집니다. 속성이 없거나 비어 있어도 `text()` 가
빈 문자열을 돌려주므로 빌드가 깨지지 않고, 화면에서는 그 영역을 **아예 렌더하지
않습니다**(빈 줄이 생기지 않게).

| 화면 | 표시 |
| --- | --- |
| 구성원 목록 카드 | 이름·직책 → 연구 주제 → N·A·B·L 칩 → 연구 설명 **앞 3줄**(개조식). 줄바꿈 없는 문단은 3줄에서 말줄임 |
| 구성원 상세 페이지 | 「주요 연구·담당 업무」 블록에 **전체** (16번 항목) |
| 책임교수 페이지 (`/members/pi`) | 같은 블록, 같은 컴포넌트 |

**`연구 설명` 은 한 줄 = 한 항목**(`<ul><li>`)으로 그립니다(2026-12-14, `components/bullet-text.astro`).
줄바꿈이 없는 기존 문단은 문단 하나로 그대로 나옵니다. 값 안의 HTML 태그는 렌더하지 않고 지우며
(`<br/>` 는 줄바꿈), `\[` `\]` 의 백슬래시는 지웁니다(`lib/bullets.ts`, `tests/bullets.test.ts`).

책임교수는 목록 카드에 나오지 않습니다(전용 페이지가 따로 있어 목록에서 제외).
`/members/pi` 와 `/members/<slug>` 두 곳에서 보입니다.

구성원 상세 페이지의 `<meta description>` 은 **두 언어가 같은 규칙**을 씁니다 —
연구 설명 → 없으면 연구 주제 → 그것도 없으면 사이트 기본 설명.
`localizedText` 가 그 언어 값을 돌려주므로 영문 페이지에는 영문 설명이 나갑니다.

> **언어 분기는 되살리지 마세요.** 예전에는
> `(lang === "ko" ? description : null) ?? topic` 처럼 **한국어 페이지에서만** 연구
> 설명을 쓰는 분기가 있었습니다. 그때는 「연구 설명」에 한국어만 들어 있어서,
> 분기가 없으면 영문 페이지의 메타 설명까지 한국어 문장으로 채워졌기 때문입니다.
> **`연구 설명` / `연구 설명_ko` 언어 짝이 생기면서 그 임시방편은 불필요해졌습니다.**
> 지금은 두 언어 모두 자기 언어 값으로 나가고, 한쪽이 비면 평소 폴백 규칙만 걸립니다.

책임교수 페이지(`/members/pi`)의 메타 설명은 연구 설명을 쓰지 않습니다 —
페이지 고정 문구(ui 사전 `pi.lede`)입니다.

### 연구 분야 (Research DB) — 목록·상세 규칙

Notion Research DB 한 곳에 `Scope`(연구 범위)와 `Theme`(세부 주제)이 같이 들어 있고,
화면에서 쓰는 방식이 다릅니다. 가르는 규칙은 `src/lib/research.ts` 한 곳에 있고
`tests/research.test.ts` 가 지킵니다.

| Category | 소개 페이지(`/about`) | 상세 페이지 |
| --- | --- | --- |
| `Scope` | **Research Scope 카드** (제목 + 설명) | 만들지 않음 |
| `Theme` | **N·A·B·L 스트립 + 분야 패널** (큰 글자·제목·반대 언어 부제·설명·Keywords·Image) | **공개 + Slug 있음** 일 때만 |

둘 다 `Order` 오름차순이고 값이 없으면 맨 뒤입니다.
**`/research` 에는 이제 Scope·Theme 가 없습니다** — 연구 과제만 남았고(논문은 연구성과 › 논문에만),
헤더 메뉴의 "연구 범위"·"연구 분야" 는 `/about#scope`·`/about#areas` 로 갑니다(`nav.ts`).
분야 상세(`/research/<slug>`)는 그대로이고, About 패널 제목이 그쪽으로 링크합니다.

**`Description` 의 줄바꿈과 주소** — `
` 은 화면에서 줄바꿈, `www.…`·`http(s)://…`·`.kr/.com/.org/.net`
으로 끝나는 맨 도메인은 새 탭 링크(`rel="noopener"`)가 됩니다(2026-12-10). 규칙은 `src/lib/linkify.ts`,
그리는 것은 `components/linked-text.astro` 하나이고 About 패널·Scope 카드·홈 카드·분야 상세가 같이 씁니다.
홈 카드는 줄 수 제한 없이 전문을 보여 줍니다.

About 의 화면 규칙(패널 앵커·반대 언어 부제·Code → 색)은 `src/lib/about-areas.ts`
한 곳에 있고 `tests/about-areas.test.ts` 가 지킵니다.

| Code | 색 토큰 (`global.css`) | 값 |
| --- | --- | --- |
| N | `--color-area-n` | `#A40000` |
| A | `--color-area-a` | `#17375E` |
| B | `--color-area-b` | `#2D5C8F` (로고상 A 와 같은 네이비라 한 단계 밝게) |
| L | `--color-area-l` | `#0B0B0C` |
| 그 밖 | `--color-ink-subtle` | 중립 회색 (빌드는 깨지지 않음) |

`Topics` 관계(개인 연구 DB)는 아직 쓰지 않습니다 — 개인 연구 DB 를 붙일 때 패널 아래
하위 주제 목록으로 넣을 자리입니다.

**상세 페이지는 `공개(Publish) + Category=Theme + Slug 있음` 세 조건을 모두 만족할 때만**
만듭니다 (`themeDetailPages`). Slug 가 겹치면 먼저 온 행만 만듭니다 — 같은 경로를 두 번
만들면 빌드가 죽기 때문입니다(15번 항목).

**미공개 행도 목록 카드와 구성원 페이지에는 이름이 나옵니다.** 공개 전에 그 영역이
비어 보이지 않게 하려는 것이고, 링크만 걸지 않습니다. 링크 여부는 목록·구성원 페이지
양쪽이 같은 함수(`hasDetailPage`)로 판단하므로 한쪽만 어긋나는 일이 없습니다.

상세 페이지 구성: 제목(+Code) → 본문(`Description`) → `Keywords` 태그 →
소속 연구원(`Members` relation, 공개된 사람만·Slug 있는 사람만 링크) →
관련 과제(`Projects` relation). 과제는 상세 라우트가 없어 이름만 보여 줍니다.

`Topics` 관계는 아직 쓰지 않습니다.

**빌드 경고** (`notion/validate-rows.ts` 의 `checkResearchAreas`, 전부 경고)

| 경고 | 조치 |
| --- | --- |
| 공개인데 Slug 없음 | Slug 를 채움 (없으면 상세 페이지가 안 생김) |
| 공개인데 Description 양쪽 다 빔 | 본문이 비므로 한쪽이라도 채움 |
| Slug 중복 | 하나만 상세 페이지가 생김 |
| Slug 가 `publications` | 옛 주소 `/research/publications` 의 301 이동 규칙에 걸려 상세 페이지가 안 열리므로 다른 값으로 |

### 현재 구성원 / Alumni 는 `구성원 상태` 로 갈린다

구성원 DB 하나에서 둘 다 나옵니다. 가르는 규칙은 `src/lib/members.ts` 한 곳이고
`tests/members.test.ts` 가 지킵니다.

| `구성원 상태` | 어디에 |
| --- | --- |
| `재직·재학` · `휴학` · `수료` | **현재 구성원** — `/members`(랩 연구원) 유형별 카드, 상세 페이지 생성 |
| `졸업` · `퇴직·퇴실` | **Alumni** — `/members/alumni` 에만. 상세 페이지 없음 |
| 그 밖의 값 | **양쪽 모두에서 빠지고** 빌드 로그에 경고. 조용히 현재 구성원으로 섞이는 쪽이 더 위험하기 때문입니다 |

**`members` 를 화면에 직접 쓰지 마세요.** 졸업생까지 들어 있습니다. 현재 구성원은
`currentMemberList`, 졸업생은 `alumni` 를 씁니다 (둘 다 `content.ts` 가 파생).
홈 "연구원" 카운터도 `currentMemberList` 를 셉니다.

Alumni 그룹은 `학위`(multi_select)로 가릅니다 — `Ph.D.` 가 있으면 **Ph.D. Alumni**,
없으면 **M.S. Alumni**. 둘 다 가진 사람은 Ph.D. 쪽에만 한 번 나옵니다.
각 그룹은 `졸업 연도` 내림차순(없는 사람은 맨 뒤), 같으면 `영문명` 오름차순입니다.
졸업생은 사진·연구 소개가 없어 이름과 `학위 이력`만 목록으로 보여 줍니다.

### 상세 페이지 링크는 "그 페이지가 실제로 있는지" 로 가른다

구성원 카드는 `content.ts` 의 **`memberDetailIds`** 에 있을 때만 링크합니다.
slug 가 아니라 **id** 로 담는 이유: slug 가 겹치면 두 번째 사람은 상세 페이지가 없는데
slug 값 자체는 (첫 번째 사람의) 유효한 경로여서, slug 로 판단하면 그 사람 카드가
**남의 페이지로** 링크됩니다. 경로 생성과 같은 `withUniqueSlug` 를 써서 둘이 어긋나지
않습니다. 연구 분야 링크를 `publish` 로 가르는 것과 같은 방식입니다.

### 구성원의 연구 분야는 relation 으로 읽는다

구성원 DB 의 **`연구 분야 (Research)`** (relation → Research DB) 를 씁니다.
이름이 거의 같은 다중선택 **`연구 분야`** 가 아직 남아 있으니 혼동하지 마세요.

| 속성 | 타입 | 지금 쓰는가 |
| --- | --- | --- |
| `연구 분야 (Research)` | relation (dual, 역방향은 Research 의 `Members`) | **예 — 이것만 읽습니다** |
| `연구 분야` | multi_select | **읽지 않습니다.** Notion 에서 삭제 예정인 옛 속성 |

**`Category=Theme` 행만** 화면에 씁니다. 인덱스에 없는 id(삭제된 행)나 Scope 행은
조용히 건너뜁니다 — 데이터 한 칸 때문에 빌드가 깨지지 않게 합니다(15번 항목).
Scope 가 연결돼 있으면 화면에서는 빠지지만 빌드 로그에 경고가 남습니다.

**조인 방식** — relation 은 page id 만 줍니다. Research DB 를 **한 번** 읽어
id→행 맵(`RelationIndex.research`)을 만들고 조인합니다. 구성원 수만큼 재조회하지
마세요 (`notion/query.ts`).

**`research` 맵만 미공개 행까지 담습니다.** 다른 relation 맵은 공개 항목만 담는데,
연구 분야는 공개 전에도 구성원 페이지에 이름을 보여 줘야 해서입니다. 그래야 분야를
공개하기 전에도 그 영역이 비어 보이지 않습니다. 대신 `publish` 를 같이 담아,
**링크를 걸지 말지는 화면이 판단**합니다 — 공개됐고 Slug 가 있을 때만
`/research/<slug>`(한국어 `/ko/research/<slug>`) 로 링크합니다.

상세 라우트는 `src/pages/[...lang]/research/[slug].astro` 입니다. 링크 조건이 상세 페이지
생성 조건과 같은 함수(`hasDetailPage` / `themeDetailPages`)를 쓰므로, 공개했는데 404 가
나가는 일이 없습니다.

**빌드 경고 2종** (`notion/validate-rows.ts` 의 `checkMemberResearchAreas`, 전부 경고이고
빌드를 멈추지 않습니다. `tests/member-research-areas.test.ts` 가 지킵니다)

| 경고 | 조치 |
| --- | --- |
| 관계가 `Category=Scope` 행을 가리킴 | 구성원에게는 `Theme` 행만 연결 |
| 관계 대상 행에 Slug 없음 | Research 행의 `Slug` 를 채움 (없으면 이름만 표시) |

**관계가 비어 있는 것은 정상입니다**(2026-12-14). N·A·B·L 어디에도 속하지 않는 연구원이 있어 경고하지
않고, 화면은 목록 카드의 칩 줄과 상세 페이지의 「연구 분야」 블록을 제목까지 통째로 숨깁니다.

### 값을 그대로 쓰지 않고 계산하는 것들

같은 규칙이 여러 화면에 나오므로, 규칙은 **각 규칙마다 파일 하나**에 모아 두었습니다.
화면(`.astro`)에 규칙을 다시 쓰지 마세요.

| 규칙 | 어디에 | 내용 |
| --- | --- | --- |
| 논문 연도 | `src/lib/publications.ts` | `Published_date`(게재일) 의 연도 → 없으면 `Year` 숫자 → 둘 다 없으면 **"연도 미상"**. 같은 연도 안은 게재일 최신순, 날짜 없으면 뒤로 |
| 특허 등록/출원/미표시 | `src/lib/patents.ts` | 아래 "특허 분류 규칙" 참고 |
| 과제 목록 정렬·기간 | `src/lib/projects.ts` | 아래 "연구 과제 목록 규칙" 참고 |

논문 연도 규칙은 **`src/lib/content.ts` 가 데이터를 넘겨줄 때 한 번** 적용합니다.
Notion 매퍼 안에서 계산하면 `src/data/` 의 JSON 폴백에는 규칙이 적용되지 않아
두 출처가 어긋나기 때문입니다.

### 연구 과제 목록 규칙

**탭 3개** — `/research#projects` 는 Notion `Category`(select)로 탭을 가릅니다.
규칙은 `src/lib/project-tabs.ts` 한 곳, `tests/project-tabs.test.ts` 가 지킵니다.

| 탭 (해시) | 들어가는 과제 |
| --- | --- |
| 국가연구과제 `#national` (기본) | `국가연구과제` 이면서 진행 중 |
| 완료국가과제 `#national-completed` | `국가연구과제` 이면서 종료 |
| 기타과제 `#other` | `기타과제` 전체 (진행·종료 무관) + `Category` 가 비었거나 모르는 값 |

Notion `Category` 선택지는 **`국가연구과제` / `기타과제` 두 개**입니다(2026-12-01 정리).
탭 이름 옆에 건수를 표시합니다. 예전 해시 `#internal` 은 기타과제, `#completed` 는
완료국가과제를 엽니다(`LEGACY_TAB_HASHES` → 보이지 않는 앵커). 지원 기관이 비면
그 줄은 기간만 나옵니다.

- 탭은 **JS 없이** URL 해시 + CSS(`:target`·`:has()`)로 바뀝니다(`components/project-tabs.astro`).
  해시가 없거나 `:has()` 를 못 쓰는 브라우저에서도 국가연구과제 목록은 항상 보입니다.
- `Category` 가 비었거나 철자가 다르면 기타과제 탭에 나오고 빌드 경고가 납니다.
  모든 과제는 반드시 한 탭에 들어갑니다.
- "진행 중" 은 아래 `isOngoing` 입니다. Notion 수식 `Sort_group`(0 = 진행)과 뜻은 같지만
  수식 값은 쓰지 않습니다(아래 "쓰지 않는 Notion 속성").

각 탭 안은 연도 그룹 헤딩 없이 **한 줄로 이어진 목록**이고, 진행 중인 과제만
배지로 구분합니다. 규칙은 전부 `src/lib/projects.ts` 의 순수 함수에 있고
`tests/projects.test.ts` 가 지킵니다 (`npm test`).

**진행 중 판정** (`isOngoing`) — 아래 중 하나라도 해당하면 진행 중입니다.

| 조건 | 메모 |
| --- | --- |
| `Status` 가 `Ongoing` | 종료 예정일이 있어도 진행 중으로 봅니다 |
| `End_date` 가 비어 있음 | 종료 예정일을 아직 모르는 과제 |
| `End_date` ≥ 빌드 날짜 | 빌드 날짜는 **Asia/Seoul** 기준 (`seoulBuildDate`) |

`Planned` 는 진행 중이 아니고, 종료 그룹과 같은 규칙으로 정렬됩니다.

> **진행 중 판정은 "마지막 빌드 시점" 기준입니다.** 과제가 끝나면 Notion 을 고치고
> 재배포해야 목록이 따라옵니다. 서버가 없는 정적 사이트라 날짜가 지나는 것만으로는
> 화면이 바뀌지 않습니다.

**정렬** (`sortProjects`) — ① 진행 중이 맨 위 → ② `Start_date` 내림차순(늦게 시작한
과제가 위, 기간이 겹쳐도 이 규칙만) → ③ 같으면 `End_date` 내림차순(`End_date` 없는
항목이 위) → ④ 그것도 같으면 표시 제목순. `Start_date` 가 없는 항목은 각 그룹 맨 아래.

**기간 표시** (`formatPeriod`) — 연도.월만 쓰고 일은 쓰지 않습니다.

| 경우 | 표시 |
| --- | --- |
| 종료된 과제 | `2020.03 – 2023.02` |
| 진행 중 + 종료 예정일 있음 | `2021.06 – 2028.02` |
| 진행 중 + 종료일 없음 | `2021.06 – Present` / `2021.06 – 진행 중` |
| 시작·종료가 같은 달 | `2020.03` |
| `Start_date` 없음 | 기간 줄을 렌더하지 않음 |

구분 기호는 en dash(`–`) 양옆 공백 한 칸입니다.

**쓰지 않는 Notion 속성** — `Sort_group`(수식) 과 `Order`(숫자) 는 목록 정렬에
**쓰지 않습니다.** 수식 결과는 API 응답 시점에 따라 달라질 수 있어 빌드 결과가
흔들립니다. 속성은 Notion 에 남아 있으니 무시만 하세요.

**날짜 문자열을 `Date` 로 바꾸지 마세요.** `new Date("2021-03-01")` 은 UTC 자정으로
해석돼 서울 기준으로 찍으면 전월(2월)로 밀립니다. 연·월은 문자열에서 직접 떼어 내고,
날짜 비교는 `"YYYY-MM-DD"` 문자열 비교로 합니다 (그대로 대소가 맞습니다).

### 특허 분류 규칙

위에서부터 먼저 걸리는 것으로 정합니다.

| 순서 | 조건 | 결과 |
| --- | --- | --- |
| 1 | `Status` 가 `Expired` | **홈페이지에 표시하지 않음** — `Publish` 가 켜져 있어도 빠집니다 |
| 2 | `Registration_number` 나 `Registration_date` 가 있음 | **등록** |
| 3 | 그 외 | **출원** |

2·3번은 `Status` 선택지 철자에 의존하지 않습니다. 선택지 이름이 하나 바뀌는 순간
조용히 틀린 목록이 나오기 때문입니다. `Status` 는 화면에 뱃지로 보여 줄 때만 씁니다.

1번만 예외로 `Status` 값을 봅니다 (만료 여부를 알려 주는 다른 속성이 없습니다).
이쪽은 철자가 바뀌어도 **항목이 다시 보이게 될 뿐**이라 눈에 띕니다.
만료된 특허가 계속 보이면 Notion 의 `Status` 선택지 이름이 바뀐 것이니
`src/lib/notion/schema-work.ts` 의 `PATENT_STATUS` 를 맞춰 주면 됩니다.

특허를 **일시적으로** 숨기고 싶을 때는 `Status` 를 건드리지 말고 그 행의 `Publish`
체크를 끄세요. `Expired` 는 "만료된 특허" 라는 사실을 적는 자리입니다.

### 목록 필터는 JS 없이 정적 경로로 만듭니다

정적 사이트라서 `?year=2023` 같은 **URL 쿼리는 빌드 시점에 읽을 수 없습니다**
(읽으려면 브라우저 JS 가 필요합니다). 그래서 필터는 경로를 따로 만들고, 데이터가
있는 조합만 생성합니다 — 죽은 링크가 생기지 않고, 경로 그대로 공유·검색이 됩니다.

| 경로 | 보이는 것 |
| --- | --- |
| `/achievements/publications` | 논문 전체 · 전체 연도 |
| `/achievements/publications/international` | 분류만 |
| `/achievements/publications/2023` | 연도만 |
| `/achievements/publications/international/2023` | 분류 + 연도 |
| `/achievements/patents` | 특허 **등록** (기본) |
| `/achievements/patents/filed` | 특허 **출원** |

논문은 **연구성과(`/achievements`) 아래**입니다(2026-11-26 이동). 옛 `/research/publications/…`
는 `public/_redirects` 가 같은 필터 경로 그대로 301 이동시킵니다.

필터 바는 선택지가 하나뿐이면 스스로 숨습니다 (전체 목록과 같아지므로).
Notion 에 새 분류나 새 연도가 들어오면 버튼이 자동으로 늘어납니다.

---

## 15. 외부 데이터의 불완전한 항목이 빌드를 깨뜨리면 안 된다

**원칙: 노션 항목 하나에 필드가 빠져 있어도 사이트 전체 빌드는 성공해야 합니다.**
그 항목만 건너뛰고 빌드 로그에 경고를 남깁니다.

콘텐츠를 채우는 사람은 코드를 모릅니다. 필드 하나를 빠뜨렸을 때 사이트가 죽으면
원인을 찾을 수도, 되돌릴 수도 없습니다. 반대로 그 항목만 조용히 빠지면 나머지
사이트는 계속 살아 있고, 로그를 보고 고치면 됩니다.

### 실제로 났던 사고 (이 규칙이 생긴 이유)

소식 한 건의 `Slug` 가 비어 있었습니다. `/[lang]/news/[slug]`(당시 구조) 가 빈 slug 로 경로를
만들자 `/en/news/` 가 되어 **목록 페이지 `/en/news` 와 충돌**했고, 빌드 전체가
`TypeError: Missing parameter: lang` 으로 죽었습니다. 상세가 아니라 **목록이** 죽어서
원인을 찾기도 어려웠습니다.

### 어떻게 지키는가

| 층 | 어디에 | 하는 일 |
| --- | --- | --- |
| 1. 매퍼 | `src/lib/notion/map-*.ts` | 제목이 빈 행은 `null` 을 돌려 건너뜁니다 |
| 2. **필수 필드 검증** | `src/lib/required-fields.ts` | 타입별 필수 필드가 빈 항목을 걸러 내고 `[skip]` 경고를 남깁니다 |
| 3. 라우트 가드 | `[slug].astro` 의 `withUniqueSlug()` | 빈·중복 slug 로는 경로를 만들지 않습니다 (경로 충돌 방지) |

2번은 **`src/lib/content.ts` 에서 부릅니다.** Notion 매퍼 안에서 걸러 내면
`src/data/` 의 JSON 폴백에는 규칙이 안 걸려 두 출처가 어긋납니다 (논문 연도 규칙과
같은 이유 — 14번 항목 참고).

3번은 2번이 있어도 **남겨 둡니다.** 빈 slug 는 경고로 끝나는 문제가 아니라 빌드를
죽이는 문제라서, 두 층에서 막습니다.

### 페이지 문구는 Notion 「📝 페이지 문구 (Site Content)」 DB 에서 온다

화면에 박혀 있던 소개·비전 문단을 코드 수정 없이 고치기 위한 DB 입니다.
코드는 **`Key`** 로 찾고, 같은 Key 가 여러 행이면 **`Order` 오름차순 문단 배열**이 됩니다.
조회는 `src/lib/site-content.ts` 의 `paragraphs(siteContent, key, lang)` 하나만 씁니다
(한 문단만 필요하면 `oneParagraph`).

| Key | 쓰이는 곳 | 폴백 |
| --- | --- | --- |
| `home.hero.tagline` | 홈 히어로 한 줄 소개 (+ 홈 meta description) | ui 사전 `home.hero.tagline` |
| `home.about.intro` | 홈 연구실 소개 본문 | ui 사전 `home.about.body` |
| `about.intro` | `/about` 히어로 소개. **첫 문단만** 씁니다 (2·3문단은 분야 패널과 겹쳐 화면에 안 나옴) | **없음** — 비면 영역이 사라지고 빌드 경고 |
| `about.scope.lead` | `/about` Research Scope 큰 문장 | 없음 — 비면 그 문장만 사라짐 |
| `about.areas.lead` | `/about` Research Areas 제목 문장 | 없음 — 비면 그 문장만 사라짐 |
| `about.mission` | `/about` Mission 띠 | 없음 — 비면 섹션이 사라짐 |
| `contact.location` | `/contact` 「위치」 주소 아래 문장 | 없음 — 비면 그 문장만 사라짐 |
| `contact.transit.train` · `.shuttle` · `.bus` · `.taxi` | `/contact` 「오시는 길」 4블록 본문 | 없음 — 비면 **블록째** 사라짐 (전부 비면 섹션째) |

`contact.*` 문구는 **한 줄 = 한 항목**(`<ul><li>`)으로 그리고, "콜론 + 공백" 앞을 굵은 라벨로 씁니다
(`lib/bullets.ts` + `components/bullet-text.astro`, `tests/bullets.test.ts`).
연락처의 지도 검색어·학교 안내 링크·블록 순서는 `src/config/contact.ts` 한 곳입니다.
지도는 API 키 없는 구글 임베드 + 네이버·카카오 검색 링크입니다. **연락처 페이지에는 이메일을
두지 않습니다**(2026-12-10). 푸터·홈 요약에도 이메일이 없습니다(2026-12-16) — **사이트 어디에도
`@` 형태 주소를 내보내지 않습니다.** 책임교수 주소만 `[at]` 표기로 나옵니다(16번 항목).

`Block`·`Note`·`Page` 는 **사람용 메모라 코드가 읽지 않습니다.** 속성명은
`src/lib/notion/schema-content.ts` 에만 적혀 있습니다.

히어로와 홈 소개만 ui 사전으로 폴백하는 이유: 그 두 문구는 DB 를 붙이기 전에도
사전에 있었고(= 기존 동작), 데이터소스를 설정하지 않은 로컬 개발에서도 화면이
비지 않아야 합니다. 그래서 두 키는 **사전에 남겨 둡니다** — 지우지 마세요.

`about.intro` 가 없으면 `notion/validate-rows.ts` 의 `checkSiteContentKeys` 가 경고합니다
(빌드는 통과). "비면 안 되는 Key" 가 늘면 그 파일의 `REQUIRED_CONTENT_KEYS` 에
한 줄만 더하면 됩니다.

> 예전 `src/data/about.json` 은 **삭제했습니다.** `about.*` Key 들이 그 내용을 전부 대체하고,
> 그 파일에는 더미 인물명("홍길동 교수님")이 들어 있었습니다.

### 제목이 빈 행은 조용히 사라지지 않는다

모든 매퍼는 제목이 비면 `null` 을 돌려 그 행을 건너뜁니다. 사이트가 깨지지 않게 하는
규칙이지만, 로그가 없으면 운영자는 왜 항목이 안 보이는지 알 수 없습니다. 그래서
**공개됐는데 제목이 빈 행**은 `src/lib/notion/titleless.ts` 가 전 컬렉션에서 찾아
`[skip]` 경고를 남깁니다 (빌드는 통과).

제목이 없어 이름을 쓸 수 없으므로 `Slug` → 날짜 → `page id` 순으로 어느 행인지 가리킵니다.

**새 DB 를 붙일 때**(예: 개인 연구 Personal Research)는 `titleless.ts` 의 `SPECS` 에
한 줄, `query.ts` 의 `checkAllTitleless` 인자에 한 줄만 더하면 됩니다. 경고 문구나
판정 로직은 건드리지 않습니다.

`titleProps` 는 **그 컬렉션 매퍼의 `null` 조건과 똑같이** 맞춰야 합니다. 어긋나면
"빠졌다고 경고했는데 화면에는 있는" 거짓 경고가 납니다. 컬렉션마다 다른 점:

| 컬렉션 | 공개 칸 | 제목 속성 |
| --- | --- | --- |
| 구성원 | **`홈페이지 공개`** | **`이름`** 하나만 (영문명이 있어도 매퍼가 버립니다) |
| 논문 | `Publish` | **`이름`** / `Title_ko` (`Title` 이 아닙니다) |
| 책임교수 이력 | `Publish` | `Content` / `Content_ko` |
| 그 밖에 | `Publish` | `Title` / `Title_ko` |

### 타입별 필수 필드

"없으면 화면이 깨지거나 그 항목을 읽을 방법이 없는 것" 만 필수로 둡니다.
비어도 화면이 멀쩡한 값(연구 주제, 설명, 지원 기관 …)은 필수가 아닙니다.

| 타입 | 필수 | 왜 |
| --- | --- | --- |
| 소식 | `slug`, `date` | 본문이 상세 페이지에만 있어 slug 가 없으면 읽을 수 없고, 빈 slug 는 빌드를 깨뜨립니다. `date` 가 없으면 화면에 `Invalid Date` 가 찍힙니다 |
| 공개 자료 | `title`, `slug` | 상세 경로가 slug 로 만들어집니다 (소식과 같은 위험) |
| 특허 · 수상 · 기타 성과 | `title`, `date` | 날짜가 없으면 연도 그룹이 `NaN` 이 됩니다 |
| 구성원 | `이름` 만 | 아래 참고 |
| 논문 · 연구 분야 · 연구 과제 | `title` 만 | 연도·시작일이 없어도 각각 "연도 미상" / 목록 맨 아래로 정상 처리됩니다 |

**구성원의 `직책·과정` 과 `Slug` 는 일부러 필수가 아닙니다.** 직책이 없는 구성원도
목록에 그대로 보여 주기로 정했고(정렬에서 맨 뒤), 필수로 만들면 그 사람이 사이트에서
사라집니다. Slug 가 없으면 상세 페이지만 만들지 않고 카드는 그대로 나옵니다.

### Slug 를 제목에서 자동 생성하지 않습니다

- 한글 제목은 URL 에 쓸 수 없고, 음역 라이브러리를 넣는 것은 9번(의존성 최소)에 어긋납니다
- **Slug 는 공개 후 바꾸지 않는 영구 주소입니다.** 제목에서 만들면 제목이 바뀔 때
  주소가 흔들리거나 낡은 주소가 남습니다
- 중복이 나면 `-2` 같은 꼬리를 붙여야 하는데, 의미 없는 주소가 됩니다
- 자동 생성은 입력 누락을 **숨깁니다.** 건너뛰고 경고하면 드러납니다

### 목록 페이지는 0건이어도 반드시 생성됩니다

목록 페이지의 `getStaticPaths` 는 **데이터가 아니라 언어 목록**으로 경로를 만듭니다
(`localePaths`). 그래서 항목이 0건이어도 페이지가 나오고 빈 상태 화면(`EmptyState`)이
보입니다. 목록 페이지에서 데이터로 경로를 만들지 마세요.

필터가 붙은 목록(`[...filters]`, `[...view]`)도 선택지 목록으로 경로를 만들므로
0건에서도 생성됩니다. **데이터로 경로를 만드는 것은 상세 페이지(`[slug]`)뿐**이고,
그쪽은 0건이면 페이지가 없는 것이 맞습니다.

`npm test` 가 이 규칙들을 지킵니다 (`tests/required-fields.test.ts`).

---

## 16. 인물 페이지(책임교수·구성원 상세)는 블록을 공유한다

`/members/pi` 와 `/members/<slug>` 는 **같은 컴포넌트를 쓰는 같은 구조**입니다.
한쪽에만 손대면 두 화면이 어긋나므로, 공통 블록은 `src/components/person/` 에만 두고
PI 전용 컴포넌트를 따로 만들지 마세요.

| 블록 | 컴포넌트 | 두 화면 |
| --- | --- | --- |
| 신원 (사진·이름·직위·소속·이메일·연구실·전화·외부 링크) | `person/identity.astro` | 공통 |
| 연구 주제 → 연구 분야 카드 → 주요 연구·담당 업무 (이 순서로 3블록) | `person/research-blocks.astro` (카드는 `person/research-areas.astro`) | 공통 |
| 학력 / 경력 / 대외 활동 | `person/timeline.astro` | 책임교수만 |
| 수상 (`#awards`, 맨 아래) | `person/award-list.astro` | 책임교수만 |
| 학위 이력 | 상세 페이지 안에서 직접 | 구성원만 |

섹션 제목 틀(위쪽 구분선 + 작은 대문자 제목)은 `person/section-block.astro` 하나입니다.

**책임교수 식별** — `직책·과정` 이 **`책임교수`** 인 행입니다
(`content-helpers.ts` 의 `isPiPosition`, 값 목록 `PI_POSITIONS`). 문자열로 직접 비교하지 마세요.
PI 페이지, 랩 연구원 목록에서 빼기, 이메일 공개 예외(`publicEmail`)가 모두 이 함수를 씁니다.
옛 값 `지도교수` 는 2026-12-07 Notion 선택지에서 삭제되어 더 이상 인식하지 않습니다.
`/members` 에는 책임교수 카드가 없습니다(2026-12-07 삭제) — 메뉴의 '책임교수' 가 `/members/pi` 입니다.

**수상** — 독립 메뉴·페이지(`/achievements/awards`)를 없애고 책임교수 페이지 맨 아래로
옮겼습니다(2026-11-26). Awards DB 의 공개 행 중 **`Recipient` 에 책임교수가 들어 있는 행만**,
날짜 최신순입니다(`lib/person.ts` 의 `awardsOf`, 타입의 `recipientIds`). 0건이면 섹션을
숨깁니다. 옛 주소는 `public/_redirects` 가 `/members/pi#awards` 로 301 이동시킵니다.
홈의 수상 통계·최근 수상 섹션도 같이 없앴습니다.

**두 칸 배치** — 왼쪽 사이드바(신원 블록) + 오른쪽 본문(나머지 블록).
틀은 `person/profile-layout.astro` 하나이고 두 화면이 같이 씁니다.

| 화면 폭 | 사이드바 |
| --- | --- |
| 901px 이상 | 260px 고정폭, 스크롤해도 따라옴 (`sticky`, 위에서 40px) |
| 900px 이하 | sticky 를 풀고 전체 폭으로 본문 위에 쌓임 (휴대폰에서 사진이 화면을 가리지 않게) |

**이미지 맞춤 원칙 — 사람 사진은 `contain`, 배너·커버·썸네일은 `cover`**

| 종류 | 방식 | 왜 | 어디 |
| --- | --- | --- | --- |
| 사람 사진 | `object-contain` | 얼굴이 잘리면 안 됨 | `components/person-photo.astro` (구성원 카드·상세·책임교수) |
| 배너·커버·썸네일 | `object-cover` | 가로로 꽉 차야 함 | 소식 목록 커버, 연구 분야 상세 이미지, About 분야 패널 그림 |

사람 사진(`person-photo.astro`)은 **어떤 비율로 올려도 잘리지 않아야 합니다.**

- `object-cover` 금지. 배경·테두리·둥근 마스크도 두지 않습니다 — 배경을 지운
  투명 PNG 가 상자에 갇혀 보이기 때문입니다.
- 사이드바(책임교수·구성원 상세): 폭에 맞추고 높이는 원본 비율(`h-auto`),
  최대 `320px`. sticky 사이드바가 노트북 화면 세로를 넘으면 아래 연락처가 안 보이므로
  이 값을 키우지 마세요. 화면 높이에 따라 sticky 를 켜고 끄는 방식은 쓰지 않습니다
  (창 크기에 따라 동작이 달라지면 버그로 보입니다).
- 구성원 목록 카드(`fixedBox`): 높이 `220px` 의 보이지 않는 상자 안에 가운데 정렬.
  잘리지 않으면서 카드 높이가 일정합니다.
- 사진이 없으면 사람 실루엣 SVG(`#C9D2DA`, `aria-hidden`)를 그립니다.
- 빌드에서 리사이즈·크롭하지 않습니다. 올린 원본을 그대로 씁니다.

- **내용이 0건인 블록은 제목까지 아예 렌더하지 않습니다.** 빈 제목만 남으면
  "데이터가 빠졌다"가 아니라 "원래 없는 항목"처럼 보입니다.
- 직위 한 줄은 `Position` → 없으면 **직책·과정 라벨**(박사과정 등) → 둘 다 없으면
  줄을 숨깁니다 (`positionLine`).
- **연구원 이메일·휴대전화는 홈페이지에 내보내지 않습니다(노션 내부용).** 화면에서 숨기는
  게 아니라 매퍼가 읽지 않습니다 — `Mobile` 은 아예 읽지 않고, `e-mail` 은 **책임교수 행만**
  `Member.publicEmail` 로 담습니다(나머지는 빈 문자열). 빌드 결과 어디에도 연구원 주소가
  남지 않아야 하므로 `email` 필드를 되살리거나 숨김(`display:none`)·data 속성으로 우회하지
  마세요. `tests/member-privacy.test.ts` 가 지킵니다.
- **책임교수 이메일은 `name[at]korea.ac.kr` 형식으로만 보입니다**(`lib/person.ts` 의 `displayEmail`,
  2026-12-10). 스팸 수집 방지용이라 `mailto:` 링크도 걸지 않습니다. Notion 값은 `@` 그대로입니다.
- 연구실·전화번호는 **Notion 값만** 씁니다. 코드에 호실을 적지 마세요
  (예전에 `Room 321` 이 하드코딩돼 실제 호실과 달랐던 적이 있습니다).
- 연구 분야 카드는 **`Publish` 가 켜진 항목만 링크**가 걸립니다. 꺼져 있으면 카드만
  보이고 링크는 없습니다 — 상세 페이지가 없는 곳으로 보내지 않기 위해서입니다.
- 경력은 **`End_year` 가 비어 있으면 현직**, 값이 있으면 이전 경력으로 갈립니다
  (`careerGroups`). 현직은 연도를 굵게 강조하고, 연도 칸은 `tabular-nums` 로 폭을
  고정해 줄이 흔들리지 않게 합니다.
- 규칙은 전부 `src/lib/person.ts` 의 순수 함수에 있고 `tests/person.test.ts` 가
  지킵니다 (`npm test`). 화면(`.astro`)에 규칙을 다시 쓰지 마세요.
