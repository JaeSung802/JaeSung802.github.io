// =============================================================================
// Theme — Light/Dark 전환, localStorage에 저장해 새로고침 후에도 유지
// =============================================================================
// 초기 테마 값 자체는 index.html의 인라인 스크립트가 첫 페인트 전에 동기적으로
// 적용한다(깜빡임 방지). 이 모듈은 버튼 상태 동기화와 클릭 토글만 담당한다.

const STORAGE_KEY = 'theme';

function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function syncButton(button) {
  const isDark = getCurrentTheme() === 'dark';
  button.setAttribute('aria-pressed', String(isDark));
  button.setAttribute('aria-label', isDark ? '라이트 테마로 전환' : '다크 테마로 전환');
}

export function initTheme() {
  const button = document.querySelector('[data-theme-toggle]');
  if (!button) return;

  syncButton(button);

  button.addEventListener('click', () => {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    syncButton(button);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // localStorage를 쓸 수 없어도(프라이빗 모드 등) 현재 세션의 토글 자체는 정상 동작
    }
  });
}
