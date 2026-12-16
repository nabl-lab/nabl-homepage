/**
 * 한국어 UI 문구 — 페이지별. `en-pages.ts` 와 키가 정확히 일치해야 한다.
 */
const koPages = {
  // 홈
  "home.hero.tagline": "분자 센싱을 위한 압타머와 공학적 단백질을 설계합니다.",
  "home.about.title": "연구실 소개",
  "home.about.body":
    "NABL은 핵산 압타머와 공학적 단백질을 개발하고, 이를 실용적인 바이오센싱 도구로 통합합니다. 시험관 내 선별과 유도 진화부터 현장형 디바이스까지를 다룹니다.",
  "home.research.title": "연구 분야",
  "home.stats.title": "한눈에 보기",
  "home.stats.publications": "논문",
  "home.stats.patents": "특허",
  "home.stats.researchers": "연구원",
  "home.news.title": "최신 소식",
  "home.contact.title": "오시는 길",

  // About
  "about.title": "연구실 소개",
  // 히어로 소속 줄. 로고 아래 약자 풀이는 브랜드 표기라 두 언어 모두 영문이다.
  "about.eyebrow": "고려대학교 세종캠퍼스 · 생명정보공학과",
  "about.acronym.n": "Nano and",
  "about.acronym.a": "Artificial",
  "about.acronym.b": "Biotechnology",
  "about.acronym.l": "Lab",
  "about.missionTitle": "연구 목표",

  // Members
  "members.labTitle": "랩 연구원",
  // 랩 연구원 페이지 섹션 제목 (순서·대상 규칙은 lib/lab-members.ts)
  "members.section.researchProfessor": "연구교수",
  "members.section.postdoc": "박사후연구원",
  "members.section.phd": "박사과정 연구원",
  "members.section.ms": "석사과정 연구원",
  "members.section.undergrad": "학부연구생",
  "members.section.researcher": "연구원",
  "members.lede": "직책별로 정리한 NABL 랩 연구원입니다.",
  "member.degreeLabel": "학위",
  "member.joinedLabel": "입실일",

  // Alumni
  "alumni.title": "졸업생",
  "alumni.phdGroup": "Ph.D. Alumni",
  "alumni.msGroup": "M.S. Alumni",
  "alumni.lede": "학위 과정별로 정리한 NABL 졸업생입니다.",
  "alumni.backToMembers": "← 랩 연구원",

  // PI (책임교수) 페이지
  "pi.pageTitle": "책임교수",
  "pi.lede": "NABL 책임교수 소개입니다.",
  "pi.officeLabel": "연구실",
  "person.phoneLabel": "전화",
  "pi.careerCurrent": "현직",
  "pi.careerPast": "이전",
  "pi.present": "현재",
  "person.topicTitle": "연구 주제",
  "person.dutiesTitle": "주요 연구·담당 업무",
  "pi.education": "학력",
  "pi.career": "경력",
  "pi.activities": "대외 활동",

  // Contact
  "related.lede": "NABL 이 함께하거나 운영하는 연구센터·기관입니다.",
  "related.visit": "홈페이지 바로가기",
  "contact.title": "오시는 길",
  "contact.lede": "연구실 위치와 찾아오는 길입니다.",
  "contact.locationTitle": "위치",
  "contact.address": "(30019) 세종특별자치시 세종로 2511 고려대학교 세종캠퍼스",
  "contact.mapTitle": "지도: 고려대학교 세종캠퍼스 산학협력관",
  "contact.openNaver": "네이버 지도에서 보기",
  "contact.openKakao": "카카오맵에서 보기",
  "contact.gettingHereTitle": "오시는 길",
  "contact.fromOsong": "KTX·SRT 오송역에서",
  "contact.label.train": "기차 환승",
  "contact.label.shuttle": "학교 셔틀버스",
  "contact.label.bus": "시내버스",
  "contact.label.taxi": "택시",
  "contact.shuttleLink": "학교 셔틀버스 안내",
  "contact.notePrefix": "교통편 정보는 바뀔 수 있습니다. 출발 전 ",
  "contact.noteLink": "고려대학교 세종캠퍼스 오시는 길",
  "contact.noteSuffix": "에서 확인해 주세요.",
  // 홈 하단 「오시는 길」 요약 (home/contact-summary) — 세 줄 + 자세히 링크
  "home.contact.line1": "고려대학교 세종캠퍼스 산학협력관(38동) 3층 301·320·321호",
  "home.contact.line2": "(30019) 세종특별자치시 세종로 2511",
  "home.contact.line3": "KTX·SRT 오송역 하차 → 조치원역 환승",
  "home.contact.more": "오시는 길 자세히",

  // Research
  "research.lede": "연구 과제입니다. 연구 범위와 분야는 연구실 소개, 논문은 연구성과에 있습니다.",
  "research.projectFunder": "지원 기관",
  "research.projectsOngoing": "진행 중",
  "research.areaMembers": "소속 연구원",
  "research.areaProjects": "관련 연구 과제",
  "research.backToAreas": "연구 분야 전체",
  "research.projectPresent": "진행 중",
  "research.tabsLabel": "연구 과제 분류",
  "etc.empty": "준비 중입니다.",
  // 기타 성과 섹션 제목 (순서·규칙은 lib/other-achievements.ts)
  "etc.section.techTransfer": "기술이전",
  "etc.section.talks": "초청강연",
  "etc.section.books": "저서",
  "etc.section.media": "언론보도",
  "etc.section.others": "기타",
  "research.tab.national": "국가연구과제",
  "research.tab.nationalCompleted": "완료국가과제",
  "research.tab.other": "기타과제",

  // Projects
  "projects.lede": "진행 중이거나 완료된 연구 프로젝트입니다.",
  "projects.filterAll": "전체",
  "projects.piLabel": "연구책임자",
  "projects.participantsLabel": "참여 연구원",
  "projects.funderLabel": "지원 기관",
  "projects.periodLabel": "기간",

  // Publications
  "pub.lede": "동료 심사 논문과 학회 발표 논문입니다.",
  "pub.filterAll": "전체",
  "pub.filterAllYears": "전체 연도",
  "pub.yearUnknown": "연도 미상",

  // Patents
  "patent.lede": "연구실이 출원·등록한 특허입니다.",
  "patent.inventorsLabel": "발명자",
  "patent.countryLabel": "출원 국가",
  "patent.viewRegistered": "등록",
  "patent.viewFiled": "출원",

  // Awards
  "award.lede": "연구실 구성원의 수상 내역입니다.",

  // News
  "news.lede": "연구실 소식과 공지입니다.",
  "news.prev": "이전 글",
  "news.next": "다음 글",

  // Resources
  "resources.lede": "보고서, 포스터, 발표자료, 데이터셋, 프로토콜입니다.",
  "resources.download": "파일 열기",
} satisfies Record<string, string>;

export default koPages;
