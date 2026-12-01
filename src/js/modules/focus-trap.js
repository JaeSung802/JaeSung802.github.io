// =============================================================================
// Focus Trap — 모달/모바일 메뉴 등 오버레이 공용 유틸
// =============================================================================

/** 컨테이너 내 포커스 가능한 요소 목록 반환 */
export function getFocusable(container) {
  return [
    ...container.querySelectorAll(
      'button:not([disabled]), [href], [tabindex="0"]'
    ),
  ];
}

/** Tab 포커스가 container 밖으로 나가지 않도록 트랩 */
export function trapFocus(e, container) {
  const focusable = getFocusable(container);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first) {
      e.preventDefault();
      last.focus();
    }
  } else if (active === last) {
    e.preventDefault();
    first.focus();
  }
}
