// =============================================================================
// Skills — 실무 기술과 학습 중인 기술을 명확히 구분
// =============================================================================

export const skillGroups = [
  {
    name: 'Professional',
    ariaLabel: '실무 기술',
    // 실제로 사용한 업무 맥락(기존 Career 데이터와 동일한 사실만 요약, 새 내용 추가 없음)
    context: '삼성닷컴·Galaxy Campus·엘루오씨앤씨·경복대학교 운영 페이지 퍼블리싱에서 실무로 사용',
    items: [
      'HTML5',
      'CSS3',
      'SCSS/Sass',
      'JavaScript',
      'jQuery',
      'AEM CMS',
      '반응형 UI',
      '웹 표준',
      '웹 접근성',
    ],
  },
  {
    name: 'Tools & Collaboration',
    ariaLabel: '협업 및 사용 도구',
    context: '비스톤스·엘루오씨앤씨 운영 프로젝트의 버전 관리·협업·디자인 전달 과정에서 사용',
    items: ['SVN', 'GitHub', 'Jira', 'Figma', 'Photoshop', 'Adobe XD'],
  },
  {
    name: 'Learning & Personal Project',
    ariaLabel: '학습 중인 기술 및 개인 프로젝트',
    context: '실무 외 개인 프로젝트와 학습을 통해 익히고 있는 기술',
    items: ['React', 'TypeScript', 'Next.js', 'Git', 'KickVista'],
  },
];
