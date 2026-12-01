// 각 프로젝트는 선택적으로 `thumbnail: { src, alt, width, height }` 필드를 가질 수 있다.
// 실제 스크린샷이 생기면 해당 프로젝트 객체에 이 필드만 추가하면 되고,
// 렌더러(modules/projects.js의 createThumbnail)가 자동으로 <img>로 전환해 그려준다.
// 보유한 이미지가 없으면 회사명 중심의 중립적인 typographic placeholder로 대체된다.
//
// caseCover(선택 필드) — 실제 화면이 사라졌거나 보안상 공개할 수 없는 프로젝트(현재 GRO6)
// 전용. thumbnail보다 우선 적용되며, 가짜 브라우저 UI나 AI 생성 화면 대신 회사명·기술·업무 범위를
// 타이포그래피로만 표현한 "케이스 커버"를 렌더링한다. createThumbnail이 title을 반복하지 않도록
// title에는 프로젝트명이 아니라 짧은 식별자(예: 'GRO6')만 넣는다.
//   caseCover: { title: 'GRO6', tech: 'AEM', scope: 'Global Content Operations' }
// caseCoverNote(선택 필드) — caseCover 보유 프로젝트의 모달에만 노출되는 안내 문구.
// thumbnail.isLiveCapture(선택 필드) — 과거 작업 화면이 아니라 "현재 공개 중인 사이트"를 직접
// 캡처한 썸네일에만 true로 표시. 모달에서 "현재 공개 사이트 화면" 캡션을 함께 노출한다.
export const projects = [
  {
    id: 'kbu',
    company: '위니웍스',
    title: '경복대학교',
    type: '교육기관 웹사이트',
    role: 'Web Publisher',
    period: '2015.09 ~ 2016.11',
    tech: ['HTML', 'CSS', 'jQuery', 'Cross Browsing'],
    summary: '교육기관 웹사이트 퍼블리싱 및 운영 업무를 담당했습니다.',
    tasks: [
      '웹 표준 기반 마크업 작성',
      'CSS 기반 UI 레이아웃 구현',
      '크로스 브라우징 검증',
      '운영 페이지 유지보수'
    ],
    contribution: '교육기관 웹사이트 운영 경험을 통해 퍼블리싱 기본기와 유지보수 역량을 다졌습니다.',
    url: 'https://www.kbu.ac.kr/',
    // 'kbu-combined'(대표·입학 통합)와 중복 노출되지 않도록 Archive에서만 제외. 데이터는 삭제하지 않음.
    archiveVisible: false
  },
  {
    id: 'ichallenge',
    company: '엘루오씨앤씨',
    title: 'NE능률 : 아이챌린지',
    type: '교육 브랜드 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '영유아 교육 브랜드 웹사이트 운영 및 이벤트 페이지 제작을 담당했습니다.',
    tasks: [
      '브랜드 페이지 퍼블리싱',
      '이벤트 페이지 제작',
      '반응형 UI 구현',
      '운영 이슈 대응'
    ],
    contribution: '교육 브랜드 특성에 맞춰 콘텐츠 중심의 안정적인 UI를 구현했습니다.',
    url: 'https://www.neungyule.com/'
  },
  {
    id: 'larocheposay',
    company: '엘루오씨앤씨',
    title: '라로슈포제',
    type: '뷰티 브랜드 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '글로벌 뷰티 브랜드 웹사이트 운영 및 프로모션 페이지 제작을 담당했습니다.',
    tasks: [
      '브랜드 페이지 퍼블리싱',
      '프로모션 UI 제작',
      '제품 콘텐츠 영역 유지보수',
      '디자인 가이드 기반 마크업 구현'
    ],
    contribution: '브랜드 톤앤매너를 유지하면서 운영 효율성을 고려한 UI를 구현했습니다.',
    url: 'https://www.larocheposay.co.kr/',
    // 과거 작업 화면이 남아 있지 않아, url이 실제로 "라로슈포제 공식 온라인 몰"로 연결됨을
    // 확인한 뒤 현재 공개 중인 화면을 직접 캡처했다(2026.12.01, 쿠키 안내 배너 닫은 뒤).
    thumbnail: {
      src: '/images/projects/eluo/larocheposay-live.png',
      alt: '라로슈포제 공식 온라인 몰 현재 화면',
      width: 1440,
      height: 671,
      isLiveCapture: true
    }
  },
  {
    id: 'shuuemura',
    company: '엘루오씨앤씨',
    title: '슈에무라',
    type: '뷰티 브랜드 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '글로벌 메이크업 브랜드 웹사이트 운영 및 이벤트 페이지 제작을 담당했습니다.',
    tasks: [
      '이벤트 페이지 퍼블리싱',
      '브랜드 콘텐츠 유지보수',
      '비주얼 중심의 UI 구현',
      '운영 QA 대응'
    ],
    contribution: '브랜드 이미지 중심의 페이지에서 디자인 완성도와 반응형 대응을 고려했습니다.',
    url: ''
  },
  {
    id: 'hersteller',
    company: '엘루오씨앤씨',
    title: 'hersteller',
    type: '뷰티 브랜드 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '비건 뷰티 브랜드 웹사이트 구축 및 운영 페이지 제작을 담당했습니다.',
    tasks: [
      '브랜드 웹사이트 퍼블리싱',
      '제품 콘텐츠 UI 구현',
      '반응형 페이지 제작',
      '운영 유지보수'
    ],
    contribution: '브랜드 콘셉트가 드러나는 콘텐츠 구조와 제품 중심 UI를 구현했습니다.',
    url: 'https://herstellerbeauty.com/',
    // 과거 작업 화면이 남아 있지 않아, url이 실제로 hersteller 브랜드 사이트로 연결됨을
    // 확인한 뒤 현재 공개 중인 화면을 직접 캡처했다(2026.12.01).
    thumbnail: {
      src: '/images/projects/eluo/hersteller-live.png',
      alt: 'hersteller 공식 사이트 현재 화면',
      width: 1440,
      height: 671,
      isLiveCapture: true
    }
  },
  {
    id: 'seoulchuk',
    company: '엘루오씨앤씨',
    title: '서울척병원',
    type: '병원 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '병원 웹사이트 운영 및 사용자 친화적인 정보 구조 구현을 담당했습니다.',
    tasks: [
      '병원 소개 및 진료 정보 페이지 퍼블리싱',
      '정보 접근성을 고려한 마크업 작성',
      '운영 페이지 유지보수',
      'QA 및 디버깅'
    ],
    contribution: '의료 정보 사이트 특성에 맞춰 명확한 정보 전달과 접근성을 고려했습니다.',
    url: 'https://www.seoulchuk.com/',
    // 과거 작업 화면이 남아 있지 않아, url이 실제로 서울척병원 사이트로 연결됨을 확인한 뒤
    // 현재 공개 중인 화면을 직접 캡처했다(2026.12.01, 상단 프로모션 팝업 닫은 뒤).
    thumbnail: {
      src: '/images/projects/eluo/seoulchuk-live.png',
      alt: '서울척병원 홈페이지 현재 화면',
      width: 1440,
      height: 671,
      isLiveCapture: true
    }
  },
  {
    id: 'channel-hdc',
    company: '엘루오씨앤씨',
    title: 'HDC 웹진 : 채널 HDC',
    type: '웹진 / 콘텐츠 채널',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: 'HDC 브랜드 콘텐츠 웹진 및 디지털 콘텐츠 페이지 제작을 담당했습니다.',
    tasks: [
      '웹진 콘텐츠 페이지 퍼블리싱',
      '콘텐츠형 레이아웃 구현',
      '반응형 UI 제작',
      '운영 콘텐츠 유지보수'
    ],
    contribution: '콘텐츠 가독성과 브랜드 아이덴티티를 고려한 웹진형 UI를 구현했습니다.',
    url: 'https://www.youtube.com/iparkstory'
  },
  {
    id: 'samchuly',
    company: '엘루오씨앤씨',
    title: '삼천리자전거',
    type: '브랜드 웹사이트',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '자전거 브랜드 웹사이트 운영 및 콘텐츠 페이지 제작을 담당했습니다.',
    tasks: [
      '브랜드 페이지 퍼블리싱',
      '제품 콘텐츠 UI 구현',
      '반응형 페이지 제작',
      '운영 이슈 대응'
    ],
    contribution: '제품과 브랜드 정보를 사용자가 쉽게 탐색할 수 있도록 UI 구조를 구현했습니다.',
    url: 'https://www.samchuly.co.kr/index.php/',
    // 과거 작업 화면이 남아 있지 않아, url이 실제로 삼천리자전거 사이트로 연결됨을 확인한 뒤
    // 현재 공개 중인 화면을 직접 캡처했다(2026.12.01).
    thumbnail: {
      src: '/images/projects/eluo/samchuly-live.png',
      alt: '삼천리자전거 공식 사이트 현재 화면',
      width: 1440,
      height: 671,
      isLiveCapture: true
    }
  },
  {
    id: 'sambamall',
    company: '엘루오씨앤씨',
    title: '삼바몰',
    type: '온라인 쇼핑몰',
    role: 'Web Publisher',
    period: '2017.04 ~ 2020.07',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery'],
    summary: '삼천리자전거 공식 온라인 쇼핑몰 관련 페이지 제작 및 운영을 담당했습니다.',
    tasks: [
      '쇼핑몰 UI 퍼블리싱',
      '상품/이벤트 페이지 제작',
      '반응형 UI 구현',
      '운영 페이지 유지보수'
    ],
    contribution: '온라인 구매 흐름과 오프라인 연계를 고려한 쇼핑몰 UI 제작 경험을 쌓았습니다.',
    url: ''
  },
  {
    id: 'samsung-com',
    company: '비스톤스',
    title: '삼성닷컴 : 다수의 기획전 페이지',
    // Hero 콜라주 전용 표시 문구 — Archive/모달은 계속 title을 사용하므로 영향 없음
    heroLabel: '삼성닷컴 · Galaxy Campus 연간 운영',
    type: '대규모 프로모션 / 운영 페이지',
    role: 'Cell Leader / Web Publisher',
    period: '2020.08 ~ 현재',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery', 'AEM', 'SVN'],
    summary: '삼성닷컴 기획전 및 프로모션 페이지 운영을 담당했습니다.',
    tasks: [
      '기획전 및 프로모션 페이지 퍼블리싱',
      '반응형 UI 구현',
      '기획/디자인/개발 협업',
      'QA 및 운영 이슈 대응',
      '퍼블리싱 가이드 및 산출물 관리'
    ],
    contribution: '다수의 운영형 페이지를 안정적으로 제작하고, 반복 업무 프로세스 정리와 품질 관리에 기여했습니다.',
    url: 'https://www.samsung.com/sec/',
    // Archive 카드 대표 이미지 — 상단 로고/내비게이션이 잘리지 않도록 object-position을 top으로 지정
    thumbnail: {
      src: '/images/projects/samsung/featured-samsung-pc.png',
      alt: '삼성닷컴 메인 화면',
      width: 1440,
      height: 824,
      objectPosition: 'top'
    },
    // 모달 전용 — 메인/이벤트 페이지 × PC/태블릿/모바일 실제 공개 화면 캡처.
    // kbu-combined와 동일한 gallery 구조라 기존 렌더링 함수를 그대로 재사용한다(함수 중복 없음).
    gallery: [
      {
        id: 'main',
        label: '메인',
        siteName: '삼성닷컴 메인 화면',
        url: 'https://www.samsung.com/sec/',
        images: {
          desktop: {
            src: '/images/projects/samsung/featured-samsung-pc.png',
            alt: '삼성닷컴 메인 화면 · PC',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/samsung/featured-samsung-tablet.png',
            alt: '삼성닷컴 메인 화면 · 태블릿',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/samsung/featured-samsung-mo.png',
            alt: '삼성닷컴 메인 화면 · 모바일',
            width: 390,
            height: 824
          }
        }
      },
      {
        id: 'event',
        label: '이벤트',
        siteName: '삼성닷컴 이벤트 화면',
        images: {
          desktop: {
            src: '/images/projects/samsung/featured-samsung-event-pc.png',
            alt: '삼성닷컴 이벤트 화면 · PC',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/samsung/featured-samsung-event-tablet.png',
            alt: '삼성닷컴 이벤트 화면 · 태블릿',
            width: 1032,
            height: 844
          },
          // 원본 파일명이 featured-samsung-event-tmo.png(오타로 추정, "mo" 아닌 "tmo")이지만
          // 실제 해상도(390×824)가 모바일 규격과 정확히 일치해 모바일 캡처로 연결함. 최종 보고에 명시.
          mobile: {
            src: '/images/projects/samsung/featured-samsung-event-tmo.png',
            alt: '삼성닷컴 이벤트 화면 · 모바일',
            width: 390,
            height: 824
          }
        }
      }
    ],
    // samsung-com·galaxy-campus 모달에만 표시되는 공개 범위 안내(작은 note 형식, 경고성 강조 없음)
    galleryTitle: '공개 가능한 대표·이벤트 화면',
    galleryNote: [
      '운영 종료 및 보안 정책에 따라 내부 소스와 비공개 운영 자료는 제외하고, 공개 가능한 대표 화면과 이벤트 화면을 중심으로 구성했습니다.',
      '화면 내 브랜드 및 콘텐츠의 저작권은 각 권리자에게 있습니다.'
    ]
  },
  {
    id: 'galaxy-campus',
    company: '비스톤스',
    title: '갤럭시 캠퍼스 : 다수의 이벤트 페이지',
    type: '교육 할인몰 / 이벤트 페이지',
    role: 'Cell Leader / Web Publisher',
    period: '2020.08 ~ 현재',
    tech: ['HTML', 'CSS/SCSS', 'JavaScript', 'jQuery', 'AEM', 'SVN'],
    summary: '갤럭시 캠퍼스 이벤트 및 프로모션 페이지 운영을 담당했습니다.',
    tasks: [
      '이벤트 페이지 퍼블리싱',
      '프로모션 UI 구현',
      '반응형 이미지 및 레이아웃 대응',
      '운영 QA 대응',
      '협업 일정 관리'
    ],
    contribution: '타깃 사용자에게 맞는 이벤트 페이지를 안정적으로 운영하고, 대형 프로젝트의 일정과 품질 관리에 기여했습니다.',
    url: 'https://www.samsungebiz.com/event/galaxycampus/',
    thumbnail: {
      src: '/images/projects/campus/featured-campus-pc.png',
      alt: 'Galaxy Campus 메인 화면',
      width: 1440,
      height: 824,
      objectPosition: 'top'
    },
    gallery: [
      {
        id: 'main',
        label: '메인',
        siteName: 'Galaxy Campus 메인 화면',
        url: 'https://www.samsungebiz.com/event/galaxycampus/',
        images: {
          desktop: {
            src: '/images/projects/campus/featured-campus-pc.png',
            alt: 'Galaxy Campus 메인 화면 · PC',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/campus/featured-campus-tablet.png',
            alt: 'Galaxy Campus 메인 화면 · 태블릿',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/campus/featured-campus-mo.png',
            alt: 'Galaxy Campus 메인 화면 · 모바일',
            width: 390,
            height: 824
          }
        }
      },
      {
        id: 'event',
        label: '이벤트',
        siteName: 'Galaxy Campus 이벤트 화면',
        images: {
          desktop: {
            src: '/images/projects/campus/featured-campus-event-pc.png',
            alt: 'Galaxy Campus 이벤트 화면 · PC',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/campus/featured-campus-event-tablet.png',
            alt: 'Galaxy Campus 이벤트 화면 · 태블릿',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/campus/featured-campus-event-mo.png',
            alt: 'Galaxy Campus 이벤트 화면 · 모바일',
            width: 390,
            height: 824
          }
        }
      }
    ],
    galleryTitle: '공개 가능한 대표·이벤트 화면',
    galleryNote: [
      '운영 종료 및 보안 정책에 따라 내부 소스와 비공개 운영 자료는 제외하고, 공개 가능한 대표 화면과 이벤트 화면을 중심으로 구성했습니다.',
      '화면 내 브랜드 및 콘텐츠의 저작권은 각 권리자에게 있습니다.'
    ]
  },
  {
    id: 'gro6',
    company: '비스톤스',
    title: '삼성 글로벌 웹사이트 GRO6 구축·운영',
    type: '글로벌 웹사이트 구축 / AEM CMS',
    role: '웹퍼블리셔, AEM 콘텐츠 구축',
    period: '2020.08 ~ 2020.12',
    tech: ['Adobe Experience Manager(AEM)', 'HTML5', 'CSS3', 'Jira', 'Photoshop'],
    summary:
      'AEM 기반 글로벌 웹사이트에서 페이지·콘텐츠 단위의 컴포넌트 구성과 이미지·스타일 수정, 필요 시 HTML 마크업 보완 및 오픈 전후 QA를 담당했습니다.',
    tasks: [
      'AEM 컴포넌트 기반 페이지 및 콘텐츠 등록·수정',
      '페이지별 컴포넌트 구성과 노출 상태 관리',
      '이미지 및 콘텐츠 리소스 교체',
      '요구사항에 따른 CSS 수정',
      '필요한 범위의 HTML 마크업 추가·보완',
      '글로벌 페이지별 콘텐츠와 UI 노출 점검',
      '오픈 전후 페이지 QA 및 수정 대응'
    ],
    contribution: '글로벌 기준에 맞는 웹사이트 구축과 런칭에 참여하고 AEM 기반 CMS 운영 역량을 확보함',
    // 실제 화면이 남아 있지 않아 가짜 브라우저 UI 대신 타이포그래피 중심의 에디토리얼 케이스 커버 사용
    caseCover: {
      title: 'GRO6',
      tech: 'AEM',
      scope: 'Global Content Operations'
    },
    caseCoverNote:
      '원본 화면은 프로젝트 종료 및 보안상의 이유로 공개하지 않으며, 업무 범위를 설명하기 위한 케이스 커버입니다.',
    // GRO6 상세 모달에서만 21:9 가로형 배너로 노출(다른 caseCover 보유 프로젝트가 생기면
    // 기본값인 16:9를 유지 — fillModal이 이 필드 유무로 project-modal--wide-cover 클래스를 토글한다)
    caseCoverWide: true
  },
  {
    id: 'kbu-combined',
    company: '위니웍스',
    title: '경복대학교 대표·입학 웹사이트 운영',
    type: '교육기관 웹사이트 (대표·입학 통합 운영)',
    role: '웹퍼블리셔',
    period: '2015.09 ~ 2016.11',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'Bootstrap', 'PHP CMS', 'Photoshop'],
    summary: '이용 목적이 다른 대표 사이트와 입학 사이트 2곳을 함께 운영한 교육기관 웹사이트 프로젝트입니다.',
    tasks: [
      '경복대학교 대표 및 입학 웹사이트 운영·유지보수',
      '학교·학사·입학 관련 콘텐츠와 운영 페이지 수정',
      'HTML5, CSS3, JavaScript, jQuery, Bootstrap 기반 UI 구현',
      '다양한 해상도와 디바이스 환경 대응',
      '웹 표준과 크로스 브라우징 검증',
      '운영 페이지 QA 및 고객사 요구사항 반영',
      'PHP 기반 CMS를 활용한 콘텐츠 운영'
    ],
    contribution: '이용 목적과 대상이 다른 대표 사이트와 입학 사이트를 함께 운영하며 교육기관 웹서비스의 콘텐츠 구성과 UI 흐름에 대한 경험을 확보함',
    sites: [
      { name: '경복대학교 대표 웹사이트', url: 'https://www.kbu.ac.kr/kor/Main.do' },
      { name: '경복대학교 입학 웹사이트', url: 'https://kbu.ac.kr/efms/Main.do' }
    ],
    // Archive 카드 대표 이미지 — Featured의 cover(featured.js)와 동일한 파일을 사용.
    // featured-kbu.png/featured-kbu-v2.png는 제작 과정의 이전 시안이라 참조하지 않음(v3만 사용).
    thumbnail: {
      src: '/images/projects/kbu/featured-kbu-v3.png',
      alt: '경복대학교 대표·인트로·입학 웹사이트 반응형 화면',
      width: 1672,
      height: 941,
      objectPosition: 'center'
    },
    // 모달 전용 선택 필드 — 페이지(대표/인트로/입학) × 디바이스(Desktop/Tablet/Mobile) 실제 캡처 9장.
    // 다른 프로젝트에는 없는 필드이며, 없을 때는 기존처럼 project-modal__thumb만 표시된다.
    // siteName은 갤러리 캡션 전용 문구(없으면 label로 대체).
    gallery: [
      {
        id: 'main',
        label: '대표',
        siteName: '경복대학교 대표 웹사이트',
        url: 'https://www.kbu.ac.kr/kor/Main.do',
        images: {
          desktop: {
            src: '/images/projects/kbu/featured-kbu-main-pc.png',
            alt: '경복대학교 대표 웹사이트 데스크톱 화면',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/kbu/featured-kbu-main-tablet.png',
            alt: '경복대학교 대표 웹사이트 태블릿 화면',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/kbu/featured-kbu-main-mo.png',
            alt: '경복대학교 대표 웹사이트 모바일 화면',
            width: 390,
            height: 824
          }
        }
      },
      {
        id: 'intro',
        label: '인트로',
        siteName: '경복대학교 인트로 페이지',
        url: 'https://www.kbu.ac.kr/kor/intro.do',
        images: {
          desktop: {
            src: '/images/projects/kbu/featured-kbu-intro-pc.png',
            alt: '경복대학교 인트로 페이지 데스크톱 화면',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/kbu/featured-kbu-intro-tablet.png',
            alt: '경복대학교 인트로 페이지 태블릿 화면',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/kbu/featured-kbu-intro-mo.png',
            alt: '경복대학교 인트로 페이지 모바일 화면',
            width: 390,
            height: 824
          }
        }
      },
      {
        id: 'efms',
        label: '입학',
        siteName: '경복대학교 입학 웹사이트',
        url: 'https://kbu.ac.kr/efms/Main.do',
        images: {
          desktop: {
            src: '/images/projects/kbu/featured-kbu-efms-pc.png',
            alt: '경복대학교 입학 웹사이트 데스크톱 화면',
            width: 1440,
            height: 824
          },
          tablet: {
            src: '/images/projects/kbu/featured-kbu-efms-tablet.png',
            alt: '경복대학교 입학 웹사이트 태블릿 화면',
            width: 1032,
            height: 844
          },
          mobile: {
            src: '/images/projects/kbu/featured-kbu-efms-mo.png',
            alt: '경복대학교 입학 웹사이트 모바일 화면',
            width: 390,
            height: 824
          }
        }
      }
    ]
  }
];
