// =============================================================================
// 성과 수치 — Career/Project Archive에서 사용하는 단일 출처
// =============================================================================

/**
 * Career 섹션 — 회사별 상세 수치 (career__item의 data-company 값과 매칭)
 * value/label은 기존 문장을 숫자(value)와 설명(label)으로 나눈 것일 뿐,
 * 두 값을 이어 붙이면 기존 문장과 동일한 사실을 가리킨다(새 수치 없음).
 */
export const careerMetrics = {
  bst: [
    { value: '약 5개', label: '삼성닷컴 주요 페이지 운영' },
    { value: '약 15개', label: 'Galaxy Campus 주요 페이지 운영' },
    { value: '월 1~2건', label: '신규 페이지 제작' },
    { value: '월 15~20건', label: '운영 요청 대응' },
    { value: '100%', label: '오픈 일정 준수율' },
  ],
  eluo: [{ value: '8개', label: '웹사이트 운영' }],
  winnie: [{ value: '2개', label: '웹사이트 운영' }],
};

/** Project Archive 회사 그룹 헤더 — Career 섹션과 동일한 재직 기간(project.company 전체 명칭 기준) */
export const companyPeriods = {
  '비스톤스': '2020.08 ~ 현재',
  '엘루오씨앤씨': '2017.04 ~ 2020.07',
  '위니웍스': '2015.09 ~ 2016.11',
};
