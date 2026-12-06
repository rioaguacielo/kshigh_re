/* 경신총동문회 리뉴얼 시안 — 사이트 데이터
   메뉴·공지·동문광고를 여기서 고치면 화면 전체에 반영됩니다. */
window.KS = {
  official: 'http://www.kyungshin.com',
  img: 'https://kyungshin.com/common/css/images/',

  /* 상단 유틸 메뉴 (기존 사이트와 동일) */
  util: [
    { t: '홈으로', h: '#/' },
    { t: '사이트맵', h: '#/sitemap' },
    { t: '자주묻는질문', h: '#/faq' },
    { t: '로그인', h: '#/login' },
    { t: '회원가입', h: '#/join' }
  ],

  /* 주 메뉴 — 기존 6개 메뉴 + 동문회지(전자책) */
  menu: [
    { id: 'school', t: '모교소개', sub: [
      { id: 'history', t: '연혁' },
      { id: 'motto', t: '교훈/목표/정신' },
      { id: 'song', t: '교가/상징' },
      { id: 'campus', t: '모교전경' },
      { id: 'cheer', t: '응원가' },
      { id: 'hs', t: '경신고등학교', ext: 'http://kyungshin.sen.hs.kr/' },
      { id: 'ms', t: '경신중학교', ext: 'http://www.ksms.ms.kr/' }
    ]},
    { id: 'assoc', t: '총동문회소개', sub: [
      { id: 'greeting', t: '회장인사말' },
      { id: 'officers', t: '회장단' },
      { id: 'directors', t: '임원' },
      { id: 'pastpres', t: '역대회장' },
      { id: 'org', t: '조직도' },
      { id: 'bylaws', t: '회칙' },
      { id: 'map', t: '찾아오시는길' }
    ]},
    { id: 'find', t: '동문찾기', sub: [
      { id: 'members', t: '회원수첩' },
      { id: 'biz', t: '동문사업' },
      { id: 'chat', t: '대화방' }
    ]},
    { id: 'fee', t: '납부안내', sub: [
      { id: 'feeguide', t: '납부안내' },
      { id: 'feepay', t: '회비납부' },
      { id: 'account', t: '회계결산보고' }
    ]},
    { id: 'board', t: '게시판', sub: [
      { id: 'notice', t: '공지사항' },
      { id: 'event', t: '행사/모임' },
      { id: 'jobs', t: '희망찬 동문일터' },
      { id: 'family', t: '경조사' },
      { id: 'free', t: '자유게시판' },
      { id: 'album', t: '행사앨범' },
      { id: 'photo', t: '포토갤러리' },
      { id: 'news', t: '동문회보' }
    ]},
    { id: 'magazine', t: '동문회지', isNew: true, sub: [
      { id: 'ebook', t: '전자책 보기', href: 'ebook.html' },
      { id: 'archive', t: '지난호 모아보기' }
    ]},
    { id: 'found', t: '경신장학재단', sub: [
      { id: 'fnotice', t: '공지사항' },
      { id: 'fbylaws', t: '재단법인 정관' },
      { id: 'faccount', t: '회계보고' }
    ]}
  ],

  /* 최근 공지 (기존 사이트 첫 화면 기준) */
  notices: [
    { d: '2026.11.03', t: '2026 정기총회 · 장학재단 발대식 · 총동문회장 취임식 · 경신인의 밤 안내', hot: true },
    { d: '2026.04.21', t: '2026년 제2차 임시총회 결과 보고' },
    { d: '2026.04.12', t: '2026년 제2차 임시이사회 및 임시총회 개최 안내' },
    { d: '2026.03.06', t: '2026년 제1차 임시총회 결과 보고' },
    { d: '2026.02.24', t: '2026년 임시이사회 및 임시총회 개최 안내' },
    { d: '2026.02.13', t: '2026년 이사회 및 정기총회 결과 보고' },
    { d: '2026.01.27', t: '2026년 정기총회 및 이사회 개최 안내' }
  ],

  /* 대표 행사 */
  event: {
    tag: '2026 정기총회',
    title: '경신인의 밤',
    desc: '정기총회 · 경신장학재단 발대식 · 총동문회장 취임식',
    when: '2026년 11월 26일',
    where: '경신고등학교 체육관'
  },

  stats: { members: 37133, visitors: 375888 },

  /* 하단에 흐르는 동문광고
     type 'banner' : 기존 사이트 하단 배너 이미지
     type 'biz'    : 동문사업 등록 업체
     새 광고는 아래 형식대로 한 줄 추가하면 됩니다. */
  ads: [
    { type: 'banner', name: '다이아몬드플래그', copy: '경조화환 8만원!', img: 'pc_ad_dafle_col12_1.png', href: 'https://diamondflag.co.kr/index.do' },
    { type: 'biz', name: '(주)에스엔아이디', owner: '김동억', copy: '경신 동문 기업', href: '#/find/biz' },
    { type: 'banner', name: '다이아몬드플래그', copy: '경조화환 8만원! (블로그)', img: 'pc_ad_dafle_col12_2.png', href: 'https://blog.naver.com/kjmworld' },
    { type: 'biz', name: '리젠농수산(주)', owner: '김홍길', copy: '수산물 편의점 · 직수입 다금바리 · 수산물 체인점', href: '#/find/biz' },
    { type: 'banner', name: 'OK멤버', copy: '딱! 맞춤 모바일 AI 수첩', img: 'pc_ad_ai_col12_1.png', href: 'https://okmember.co.kr/' }
  ],

  footer: {
    name: '경신 중·고등학교 총동문회',
    addr: '(우)03076 서울 종로구 창경궁로 293-1 (혜화동 55-1) 2층',
    tel: '02-564-2580',
    fax: '02-564-5040',
    mail: 's-control@hanmail.net',
    bank: '국민은행 839201-04-127799 (예금주: 경신총동문회)'
  },

  /* 전자책 동문회지 「아카라카 경신」
     - 이미지 방식(권장): ebook/폴더/p001.jpg ~ 에 쪽 순서대로 넣고 dir·count 지정
       (쪽 순서: 표1 → 표2 → 내지 → 표3 → 표4)
     - PDF 방식: pdf: 'ebook/파일명.pdf' */
  books: [
    { id: '2026-summer', title: '아카라카 경신', issue: '2026 여름호', dir: 'ebook/2026-summer/', count: 52, w: 1133, h: 1602 },
    { id: 'sample', title: '경신 동문회지', issue: '견본(샘플)', pdf: '' }
  ]
};
