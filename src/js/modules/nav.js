// =============================================================================
// Nav — 스크롤 위치에 따른 GNB 활성 링크 표시
// =============================================================================

export function initNav() {
  const links = document.querySelectorAll('.gnb__list a[href^="#"]');
  if (!links.length) return;

  const linkByTargetId = new Map();
  links.forEach((link) => {
    const id = link.getAttribute('href').slice(1);
    linkByTargetId.set(id, link);
  });

  const sections = [...linkByTargetId.keys()]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (!sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeLink = linkByTargetId.get(entry.target.id);
        if (!activeLink) return;
        links.forEach((link) => link.removeAttribute('aria-current'));
        activeLink.setAttribute('aria-current', 'page');
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}
