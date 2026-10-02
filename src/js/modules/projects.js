import { projects } from '../data/projects.js';

// ─────────────────────────────────────────────
// 유틸
// ─────────────────────────────────────────────

/** 회사명 기준으로 프로젝트를 그룹화 (데이터 순서 유지) */
function groupByCompany(list) {
  return list.reduce((acc, project) => {
    if (!acc[project.company]) acc[project.company] = [];
    acc[project.company].push(project);
    return acc;
  }, {});
}

/** id로 프로젝트 검색 */
function findById(id) {
  return projects.find((p) => p.id === id) ?? null;
}

/** 모달 내 포커스 가능한 요소 목록 반환 */
function getFocusable(container) {
  return [
    ...container.querySelectorAll(
      'button:not([disabled]), [href], [tabindex="0"]'
    ),
  ];
}

// ─────────────────────────────────────────────
// 렌더링
// ─────────────────────────────────────────────

/** 프로젝트 카드 article 요소 생성 */
function createCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';

  const techItems = project.tech
    .map((t) => `<li><span class="tag">${t}</span></li>`)
    .join('');

  article.innerHTML = `
    <h4 class="project-card__title">${project.title}</h4>
    <p class="project-card__type">${project.type}</p>
    <p class="project-card__period">${project.period}</p>
    <ul class="tag-list project-card__tags" aria-label="사용 기술">
      ${techItems}
    </ul>
    <button
      type="button"
      class="project-card__btn btn btn--outline"
      data-open-modal="${project.id}"
      aria-haspopup="dialog"
    >
      자세히 보기<span class="sr-only">, ${project.title}</span>
    </button>
  `;

  return article;
}

/** 회사 그룹 div 생성 */
function createGroup(company, items) {
  const group = document.createElement('div');
  group.className = 'project-group';

  const label = document.createElement('h3');
  label.className = 'project-group__label';
  label.textContent = company;
  group.appendChild(label);

  const list = document.createElement('ul');
  list.className = 'project-card-list';

  items.forEach((project) => {
    const li = document.createElement('li');
    li.appendChild(createCard(project));
    list.appendChild(li);
  });

  group.appendChild(list);
  return group;
}

// ─────────────────────────────────────────────
// 모달
// ─────────────────────────────────────────────

/** 모달에 프로젝트 데이터 주입 */
function fillModal(modal, project) {
  modal.querySelector('[data-modal-company]').textContent = project.company;
  modal.querySelector('[data-modal-title]').textContent = project.title;
  modal.querySelector('[data-modal-summary]').textContent = project.summary;
  modal.querySelector('[data-modal-type]').textContent = project.type;
  modal.querySelector('[data-modal-role]').textContent = project.role;

  modal.querySelector('[data-modal-tech]').innerHTML = project.tech
    .map((t) => `<span class="tag">${t}</span>`)
    .join('');

  modal.querySelector('[data-modal-tasks]').innerHTML = project.tasks
    .map((t) => `<li>${t}</li>`)
    .join('');

  modal.querySelector('[data-modal-contribution]').textContent =
    project.contribution;

  const linkEl = modal.querySelector('[data-modal-link]');
  if (project.url) {
    linkEl.href = project.url;
    linkEl.removeAttribute('aria-disabled');
    linkEl.removeAttribute('tabindex');
    linkEl.classList.remove('is-disabled');
    linkEl.innerHTML =
      '사이트 바로가기 <span class="sr-only">(새 탭에서 열림)</span>';
  } else {
    linkEl.removeAttribute('href');
    linkEl.setAttribute('aria-disabled', 'true');
    linkEl.setAttribute('tabindex', '0');
    linkEl.classList.add('is-disabled');
    linkEl.textContent = '현재 공개 링크 확인 필요';
  }
}

/** 모달 열기 */
function openModal(modal, project, triggerEl) {
  fillModal(modal, project);

  modal.hidden = false;
  modal._triggerEl = triggerEl; // 닫힐 때 포커스 복귀용

  document.body.classList.add('is-modal-open');

  // 닫기 버튼으로 포커스 이동
  modal.querySelector('.project-modal__close').focus();
}

/** 모달 닫기 */
function closeModal(modal) {
  modal.hidden = true;
  document.body.classList.remove('is-modal-open');

  // 모달을 열었던 버튼으로 포커스 복귀
  modal._triggerEl?.focus();
  modal._triggerEl = null;
}

/** Tab 포커스가 모달 밖으로 나가지 않도록 트랩 */
function trapFocus(e, modal) {
  const content = modal.querySelector('.project-modal__content');
  const focusable = getFocusable(content);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first) {
      e.preventDefault();
      last.focus();
    }
  } else {
    if (active === last) {
      e.preventDefault();
      first.focus();
    }
  }
}

// ─────────────────────────────────────────────
// 초기화
// ─────────────────────────────────────────────

export function initProjects() {
  const container = document.querySelector('[data-project-list]');
  const modal = document.querySelector('[data-project-modal]');
  if (!container || !modal) return;

  // 회사별 그룹으로 카드 렌더링
  const groups = groupByCompany(projects);
  const fragment = document.createDocumentFragment();
  Object.entries(groups).forEach(([company, items]) => {
    fragment.appendChild(createGroup(company, items));
  });
  container.appendChild(fragment);

  // 카드 버튼 클릭 → 모달 열기 (이벤트 위임)
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-modal]');
    if (!btn) return;
    const project = findById(btn.dataset.openModal);
    if (project) openModal(modal, project, btn);
  });

  // 닫기 버튼 / 배경(dimmed) 클릭 → 모달 닫기
  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-modal-close]')) closeModal(modal);
  });

  // 키보드: ESC 닫기, Tab 포커스 트랩
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal(modal);
    if (e.key === 'Tab') trapFocus(e, modal);
  });
}
