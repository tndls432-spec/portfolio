/* =========================================================
   포트폴리오 콘텐츠 — 이 파일만 수정하면 사이트 내용이 바뀝니다.
   공개 사이트입니다. 회고·실패 경험·자소서 초안은 비공개 저장소 portfolio-notes 에 적으세요.
   ---------------------------------------------------------
   items[].type
     - "profile"  : 프로필 창
     - "folder"   : 같은 category 를 가진 항목들을 모아 보여주는 폴더
     - "list"     : 연도별 타임라인
     - "detail"   : 상세 페이지. sections: [{ h: "제목", body: "내용" }] 로 단락 추가
     - "slides"   : 발표자료 뷰어 (slides 배열에 이미지 경로, 또는 pdf 경로)
     - "contact"  : 연락처
   x, y : 화면 위치 (%) — 아이콘은 드래그로도 옮길 수 있습니다.
   cover: 썸네일. { src: "assets/xxx.jpg" } 를 넣으면 실제 이미지가 사용됩니다.
          kind: orb | spiral | type | stripes | grid | blob | folder | slides | wave
   ========================================================= */
window.PORTFOLIO = {
  owner: {
    name: "허수인",
    role: "수학 × 경제 · 금융 리스크관리 지망",
    email: "hello@example.com", // 공개용 이메일로 교체
    instagram: "https://instagram.com/", // BLASH MAGAZINE 또는 본인 계정으로 교체
  },

  hero: {
    image: "assets/hero.svg", // 본인 사진으로 교체: "assets/hero.jpg"
    blur: 16,
  },

  items: [
    /* ================= 나 ================= */
    {
      id: "about", label: "ABOUT ME", type: "profile", x: 22, y: 12,
      cover: { kind: "type", text: "허", colors: ["#111", "#f4f1ea"] },
      bio: "숫자로 위험을 읽고, 근거로 설명하는 사람이 되고 싶습니다. 수학과에서 미분방정식·확률론을, 경제학 부전공으로 경제학원론을 공부했고, 금리·환율·주가의 움직임을 숫자로 측정하는 금융 리스크관리(시장·신용) 직무를 목표로 준비하고 있습니다.",
      facts: [
        ["학교", "전남대학교 수학과 2학년 2학기"],
        ["부전공", "경제학 · 교직이수"],
        ["학점", "4.29 / 4.5 · 학과 누적 2등 (2-1 학기 1등)"],
        ["동아리", "BLASH (기업·산업 분석) · 홍보부 기자"],
        ["과외", "5년차 · 현재 중3, 고2 담당"],
        ["목표 직무", "금융 리스크관리 (시장·신용) · 보험계리"],
      ],
      skills: ["미분방정식", "확률론·수리통계", "경제학원론", "기업분석", "엑셀", "카드뉴스 제작", "발표"],
    },
    {
      id: "journey", label: "PATH", type: "detail", x: 33, y: 23,
      cover: { kind: "wave", colors: ["#0a0a0a", "#d9d9d9"] },
      meta: "전자공학 → 직접 해본 일들 → 수학·경제",
      description: "전남대 전자공학과에서 2년을 공부한 뒤, SNS 운영과 온라인 판매를 직접 해보며 내가 오래 잘할 수 있는 일이 무엇인지 찾았습니다. 그 답은 근거를 세우고 분석하는 일이었고, 수학과에 진학해 경제학을 부전공하며 학과 상위권(누적 2등, 2-1 학기 1등)이라는 결과로 확인했습니다.",
    },
    {
      id: "academics", label: "학업 4.29", type: "detail", x: 29, y: 40,
      cover: { kind: "type", text: "4.29", colors: ["#1638d8", "#ffffff"] },
      meta: "전남대 수학과 · 경제학 부전공 · 교직이수",
      description: "학점 4.29, 학과 누적 2등, 2-1 학기 학과 1등.",
      tags: ["미분방정식", "대수", "기하", "확률론", "경제학원론 1·2"],
    },

    /* ================= BLASH 동아리 ================= */
    {
      id: "blash", label: "BLASH", type: "folder", category: "blash", x: 46, y: 20,
      cover: { kind: "spiral", colors: ["#111", "#fff"] },
    },
    {
      id: "hd-contest", label: "지역기업 분석 경진대회 우수상", category: "blash", type: "detail", x: 60, y: 14,
      cover: { src: "assets/contest-award-2026.webp" },
      meta: "2026.11.30 · 전남대 앵커사업단·경영대학 주최 · 우수상 (2위) · 상금 50만원",
      description: "HD현대삼호를 분석한 2026 지역기업 분석 경진대회에서 우수상(2위)을 받았습니다. 16팀 중 10팀이 본선에 올랐고, 그중 6팀이 수상했습니다. 수학과 1명과 경제학부 2명으로 이뤄진 3인 팀으로 참가했고, 30장 분량의 기업 분석과 채용 분석을 발표했습니다.",
      tags: ["기업분석", "조선업", "DART 분석", "시나리오 분석", "발표"],
      sections: [
        { h: "기업 분석", body: "조선업을 '계약과 건조 사이의 시차'로 설명했습니다. 선가는 계약 때 고정되고 원가(후판, 인건비, 환율)는 2~3년 건조 기간 내내 변하기 때문에, 고선가 수주 물량이 인도될 때 이익률이 오릅니다. DART 사업보고서로 이를 확인했습니다. 2023→2025년 매출은 1.35배인데 영업이익은 4.5배였고, 영업이익률은 5.1%에서 16.9%로 올랐습니다." },
        { h: "리스크 관점에서 본 핵심", body: "① 환율: 매출의 약 96%가 수출, 대부분 달러 결제 → 환율 민감도와 헤지 ② 원가: 계약 선가 대비 후판·인건비 변동이 마진을 결정 ③ 집중: 사업이 상선 건조 100%라 컨테이너·LNG 발주 사이클이 꺾이면 매출과 이익이 함께 하락 ④ 공급: 엔진·화물창 공급처가 제한적 ⑤ 2027~2030 시나리오: 잔고 인도 구간(단기)과 중국 증설·운임 정상화 구간(기본), 상·하방 변수를 나눠 분석" },
        { h: "구조 분석과 전략", body: "PEST로 외부 환경을, 5 Forces로 경쟁 압력을 정리했습니다. 국내 경쟁사(한화오션, 삼성중공업)와 사업 구성을 비교했고, SWOT에서 공정 정보 연계(ST)와 작업기준 확산(WO) 전략을 제안했습니다." },
        { h: "채용 분석", body: "3개년 신입 공고 9건을 분석해 직무 지도를 만들었습니다. 직무별 요구 역량과 현재 수준을 진단하고, 학년별 준비 로드맵과 채용 프로세스 변화(AI 활용 역량 검사 신설)를 정리했습니다." },
        { h: "내 역할", body: "30쪽 중 16쪽을 맡았습니다. 산업구조 분석 전체(1~8쪽)와 직무 역량 진단·학년별 로드맵·조직 적합성·채용 프로세스(21~29쪽 중 8쪽)입니다. 산업구조를 조사하다가, 선가는 계약 시점에 고정되고 원가는 건조하는 동안 실제로 드는 비용으로 계산된다는 점을 발견했습니다. 이를 발표 전체의 핵심 논리인 '시차가 이익을 결정한다'로 정리했습니다. 본선 발표에서는 채용 분석 파트를 맡아 대본 없이 발표했습니다." },
        { h: "피드백을 반영한 과정", body: "멘토 강사님께서 '실제로 실행에 옮길 수 있는 내용'을 주문하셔서, 채용 파트를 단순 분석에서 실천 계획으로 연결했습니다. 조직 적합성은 처음에 인재상만 분석했다가 부족하다는 피드백을 받았습니다. 그래서 공식 가치체계와 현직자 인터뷰까지 분석해 직무 적합성으로 연결했습니다. 학년별 로드맵과 채용 프로세스는 글이 빽빽하다는 팀원 피드백을 받아 표와 단계 흐름으로 다시 만들었습니다 (아래 수정 전·후)." },
        { h: "대회에서 배운 점", body: "정보를 많이 담는 것과 분석이 잘 보이는 것은 다르다는 점을 배웠습니다. 한 장에 한 메시지만 담고, 같은 질문 틀로 비교하는 표를 쓰고, 업계 용어를 쉬운 말로 바꾸고, 강조색을 하나로 줄여야 10분 안에 판단의 근거가 전달됩니다. 이는 경영진이 짧은 시간에 판단할 수 있도록 숫자 하나와 메시지 하나로 요약해야 하는 리스크 보고와도 같은 원리라고 생각합니다." },
      ],
      images: [
        { src: "assets/contest-award-2026.webp", caption: "2026.11.30 발표 및 시상 · 우수상", wide: true },
        { src: "assets/contest-p24-before.png", caption: "수정 전 · 학년별 전략 (글 위주 3단 구성)" },
        { src: "assets/contest-p24-after.png", caption: "수정 후 · 24쪽 학년별 로드맵 (역량 × 시기 표)" },
        { src: "assets/contest-p27-before.png", caption: "수정 전 · 채용/자소서 전략 (빽빽한 표)" },
        { src: "assets/contest-p27-after.png", caption: "수정 후 · 27쪽 채용 프로세스 (단계 흐름 + 3개년 변화)" },
      ],
      links: [{ label: "발표자료 보기", href: "#/ppt-hd" }],
    },
    {
      id: "p-defense", label: "방위산업 분석", category: "blash", type: "detail", x: 17, y: 30,
      cover: { kind: "blob", colors: ["#2f6b3a", "#111"] },
      meta: "2026 · BLASH 산업분석 프로젝트",
      description: "BLASH 산업분석 프로젝트로 방위산업을 분석했습니다.",
      tags: ["산업분석", "방위산업"],
    },
    {
      id: "p-lilly", label: "일라이릴리 분석", category: "blash", type: "detail", x: 58, y: 34,
      cover: { kind: "grid", colors: ["#121212", "#ff4f6d"] },
      meta: "2026 · BLASH 기업분석 프로젝트",
      description: "BLASH 기업분석 프로젝트로 일라이릴리를 분석했습니다.",
      tags: ["기업분석", "헬스케어", "해외기업"],
    },

    /* ================= BLASH MAGAZINE ================= */
    {
      id: "magazine", label: "BLASH MAGAZINE", type: "folder", category: "mag", x: 46, y: 41,
      cover: { kind: "slides", colors: ["#ff4f8b", "#fff"] },
    },
    {
      id: "mag-kospi", label: "코스피 고점 대비", category: "mag", type: "detail", x: 22, y: 48,
      cover: { kind: "type", text: "↘", colors: ["#f9e5ee", "#d6156c"] },
      meta: "카드뉴스 · 허수인 기자",
      description: "코스피가 고점 대비 얼마나 빠졌는지 정리한 카드뉴스.",
      tags: ["시장분석", "카드뉴스"],
      // images: ["assets/mag/kospi-1.jpg", "assets/mag/kospi-2.jpg"],
    },
    {
      id: "mag-crash", label: "폭락의 역사", category: "mag", type: "detail", x: 38, y: 58,
      cover: { kind: "orb", colors: ["#1a1a1a", "#ff3d3d"] },
      meta: "카드뉴스 · 허수인 기자",
      description: "역사 속 주식시장 폭락 사례를 정리한 카드뉴스.",
      tags: ["리스크", "금융사", "카드뉴스"],
    },

    /* ================= 과외 ================= */
    {
      id: "tutoring", label: "과외 5년", type: "detail", x: 76, y: 42,
      cover: { kind: "type", text: "∫", colors: ["#1f2fb8", "#dfe6ff"] },
      meta: "수학 과외 · 5년차 · 현재 중3 1명, 고2 1명",
      description: "5년 동안 이어온 수학 과외. 학생의 수준에 맞춰 개념을 설명하고 꾸준히 관리해 왔습니다.",
      tags: ["수학", "중등", "고등"],
    },
    {
      id: "reviews", label: "과외 후기", type: "list", x: 81, y: 22,
      cover: { kind: "type", text: "★", colors: ["#f8c400", "#111"] },
      entries: [
        { year: "김과외", title: "학부모·학생 후기 4건", note: "김과외 앱 리뷰" },
      ],
    },

    /* ================= 성과 ================= */
    {
      id: "awards", label: "수상·성과", type: "list", x: 72, y: 12,
      cover: { kind: "type", text: "1st", colors: ["#111", "#ffcf3a"] },
      entries: [
        { year: "2026", title: "지역기업 분석 경진대회 우수상 (2위)", note: "HD현대삼호 분석 · 본선 10팀 중 수상 6팀 · 상금 50만원" },
        { year: "2026", title: "전남대 수학과 2-1 학기 학과 1등", note: "학점 4.29 · 학과 누적 2등" },
      ],
    },

    /* ================= 진로 ================= */
    {
      id: "career", label: "RISK MANAGEMENT", type: "detail", x: 67, y: 56,
      cover: { kind: "stripes", colors: ["#111", "#9bd7ff"] },
      meta: "목표 직무 · 금융 리스크관리 (시장·신용) · 2순위 보험계리",
      description: "정해진 방법론으로 정확한 수치를 산출하고, 그 숫자를 근거로 설명하는 일에 강점이 있습니다. 금리·환율·주가 뉴스를 즐겨 보며 '폭락의 역사' 카드뉴스를 만들었고, 이제 폭락을 설명하는 데서 나아가 VaR와 신용 지표로 위험을 측정하는 리스크관리 직무를 준비하고 있습니다.",
    },

    {
      id: "planner", label: "PLANNER", type: "planner", max: true, x: 12, y: 60,
      cover: { kind: "type", text: "✓", colors: ["#0f3a5c", "#9bd7ff"] },
    },
    {
      id: "contests", label: "공모전·경진대회", type: "contests", max: true, x: 13, y: 80,
      cover: { kind: "type", text: "🏁", colors: ["#fff3d6", "#111"] },
    },
    /* ================= 발표자료 ================= */
    {
      id: "ppt", label: "발표자료", type: "folder", category: "ppt", x: 47, y: 76,
      cover: { kind: "slides", colors: ["#1c1c1c", "#ff7a1a"] },
    },
    {
      id: "ppt-hd", label: "HD현대삼호 분석 발표", category: "ppt", type: "slides", x: 62, y: 76,
      cover: { kind: "slides", colors: ["#f2f2f2", "#1638d8"] },
      meta: "2026 지역기업 분석 경진대회 우수상 · 30쪽",
      pdf: "assets/regional-contest-2026.pdf",
    },
    {
      id: "ppt-lilly", label: "일라이릴리 발표", category: "ppt", type: "slides", x: 30, y: 70,
      cover: { kind: "slides", colors: ["#2b1d14", "#ff4f6d"] },
      meta: "BLASH 기업분석",
    },
    {
      id: "ppt-defense", label: "방위산업 발표", category: "ppt", type: "slides", x: 89, y: 46,
      cover: { kind: "slides", colors: ["#2f6b3a", "#e9f1e5"] },
      meta: "BLASH 산업분석",
    },

    /* ================= 연락처 ================= */
    {
      id: "contact", label: "CONTACT", type: "contact", x: 86, y: 66,
      cover: { kind: "orb", colors: ["#1a1a1a", "#ff5a1f"] },
    },
  ],

  /* 하단 Dock — open: 항목 id / href: 외부 링크 / action: "closeAll" */
  dock: [
    { label: "About", open: "about", icon: "user", colors: ["#2b2b8f", "#6b6bff"] },
    { label: "BLASH", open: "blash", icon: "grid", colors: ["#0f3a5c", "#2e9bf0"] },
    { label: "공모전·경진대회", open: "contests", icon: "flag", colors: ["#5b1010", "#ff5a3c"] },
    { label: "수상·성과", open: "awards", icon: "star", colors: ["#f8c400", "#ffe680"] },
    "sep",
    { label: "발표자료", open: "ppt", icon: "slides", colors: ["#f5f5f5", "#ffffff"] },
    { label: "Planner", open: "planner", icon: "doc", colors: ["#fff", "#f1f1f1"] },
    "sep",
    { label: "Instagram", href: "owner.instagram", icon: "camera", colors: ["#f9a13a", "#c2338e"] },
    { label: "Mail", open: "contact", icon: "mail", colors: ["#1e90ff", "#5ac8fa"] },
    "sep",
    { label: "모두 닫기", action: "closeAll", icon: "trash", colors: ["#e8e8ea", "#c9c9cc"] },
  ],
};
