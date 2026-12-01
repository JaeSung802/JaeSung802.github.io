// =============================================================================
// Header — 모바일 메뉴 토글
// =============================================================================

import { trapFocus } from './focus-trap.js';

export function initHeader() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('primary-nav');
  if (!header || !toggle || !nav) return;

  function openNav() {
    header.classList.add('is-nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
  }

  function closeNav() {
    header.classList.remove('is-nav-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
  }

  toggle.addEventListener('click', () => {
    const isOpen = header.classList.contains('is-nav-open');
    if (isOpen) {
      closeNav();
    } else {
      openNav();
    }
  });

  // 메뉴 링크 클릭 시 모바일 메뉴 자동 닫힘
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeNav();
  });

  // ESC로 닫기 + 포커스 트랩 (모바일 오버레이 상태일 때만).
  // 트랩 대상은 nav가 아니라 header 전체여야 한다 — toggle 버튼이 DOM상 nav보다 뒤에 있어서
  // (로고 → nav 링크 → 테마 전환 → 메뉴 토글 순서), nav만 트랩하면 toggle에 포커스가 있는
  // 상태에서 Tab을 눌렀을 때 nav의 처음/끝 경계 조건에 걸리지 않아 그대로 본문(main)으로
  // 포커스가 새어나갔다(실제 키보드 조작으로 발견). header 전체를 트랩 대상으로 넓혀
  // 로고·nav 링크·테마 전환·toggle 사이에서만 순환하도록 고쳤다.
  document.addEventListener('keydown', (e) => {
    if (!header.classList.contains('is-nav-open')) return;

    if (e.key === 'Escape') {
      closeNav();
      toggle.focus();
    }

    if (e.key === 'Tab') trapFocus(e, header);
  });

  // 모바일 오버레이 상태에서 데스크톱 폭으로 리사이즈되면 열린 상태가 남지 않도록 초기화
  const desktopQuery = window.matchMedia('(min-width: 769px)');
  const resetOnDesktop = (e) => {
    if (e.matches) closeNav();
  };
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', resetOnDesktop);
  } else {
    desktopQuery.addListener(resetOnDesktop); // Safari 14 이하 폴백
  }

  // sticky Header 스크롤 시 반투명+blur 배경 부여(CSS가 backdrop-filter 지원 여부에 따라 fallback 처리)
  const syncScrolled = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 4);
  };
  syncScrolled();
  window.addEventListener('scroll', syncScrolled, { passive: true });
}
