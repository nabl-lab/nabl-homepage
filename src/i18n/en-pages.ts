/**
 * 영어 UI 문구 — 페이지별.
 * 공통 문구는 `en-common.ts`, Notion 선택지 라벨은 `options.ts`.
 * `ko-pages.ts` 에 같은 키가 있어야 한다 (ui.ts 가 타입으로 강제).
 */
const enPages = {
  // 홈
  "home.hero.tagline":
    "Designing aptamers and engineered proteins for molecular sensing.",
  "home.about.title": "About the lab",
  "home.about.body":
    "NABL develops nucleic acid aptamers and engineered proteins, and integrates them into practical biosensing tools — from in vitro selection and directed evolution to point-of-care devices.",
  "home.research.title": "Research areas",
  "home.stats.title": "At a glance",
  "home.stats.publications": "Publications",
  "home.stats.patents": "Patents",
  "home.stats.researchers": "Researchers",
  "home.news.title": "Latest news",
  "home.contact.title": "Contact",

  // About
  "about.title": "About",
  // 히어로 소속 줄. 로고 아래 약자 풀이는 브랜드 표기라 두 언어 모두 영문이다.
  "about.eyebrow": "Korea University Sejong · Biotechnology & Bioinformatics",
  "about.acronym.n": "Nano and",
  "about.acronym.a": "Artificial",
  "about.acronym.b": "Biotechnology",
  "about.acronym.l": "Lab",
  "about.missionTitle": "Our goal",

  // Members
  "members.labTitle": "Lab Members",
  // 랩 연구원 페이지 섹션 제목 (순서·대상 규칙은 lib/lab-members.ts)
  "members.section.researchProfessor": "Research Professors",
  "members.section.postdoc": "Postdoctoral Researchers",
  "members.section.phd": "Ph.D. Students",
  "members.section.ms": "M.S. Students",
  "members.section.undergrad": "Undergraduate Researchers",
  "members.section.researcher": "Researchers",
  "members.lede": "NABL lab members, grouped by role.",
  "member.degreeLabel": "Degrees",
  "member.joinedLabel": "Joined",

  // Alumni
  "alumni.title": "Alumni",
  "alumni.phdGroup": "Ph.D. Alumni",
  "alumni.msGroup": "M.S. Alumni",
  "alumni.lede": "Former members of NABL, by degree program.",
  "alumni.backToMembers": "← Lab Members",

  // PI (책임교수) 페이지
  "pi.pageTitle": "Principal Investigator",
  "pi.lede": "The principal investigator of NABL.",
  "pi.officeLabel": "Office",
  "person.phoneLabel": "Phone",
  "pi.careerCurrent": "Current",
  "pi.careerPast": "Previous",
  "pi.present": "Present",
  "pi.researchInterests": "Research interests",
  "pi.education": "Education",
  "pi.career": "Career",
  "pi.activities": "Professional activities",

  // Contact
  "contact.title": "Contact",
  "contact.lede": "How to reach us and how to find the lab.",
  "contact.directionsTitle": "Directions",
  "contact.directionsBody":
    "The lab is on the 3rd floor of the Industry–University Cooperation Building at Korea University Sejong Campus (Rooms 301, 320, 321). From Jochiwon Station it is about 15 minutes by bus or taxi.",
  "contact.mapPlaceholder": "A map will be added here later.",
  "contact.addressLine1":
    "Industry–University Cooperation Bldg., Rooms 301, 320, 321",
  "contact.addressLine2":
    "Korea University Sejong Campus, 2511 Sejong-ro, Sejong 30019, Republic of Korea",
  "contact.emailValue": "nabl.webmaster@gmail.com",

  // Research
  "research.lede": "Our research projects. Scope and areas are on the About page; publications are under Achievements.",
  "research.projectFunder": "Funded by",
  "research.projectsOngoing": "Ongoing",
  "research.areaMembers": "Members",
  "research.areaProjects": "Related projects",
  "research.backToAreas": "All research areas",
  "research.projectPresent": "Present",
  "research.tabsLabel": "Project categories",
  "etc.empty": "Coming soon.",
  // 기타 성과 섹션 제목 (순서·규칙은 lib/other-achievements.ts)
  "etc.section.techTransfer": "Technology Transfer",
  "etc.section.talks": "Invited Talks",
  "etc.section.books": "Books",
  "etc.section.media": "Media",
  "etc.section.others": "Others",
  "research.tab.national": "National R&D Projects",
  "research.tab.nationalCompleted": "Completed National Projects",
  "research.tab.other": "Other Projects",

  // Projects
  "projects.lede": "Ongoing and past research projects.",
  "projects.filterAll": "All",
  "projects.piLabel": "Principal investigator",
  "projects.participantsLabel": "Participants",
  "projects.funderLabel": "Funded by",
  "projects.periodLabel": "Period",

  // Publications
  "pub.lede": "Peer-reviewed papers and conference proceedings.",
  "pub.filterAll": "All",
  "pub.filterAllYears": "All years",
  "pub.yearUnknown": "Year unknown",

  // Patents
  "patent.lede": "Patents filed and registered by the lab.",
  "patent.inventorsLabel": "Inventors",
  "patent.countryLabel": "Jurisdiction",
  "patent.viewRegistered": "Registered",
  "patent.viewFiled": "Filed",

  // Awards
  "award.lede": "Awards received by lab members.",

  // News
  "news.lede": "Announcements and updates from the lab.",
  "news.prev": "Previous",
  "news.next": "Next",

  // Resources
  "resources.lede": "Reports, posters, presentations, datasets and protocols.",
  "resources.download": "Open file",
} satisfies Record<string, string>;

export default enPages;
