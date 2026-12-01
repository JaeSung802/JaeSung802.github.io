// =============================================================================
// Contact — 이메일 주소 복사
// =============================================================================

// 실제 주소가 아닌 것으로 간주할 플레이스홀더 — 이 중 하나면 복사 버튼을 노출하지 않음
const PLACEHOLDER_EMAILS = ['your@email.com', 'email@example.com'];
const PLACEHOLDER_DOMAIN = 'example.com';

function isPlaceholderEmail(email) {
  if (!email) return true;
  if (PLACEHOLDER_EMAILS.includes(email.toLowerCase())) return true;
  return email.toLowerCase().endsWith(`@${PLACEHOLDER_DOMAIN}`);
}

/**
 * 이메일 복사 버튼 초기화. Email 링크의 mailto: 값에서 주소를 읽어와,
 * 실제 주소(플레이스홀더가 아닌 값)일 때만 버튼을 노출한다.
 * 클립보드 API가 없거나 실패해도 기존 mailto 링크는 그대로 동작한다.
 */
export function initEmailCopy() {
  const link = document.querySelector('[data-email-link]');
  const button = document.querySelector('[data-copy-email]');
  const status = document.querySelector('[data-copy-status]');
  if (!link || !button) return;

  // 같은 버튼에 리스너가 중복으로 붙지 않도록 가드
  if (button.dataset.copyBound === 'true') return;

  const href = link.getAttribute('href') || '';
  const email = href.replace(/^mailto:/i, '').split('?')[0].trim();

  if (isPlaceholderEmail(email)) {
    button.hidden = true;
    if (status) status.textContent = '';
    return;
  }

  button.hidden = false;
  button.dataset.copyBound = 'true';

  button.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(email);
      if (status) status.textContent = '이메일 주소를 복사했습니다.';
    } catch {
      // 클립보드 API를 사용할 수 없거나 실패해도 mailto 링크는 별도로 정상 동작
      if (status) status.textContent = '복사에 실패했습니다. Email 링크를 이용해 주세요.';
    }
  });
}
