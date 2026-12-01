// =============================================================================
// Featured Projects — 대표 프로젝트 3개 분류 (projects.js id 참조 방식)
// 새 텍스트를 만들지 않고 기존/신규 projects.js 데이터를 그대로 묶어서 노출한다.
//
// cover(선택 필드) — 단일 이미지는 아래 형태로 추가한다(없으면 CSS placeholder 자동 표시).
//   cover: {
//     src: '/images/projects/featured-xxx.webp',
//     fallbackSrc: '/images/projects/featured-xxx.png', // WebP 미지원 브라우저용
//     alt: '화면 내용을 정확히 설명하는 대체 텍스트',
//     width: 1600,
//     height: 1000,
//     objectPosition: 'center' // 선택
//   }
// cover.images(선택 필드, cover.src와 양립 불가·images가 있으면 우선) — 2개 프로젝트를 묶은
// 카테고리처럼 이미지 한 장으로 대표할 수 없을 때, 두 장을 정적으로 겹친 콜라주로 렌더링한다.
// 배열 순서 = 뒤→앞 쌓임 순서(자동 슬라이드/Swiper 없음).
//   cover: { images: [{ src, alt, width, height, objectPosition? }, { ... }] }
// 이미지가 전혀 없으면 회사명 중심의 중립적인 typographic cover가 자동 표시된다
// (createFeaturedThumbnail의 placeholder 분기, 카테고리 제목과 중복되지 않도록 영문 뱃지 등은 쓰지 않음).
// =============================================================================

export const featuredCategories = [
  {
    id: 'samsung-annual',
    title: '삼성닷컴·Galaxy Campus 연간 운영',
    // samsung-com/galaxy-campus 두 프로젝트가 공유하는 동일한 role 문자열 — 목록에서도 역할이
    // 바로 읽히도록 카테고리 레벨에 한 줄로 노출(projects.js의 role과 동일, 새로 만든 문구 아님)
    role: 'Cell Leader / Web Publisher',
    // metrics(선택 필드) — data/metrics.js의 careerMetrics.bst 항목을 value/label 쌍으로 그대로
    // 재사용한 것(새 수치 아님, careerMetrics.bst[0]/[1]/[4]와 동일한 사실). Hero의 운영 지표
    // (월 건수·준수율)와 겹치지 않도록 이 카테고리에서는 "운영 중인 페이지 규모" 쪽을 보여준다.
    metrics: [
      { value: '약 5개', label: '삼성닷컴 주요 페이지 운영' },
      { value: '약 15개', label: 'Galaxy Campus 주요 페이지 운영' },
      { value: '100%', label: '오픈 일정 준수율' }
    ],
    relatedIds: ['samsung-com', 'galaxy-campus'],
    // 프로젝트 2건을 묶은 카테고리라 한 장으로 대표하지 않고 두 서비스 메인 PC 화면을 겹친 콜라주로 표시.
    // 뒤: Galaxy Campus / 앞: Samsung.com (필요시 두 항목 순서만 바꾸면 앞뒤가 뒤집힘)
    cover: {
      images: [
        {
          src: '/images/projects/campus/featured-campus-pc.png',
          alt: 'Galaxy Campus 메인 화면',
          width: 1440,
          height: 824,
          objectPosition: 'top',
          label: 'Galaxy Campus'
        },
        {
          src: '/images/projects/samsung/featured-samsung-pc.png',
          alt: '삼성닷컴 메인 화면',
          width: 1440,
          height: 824,
          objectPosition: 'top',
          label: 'Samsung.com'
        }
      ]
    }
  },
  {
    id: 'eluo-brands',
    title: '엘루오씨앤씨 브랜드 웹사이트 운영',
    // 8개 프로젝트 전부 projects.js에서 role: 'Web Publisher'로 동일
    role: 'Web Publisher',
    // kbu-combined(이미지 먼저)와 레이아웃을 구분하기 위해 역할·요약을 이미지보다 먼저 배치
    layout: 'flip',
    summary:
      '브랜드·의료·교육·건설 등 서로 다른 성격의 웹사이트를 운영하며 콘텐츠 업데이트, 반응형 UI 수정, 웹 표준과 브라우저 호환성 점검을 수행했습니다.',
    // scope(선택 필드) — 위 summary 문장을 새로 쓰지 않고 그대로 세 구절로 나눈 것(업무 범위 표기).
    // 실제 대표 이미지가 없어 큰 단색 커버에 기대는 대신, 이 구분선 목록과 아래 브랜드 목록이
    // 카드의 중심이 되도록 한다(hideCover로 썸네일 자체를 렌더링하지 않음).
    scope: ['콘텐츠 업데이트', '반응형 UI 수정', '웹 표준·브라우저 호환성 점검'],
    hideCover: true,
    relatedIds: [
      'ichallenge',
      'larocheposay',
      'shuuemura',
      'hersteller',
      'seoulchuk',
      'channel-hdc',
      'samchuly',
      'sambamall'
    ]
    // 실제 대표 이미지 없음 — placeholder가 회사명("엘루오씨앤씨") 중심 커버로 자동 표시됨.
    // 8개 전부에 이미지를 넣을 필요는 없음 — 실제 공개 화면 확보가 가능한 대표 프로젝트
    // 3~4개부터 순차 적용하면 된다. 아래는 projects.js의 기존 url 필드(=현재도 공개돼 캡처
    // 가능하다는 신호)와 type(=산업군 다양성 신호)만으로 판단한 우선순위이며, 성과나 기여도를
    // 새로 추측한 것은 아니다.
    //   1순위(산업군이 다르고 현재도 공개 중): ichallenge(교육), seoulchuk(의료),
    //     hersteller 또는 larocheposay(뷰티, 둘 다 공개 중이라 하나만 선택해도 충분),
    //     samchuly(브랜드/스포츠용품)
    //   후순위: shuuemura·sambamall(현재 projects.js의 url이 빈 문자열이라 공개 캡처 불가로 추정),
    //     channel-hdc(url이 실제 사이트가 아닌 유튜브 채널이라 캡처 대상이 불명확)
    // 이미지 적용 시 구조(기존 스키마 그대로 재사용, 신규 필드 불필요):
    //   - Featured 대표 이미지(Desktop 1장): featured.js의 이 category에 samsung-annual과 동일한
    //     cover: { src, alt, width, height, objectPosition? } 추가
    //   - Archive 썸네일: 해당 projects.js 항목에 cover와 "같은 Desktop 이미지"를
    //     thumbnail: { src, alt, width, height, objectPosition? }로 재사용(별도 촬영 불필요)
    //   - 상세 갤러리(선택, 필요한 프로젝트만): kbu-combined/samsung-com처럼
    //     gallery: [{ id, label, images: { desktop, tablet?, mobile? } }] 추가 — tablet/mobile은
    //     있는 만큼만 채우면 되고, 단순 운영 프로젝트는 thumbnail 1장만으로도 충분하며 gallery
    //     자체를 생략해도 된다(기존 fillModal 로직이 project.gallery 유무로 자동 분기함).
  },
  {
    id: 'kbu-combined',
    title: '경복대학교 대표·입학 사이트 2개 운영',
    // projects.js의 kbu-combined.role과 동일
    role: '웹퍼블리셔',
    relatedIds: ['kbu-combined'],
    // 이용 목적이 다른 두 사이트를 "비교"로 보여주기 위해 하나로 합성된 콜라주(v3) 대신
    // projects.js의 kbu-combined.gallery가 이미 보유한 대표/입학 각각의 실제 데스크톱 캡처를
    // 좌우로 나란히 배치한다(같은 원본 파일 재사용, 새 이미지 없음).
    cover: {
      compare: [
        {
          src: '/images/projects/kbu/featured-kbu-main-pc.png',
          alt: '경복대학교 대표 웹사이트 데스크톱 화면',
          width: 1440,
          height: 824,
          label: '대표 웹사이트'
        },
        {
          src: '/images/projects/kbu/featured-kbu-efms-pc.png',
          alt: '경복대학교 입학 웹사이트 데스크톱 화면',
          width: 1440,
          height: 824,
          label: '입학 웹사이트'
        }
      ]
    }
  }
];
