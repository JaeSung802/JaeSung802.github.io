import '../scss/main.scss';
import { initProjects } from './modules/projects.js';
import { initHeader } from './modules/header.js';
import { initNav } from './modules/nav.js';
import { initScrollReveal, initHeroIntro } from './modules/scroll.js';
import { initEmailCopy } from './modules/contact.js';
import { initBackToTop } from './modules/back-to-top.js';
import { initTheme } from './modules/theme.js';
import { careerMetrics } from './data/metrics.js';
import { skillGroups } from './data/skills.js';
import { projects } from './data/projects.js';

// index.html의 career__item data-company(짧은 코드) ↔ projects.js의 실제 company 전체 명칭
const CAREER_COMPANY_MAP = {
  bst: '비스톤스',
  eluo: '엘루오씨앤씨',
  winnie: '위니웍스',
};

// Progressive Enhancement: 이 스크립트가 실제로 실행된 경우에만 .js를 부여한다.
// CSS의 reveal/모션 스타일은 전부 html.js 하위에서만 적용되므로,
// 스크립트가 로드되지 않거나 도중에 실패해도 콘텐츠는 항상 기본 상태로 보인다.
document.documentElement.classList.add('js');

/** Career 각 회사 카드 하단 수치를 stat grid(숫자 크게 + 설명 작게)로 렌더링 */
function renderCareerMetrics() {
  document.querySelectorAll('[data-company]').forEach((item) => {
    const metrics = careerMetrics[item.dataset.company];
    const list = item.querySelector('[data-career-metrics]');
    if (!metrics || !list) return;

    list.innerHTML = metrics
      .map(
        (metric) => `
          <li class="career__metric">
            <p class="career__metric-value">${metric.value}</p>
            <p class="career__metric-label">${metric.label}</p>
          </li>
        `
      )
      .join('');
  });
}

/**
 * Career 각 회사 카드에 "주요 기술/업무 툴" 박스를 렌더링. 새 데이터를 추가하지 않고
 * projects.js의 해당 회사 프로젝트들이 실제로 쓴 tech 배열을 모아 중복 제거해서 보여준다
 * (mjaedot.com의 "[주요기술/업무툴]" 박스 형식 참고 — 역할/기간과 함께 한 화면에서 읽히게 함).
 */
// 프로젝트마다 같은 기술을 조금씩 다르게 표기해둔 경우(예: 'HTML'/'HTML5')가 있어, 이 집계
// 박스에서만 보기 좋게 하나로 합친다. 원본 projects.js의 project.tech 값 자체는 건드리지 않는다.
const TECH_DISPLAY_ALIASES = {
  HTML: 'HTML5',
  CSS3: 'CSS/SCSS',
  'Adobe Experience Manager(AEM)': 'AEM',
  'AEM CMS': 'AEM',
};

function renderCareerTech() {
  document.querySelectorAll('[data-company]').forEach((item) => {
    const companyName = CAREER_COMPANY_MAP[item.dataset.company];
    const box = item.querySelector('[data-career-tech]');
    if (!companyName || !box) return;

    const techSet = new Set();
    projects
      .filter((project) => project.company === companyName)
      .forEach((project) =>
        project.tech.forEach((t) => techSet.add(TECH_DISPLAY_ALIASES[t] ?? t))
      );

    if (!techSet.size) return;
    box.innerHTML = [...techSet].map((t) => `<li><span class="tag">${t}</span></li>`).join('');
  });
}

/** Skills 3개 그룹(Professional / Tools & Collaboration / Learning) 렌더링 */
function renderSkills() {
  const list = document.querySelector('[data-skills-list]');
  if (!list) return;

  list.innerHTML = skillGroups
    .map(
      (group, index) => `
        <li class="skills__item">
          <h3 class="skills__category">
            <span class="skills__index" aria-hidden="true">0${index + 1}</span>
            ${group.name}
          </h3>
          ${group.context ? `<p class="skills__context">${group.context}</p>` : ''}
          <ul class="tag-list" aria-label="${group.ariaLabel}">
            ${group.items.map((item) => `<li><span class="tag">${item}</span></li>`).join('')}
          </ul>
        </li>
      `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  renderCareerMetrics();
  renderCareerTech();
  renderSkills();
  initProjects();

  initHeader();
  initNav();
  initHeroIntro();
  initScrollReveal();
  initEmailCopy();
  initBackToTop();
  initTheme();
});
