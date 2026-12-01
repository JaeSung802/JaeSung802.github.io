// =============================================================================
// Back to Top — 일정 거리 이상 스크롤했을 때만 노출되는 맨 위로 이동 버튼
// =============================================================================

import { prefersReducedMotion } from './scroll.js';

const SHOW_AFTER_PX = 600;

export function initBackToTop() {
  const button = document.querySelector('[data-back-to-top]');
  if (!button) return;

  function syncVisibility() {
    button.hidden = window.scrollY < SHOW_AFTER_PX;
  }

  syncVisibility();
  window.addEventListener('scroll', syncVisibility, { passive: true });

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
}
