// =============================================================================
// Scroll — 화면 진입 애니메이션 (진입 1회성, prefers-reduced-motion 존중)
// =============================================================================

// 섹션 머리말 + 각 섹션의 주요 콘텐츠 그룹 단위에만 적용 (태그·문장·버튼 단위 남발 금지)
const REVEAL_SELECTOR =
  '.section-head, .career__item, .strength__item, .skills__item, .featured-card, .process__list, .process__item';

const STAGGER_STEP_MS = 80;
const STAGGER_MAX_STEPS = 6;
const PROCESS_ITEM_BASE_DELAY_MS = 150; // Work Process 연결선이 먼저 그려진 뒤 단계가 등장하도록 하는 기본 지연

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * 지정 요소가 화면에 들어올 때 한 번만 .is-revealed를 부여.
 * 같은 목록(ul/ol)을 공유하는 형제 요소끼리는 60~80ms 단위로 stagger 지연을 둔다.
 *
 * Progressive Enhancement: IntersectionObserver를 지원하지 않는 환경에서는
 * .reveal 클래스 자체를 부여하지 않아(아래 guard) 콘텐츠가 항상 기본 상태로 보인다.
 */
export function initScrollReveal() {
  if (prefersReducedMotion()) return;
  if (typeof IntersectionObserver === 'undefined') return;

  const targets = document.querySelectorAll(REVEAL_SELECTOR);
  if (!targets.length) return;

  const indexByGroup = new Map();
  targets.forEach((el) => {
    const group = el.closest('ul, ol') || el.parentElement;
    const index = indexByGroup.get(group) ?? 0;
    indexByGroup.set(group, index + 1);

    const baseDelay = el.classList.contains('process__item') ? PROCESS_ITEM_BASE_DELAY_MS : 0;
    const stagger = Math.min(index, STAGGER_MAX_STEPS) * STAGGER_STEP_MS;
    el.style.transitionDelay = `${baseDelay + stagger}ms`;

    el.classList.add('reveal');
  });

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Hero 최초 진입 애니메이션 — 이름 아래 브라운 밑줄 → 직무 → 소개 문장 순으로 약 0.6초 안에
 * 1회만 재생(이름·CTA는 즉시 보임, CSS는 _hero.scss 참고). 스크롤 트리거가 아닌 페이지 로드
 * 1회성 애니메이션이라 앵커 이동/재방문 시 반복되지 않는다.
 */
export function initHeroIntro() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  if (prefersReducedMotion()) {
    hero.classList.add('is-intro-done');
    return;
  }

  // 초기 상태(opacity:0 등)가 먼저 페인트된 뒤 클래스를 추가해야 transition이 재생된다.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => hero.classList.add('is-intro-done'));
  });
}
