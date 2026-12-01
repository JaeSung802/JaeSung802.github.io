import { projects } from '../data/projects.js';
import { featuredCategories } from '../data/featured.js';
import { companyPeriods } from '../data/metrics.js';
import { trapFocus } from './focus-trap.js';
import { prefersReducedMotion } from './scroll.js';

// Project Archive 회사 그룹 기본 노출 순서
const COMPANY_ORDER = ['비스톤스', '엘루오씨앤씨', '위니웍스'];

// 실제 썸네일이 없는 프로젝트의 placeholder 톤을 회사별로 일관되게 부여(개별 추측 금지)
const COMPANY_TONE = {
  비스톤스: 'navy',
  엘루오씨앤씨: 'blue',
  위니웍스: 'coral',
};

// 엘루오씨앤씨 placeholder만 project.type(실제 데이터) 기준으로 3가지 톤 중 하나를 결정적으로
// 선택한다 — 무작위가 아니라 유형 데이터 기반이라 같은 유형은 항상 같은 톤으로 보이고,
// 8개 카드가 전부 동일한 파란 박스로 반복되지 않는다. 목록에 없는 유형은 기본값(blue)으로 대체.
const ELUO_TYPE_TONE = {
  '병원 웹사이트': 'navy',
  '교육 브랜드 웹사이트': 'navy',
  '웹진 / 콘텐츠 채널': 'navy-soft',
  '뷰티 브랜드 웹사이트': 'navy-soft',
  '브랜드 웹사이트': 'blue',
  '온라인 쇼핑몰': 'blue',
};

// Project Archive 현재 필터 결과의 순서(모달 이전/다음 탐색 기준). renderArchive가 매 호출마다 갱신.
let currentArchiveList = [];
let archiveIndexById = new Map();

// ─────────────────────────────────────────────
// 유틸
// ─────────────────────────────────────────────

/** period 문자열("YYYY.MM ~ ...")에서 시작 연월을 YYYYMM 숫자로 추출 */
function parseStartYearMonth(period) {
  const match = period.match(/^(\d{4})\.(\d{2})/);
  return match ? Number(match[1]) * 100 + Number(match[2]) : 0;
}

/** 현재 진행 중인 프로젝트 여부 */
function isOngoing(period) {
  return period.includes('현재');
}

/**
 * 시작 연월 최신순 정렬. 시작일이 같으면 진행 중 프로젝트를 우선하고,
 * 그 다음은 원본 배열 순서를 유지하는 stable 정렬.
 */
function sortByRecency(list) {
  return list
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const startDiff =
        parseStartYearMonth(b.project.period) - parseStartYearMonth(a.project.period);
      if (startDiff !== 0) return startDiff;

      const ongoingDiff =
        Number(isOngoing(b.project.period)) - Number(isOngoing(a.project.period));
      if (ongoingDiff !== 0) return ongoingDiff;

      return a.index - b.index;
    })
    .map((entry) => entry.project);
}

/** 회사명 기준으로 그룹화하고, 그룹 내부는 최신 경력순으로 정렬 */
function groupByCompany(list) {
  const groups = list.reduce((acc, project) => {
    if (!acc[project.company]) acc[project.company] = [];
    acc[project.company].push(project);
    return acc;
  }, {});

  Object.keys(groups).forEach((company) => {
    groups[company] = sortByRecency(groups[company]);
  });

  return groups;
}

/** 지정된 회사 노출 순서(COMPANY_ORDER)를 우선 적용한 그룹 키 목록 */
function orderedCompanies(groups) {
  const known = COMPANY_ORDER.filter((company) => groups[company]);
  const rest = Object.keys(groups).filter((company) => !COMPANY_ORDER.includes(company));
  return [...known, ...rest];
}

/** id로 프로젝트 검색 */
function findById(id) {
  return projects.find((p) => p.id === id) ?? null;
}

// ─────────────────────────────────────────────
// 렌더링
// ─────────────────────────────────────────────

/**
 * 프로젝트 썸네일 영역 생성.
 * 1) project.thumbnail.src가 있으면 실제 이미지
 * 2) project.caseCover가 있으면(실제 화면이 없거나 공개 불가) 타이포그래피 중심 에디토리얼 케이스 커버
 * 3) 둘 다 없으면 회사명 중심의 중립적인 typographic placeholder(엘루오씨앤씨만 type 기반 톤 변형)
 * 카드 본문에 이미 project.title이 노출되므로 어느 분기도 title을 반복하지 않는다.
 */
function createThumbnail(project, extraClass = '') {
  const classes = `thumb ${extraClass}`.trim();

  if (project.thumbnail?.src) {
    const { src, alt = '', width = 640, height = 400, objectPosition } = project.thumbnail;
    const positionAttr = objectPosition ? ` style="object-position:${objectPosition}"` : '';
    return `
      <div class="${classes}">
        <img
          src="${src}"
          alt="${alt}"
          width="${width}"
          height="${height}"
          loading="lazy"
          class="thumb__image"${positionAttr}
        />
      </div>
    `;
  }

  if (project.caseCover) {
    const { title, tech, scope } = project.caseCover;
    return `
      <div class="${classes} thumb--case-cover" aria-hidden="true">
        <span class="thumb__case-badge">케이스 커버</span>
        <span class="thumb__case-title">${title}</span>
        <span class="thumb__case-meta">${tech} · ${scope}</span>
      </div>
    `;
  }

  // company만 표시 — title/type/period/tech는 모두 카드 본문에 이미 있어 placeholder에서는 반복하지 않는다.
  // 엘루오씨앤씨만 project.type 기반으로 톤이 갈려 8개 카드가 똑같은 파란 박스로 보이지 않는다.
  const tone =
    project.company === '엘루오씨앤씨'
      ? (ELUO_TYPE_TONE[project.type] ?? 'blue')
      : (COMPANY_TONE[project.company] ?? 'navy');

  return `
    <div class="${classes} thumb--placeholder thumb--${tone}" aria-hidden="true">
      <span class="thumb__cover-company">${project.company}</span>
    </div>
  `;
}

/**
 * Featured 카드 전용 썸네일. category.cover.src가 있으면 실제 이미지를(WebP+PNG fallback 지원),
 * 없으면 CSS placeholder를 반환한다. Archive/모달이 쓰는 project.thumbnail과는 별도 경로라
 * 이 함수를 바꿔도 Archive/모달 썸네일에는 영향이 없다.
 * placeholder에는 카드 본문에 다시 노출되는 category.title을 반복하지 않고,
 * 회사명과 프로젝트 개수 중심의 중립적인 typographic cover를 보여준다.
 */
function createFeaturedThumbnail(category, company, extraClass = '') {
  const classes = `thumb ${extraClass}`.trim();
  const cover = category.cover;

  // 목적이 다른 두 사이트(대표/입학)를 "비교"로 보여주는 좌우 2분할(cover.compare, 현재 kbu-combined
  // 전용) — images[]의 겹쳐진 콜라주와 달리 두 화면을 같은 크기로 나란히 두고 각각에 라벨을 붙인다.
  // 라벨(image.label)은 overflow:hidden인 이 박스 안이 아니라 호출부(createFeaturedCard)가
  // 박스 바깥에 별도로 렌더링한다(비율 고정 박스 안에 넣으면 잘릴 수 있어서).
  if (cover?.compare?.length) {
    const renderItem = (image) => `
      <div class="thumb__compare-item">
        <img
          src="${image.src}"
          alt="${image.alt ?? ''}"
          width="${image.width ?? 1440}"
          height="${image.height ?? 824}"
          loading="lazy"
          decoding="async"
          class="thumb__image"
        />
      </div>
    `;

    return `
      <div class="${classes} thumb--compare">
        ${cover.compare.map(renderItem).join('')}
      </div>
    `;
  }

  // 프로젝트 2건을 묶은 카테고리처럼 이미지 한 장으로 대표되지 않을 때의 정적 콜라주(cover.src와 양립하지 않음, images 우선)
  if (cover?.images?.length) {
    const renderLayer = (image, position) => {
      if (!image) return '';
      const posStyle = image.objectPosition ? ` style="object-position:${image.objectPosition}"` : '';
      return `
        <div class="thumb__collage-item thumb__collage-item--${position}">
          <img
            src="${image.src}"
            alt="${image.alt ?? ''}"
            width="${image.width ?? 1440}"
            height="${image.height ?? 824}"
            loading="lazy"
            decoding="async"
            class="thumb__image"${posStyle}
          />
        </div>
      `;
    };

    const [back, front] = cover.images;
    return `
      <div class="${classes} thumb--collage">
        ${renderLayer(back, 'back')}
        ${renderLayer(front, 'front')}
      </div>
    `;
  }

  if (cover?.src) {
    const { src, fallbackSrc, alt, width = 1600, height = 1000, objectPosition } = cover;
    const positionAttr = objectPosition ? ` style="object-position:${objectPosition}"` : '';
    const img = `
      <img
        src="${fallbackSrc ?? src}"
        alt="${alt ?? category.title}"
        width="${width}"
        height="${height}"
        loading="lazy"
        decoding="async"
        class="thumb__image"${positionAttr}
      />
    `;

    if (fallbackSrc && fallbackSrc !== src) {
      return `
        <div class="${classes}">
          <picture>
            <source srcset="${src}" type="image/webp" />
            ${img}
          </picture>
        </div>
      `;
    }

    return `<div class="${classes}">${img}</div>`;
  }

  // company만 표시 — 프로젝트 개수는 카드 본문(featured-card__count)에 이미 있어 반복하지 않는다.
  const tone = COMPANY_TONE[company] ?? 'navy';

  return `
    <div class="${classes} thumb--placeholder thumb--${tone}" aria-hidden="true">
      <span class="thumb__cover-company">${company}</span>
    </div>
  `;
}

/** 프로젝트 카드 article 요소 생성 (Project Archive 전용) */
// Archive는 "기간 / 프로젝트명과 역할 / 상세 버튼"이 정렬된 전폭 행 목록이다.
// 큰 캡처와 기술 태그는 목록에서 빼고 상세 모달(fillModal)에서만 확인하도록 분리했다 —
// 캡처가 있는 프로젝트와 타이포그래피 케이스 커버만 있는 프로젝트가 목록에서는 동일한
// 구조로 보이게 하기 위함(createThumbnail은 더 이상 Archive 목록에서 호출하지 않음).
function createCard(project) {
  const article = document.createElement('article');
  article.className = 'project-card';

  const archiveIndex = archiveIndexById.get(project.id);
  const indexAttr = archiveIndex !== undefined ? ` data-archive-index="${archiveIndex}"` : '';

  article.innerHTML = `
    <p class="project-card__period">${project.period}</p>
    <div class="project-card__body">
      <h4 class="project-card__title">${project.title}</h4>
      <p class="project-card__role">${project.role}</p>
    </div>
    <div class="project-card__actions">
      <button
        type="button"
        class="project-card__btn btn btn--outline"
        data-open-modal="${project.id}"${indexAttr}
        aria-haspopup="dialog"
        aria-label="${project.title} 자세히 보기"
      >
        자세히 보기
      </button>
    </div>
  `;

  return article;
}

/** 회사 그룹 div 생성 (제목 + 재직 기간/표시 개수 + 카드 그리드) */
function createGroup(company, items) {
  const group = document.createElement('div');
  // 모든 그룹이 동일한 전체 폭 행(row) 목록을 공유하므로(그룹 크기에 따른 레이아웃 분기 없음)
  // 상태 클래스 없이 단일 className만 사용한다.
  group.className = 'project-group';

  const period = companyPeriods[company];
  const meta = period ? `${period} · ${items.length}개 프로젝트` : `${items.length}개 프로젝트`;

  const header = document.createElement('div');
  header.className = 'project-group__header';
  header.innerHTML = `
    <h3 class="project-group__title">${company}</h3>
    <p class="project-group__meta">${meta}</p>
  `;
  group.appendChild(header);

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

/** Featured 카테고리 1건을 대표 카드 article로 생성 (isPrimary: 비대칭 레이아웃의 주요 카드 여부) */
function createFeaturedCard(category, isPrimary) {
  const related = category.relatedIds.map(findById).filter(Boolean);
  if (!related.length) return null;

  const article = document.createElement('article');
  // category.layout === 'flip'(현재 엘루오씨앤씨만 보유) — 이미지보다 역할·요약을 먼저 읽히게 해
  // kbu-combined(이미지 먼저)와 시각적으로 구분되는 레이아웃을 준다(≥1200px, CSS에서 처리)
  const layoutClass = category.layout === 'flip' ? ' featured-card--flip' : '';
  article.className = isPrimary
    ? 'featured-card featured-card--primary'
    : `featured-card${layoutClass}`;

  // category.hideCover(선택 필드, 현재 엘루오씨앤씨만 보유) — 대표 이미지가 없어 큰 단색 박스를
  // 보여주는 대신 썸네일 자체를 렌더링하지 않고 업무 범위·브랜드 목록이 카드의 중심이 되게 한다.
  const thumbHtml = category.hideCover
    ? ''
    : createFeaturedThumbnail(category, related[0].company, 'featured-card__thumb');

  // category.role(선택 필드) — projects.js의 실제 role과 동일한 문자열을 목록에서도
  // 한 줄로 바로 읽을 수 있도록 노출(모달을 열지 않아도 담당 역할 확인 가능)
  const roleHtml = category.role ? `<p class="featured-card__role">${category.role}</p>` : '';

  // project.sites(선택 필드, 현재 kbu-combined만 보유) — 대표/입학처럼 목적이 다른 사이트를
  // "나란히" 볼 수 있도록 2개(또는 그 이상)를 가로 목록으로 노출. 사이트 바로가기 역할도 겸함.
  const sitesHtml = related[0]?.sites?.length
    ? `
      <ul class="featured-card__sites">
        ${related[0].sites
          .map(
            (site) => `
              <li>
                <a href="${site.url}" target="_blank" rel="noopener noreferrer">
                  ${site.name}<span class="sr-only">(새 탭에서 열림)</span>
                </a>
              </li>
            `
          )
          .join('')}
      </ul>
    `
    : '';

  // category.cover.compare(선택 필드, 현재 kbu-combined만 보유) — 좌우 비교 이미지 각각의 라벨.
  // thumb 자체는 overflow:hidden + 고정 비율 박스라 안에 넣으면 잘릴 수 있어 박스 바로 아래에 둔다.
  const compareLabelsHtml = category.cover?.compare?.length
    ? `
      <div class="featured-card__compare-labels">
        ${category.cover.compare.map((img) => `<span>${img.label ?? ''}</span>`).join('')}
      </div>
    `
    : '';

  if (related.length === 1) {
    const project = related[0];
    article.innerHTML = `
      ${thumbHtml}
      ${compareLabelsHtml}
      <div class="featured-card__content">
        <h3 class="featured-card__title">${category.title}</h3>
        ${roleHtml}
        <p class="featured-card__period">${project.period}</p>
        <p class="featured-card__summary">${project.summary}</p>
        ${sitesHtml}
        <button
          type="button"
          class="featured-card__btn btn btn--outline"
          data-open-modal="${project.id}"
          aria-haspopup="dialog"
          aria-label="${category.title} 자세히 보기"
        >
          자세히 보기
        </button>
      </div>
    `;
    return article;
  }

  // relatedIds가 여러 건인 카테고리: 대표 썸네일(카테고리명) + 하위 프로젝트 목록으로 요약
  const items = related
    .map(
      (project) => `
        <li>
          <button
            type="button"
            class="featured-card__sublink"
            data-open-modal="${project.id}"
            aria-haspopup="dialog"
          >
            ${project.title}
          </button>
        </li>
      `
    )
    .join('');

  // category.summary(선택 필드) — 여러 프로젝트를 묶은 카테고리의 통합 설명(현재 엘루오씨앤씨만 보유)
  const summaryHtml = category.summary
    ? `<p class="featured-card__summary">${category.summary}</p>`
    : '';

  // category.scope(선택 필드, 현재 엘루오씨앤씨만 보유) — summary 문장을 새로 쓰지 않고 그대로
  // 구절 단위로 나눈 업무 범위를 구분선이 있는 가로 목록으로 노출
  const scopeHtml = category.scope?.length
    ? `
      <ul class="featured-card__scope">
        ${category.scope.map((s) => `<li>${s}</li>`).join('')}
      </ul>
    `
    : '';

  // category.metrics(선택 필드, 현재 samsung-annual만 보유) — data/metrics.js의 careerMetrics
  // 수치를 value/label 그대로 재사용한 통계 그리드(새 수치를 만들지 않음)
  const metricsHtml = category.metrics?.length
    ? `
      <ul class="featured-card__stats">
        ${category.metrics
          .map(
            (m) => `
              <li>
                <p class="featured-card__stat-value">${m.value}</p>
                <p class="featured-card__stat-label">${m.label}</p>
              </li>
            `
          )
          .join('')}
      </ul>
    `
    : '';

  article.innerHTML = `
    ${thumbHtml}
    <div class="featured-card__content">
      <h3 class="featured-card__title">${category.title}</h3>
      ${roleHtml}
      <p class="featured-card__count">${related.length}개 프로젝트</p>
      ${summaryHtml}
      ${scopeHtml}
      ${metricsHtml}
      <ul class="featured-card__sublist">${items}</ul>
    </div>
  `;
  return article;
}

/** Featured Projects 섹션 렌더링 — 첫 카테고리를 주요 카드로 강조 */
function renderFeatured(container) {
  const fragment = document.createDocumentFragment();
  featuredCategories.forEach((category, index) => {
    const card = createFeaturedCard(category, index === 0);
    if (!card) return;
    const li = document.createElement('li');
    li.appendChild(card);
    fragment.appendChild(li);
  });
  container.appendChild(fragment);
}

/** Archive에 노출할 프로젝트 목록 (archiveVisible: false 제외, 회사 필터 적용) */
function getArchiveProjects(filter) {
  return projects.filter((project) => {
    if (project.archiveVisible === false) return false;
    if (filter !== 'all' && project.company !== filter) return false;
    return true;
  });
}

/** 필터 버튼 라벨에 데이터 기반 개수를 덧붙임 (예: "전체 13", "비스톤스 4") */
function renderFilterCounts(filterButtons) {
  filterButtons.forEach((btn) => {
    const count = getArchiveProjects(btn.dataset.filter).length;
    const label = btn.textContent.trim();
    btn.textContent = `${label} ${count}`;
  });
}

/**
 * Project Archive 렌더링 — 회사 필터, 요약 문구(aria-live), 모달 탐색용 순서를 함께 갱신.
 * isFilterChange가 true일 때만(최초 렌더 제외) 새 카드 목록에 짧은 fade-in을 적용한다.
 */
function renderArchive(container, summaryEl, filter, isFilterChange = false) {
  const list = getArchiveProjects(filter);
  const groups = groupByCompany(list);
  const companies = orderedCompanies(groups);

  // 화면에 그려지는 순서(회사 순서 → 그룹 내 최신순)와 동일하게 탐색 목록을 구성
  currentArchiveList = companies.flatMap((company) => groups[company]);
  archiveIndexById = new Map(currentArchiveList.map((project, index) => [project.id, index]));

  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  companies.forEach((company) => {
    fragment.appendChild(createGroup(company, groups[company]));
  });
  container.appendChild(fragment);

  if (isFilterChange) {
    container.querySelectorAll('.project-card-list').forEach((cardList) => {
      cardList.classList.add('is-filtering');
    });
  }

  if (summaryEl) {
    summaryEl.textContent = `총 ${list.length}개의 프로젝트를 최신 경력순으로 정리했습니다.`;
  }
}

// ─────────────────────────────────────────────
// 모달
// ─────────────────────────────────────────────

const LINK_ICON = '<span class="project-modal__link-icon" aria-hidden="true">↗</span>';

// ─────────────────────────────────────────────
// 모달 갤러리 (project.gallery 보유 프로젝트 전용 — 현재는 경복대학교만)
// ─────────────────────────────────────────────

const GALLERY_DEVICE_ORDER = ['desktop', 'tablet', 'mobile'];
// 버튼 표시용 한글 라벨(내부 키는 데이터 구조와 맞춰 영문 유지)
const GALLERY_DEVICE_LABEL_KO = { desktop: 'PC', tablet: '태블릿', mobile: '모바일' };
// 769px 이상은 PC, 768px 이하는 모바일 — 모달을 여는 "그 순간"에만 한 번 계산한다(리사이즈로 재계산하지 않음)
const GALLERY_MOBILE_BREAKPOINT = 768;

// 현재 모달에 열려 있는 갤러리의 선택 상태(프로젝트당 1개, 모달은 싱글턴이라 전역 변수로 충분)
let galleryState = null;

function getGalleryEls(modal) {
  return {
    root: modal.querySelector('[data-modal-gallery]'),
    title: modal.querySelector('[data-gallery-title]'),
    tabs: modal.querySelector('[data-gallery-tabs]'),
    devices: modal.querySelector('[data-gallery-devices]'),
    panel: modal.querySelector('[data-gallery-panel]'),
    image: modal.querySelector('[data-gallery-image]'),
    caption: modal.querySelector('[data-gallery-status]'),
    note: modal.querySelector('[data-gallery-note]'),
    original: modal.querySelector('[data-gallery-original]')
  };
}

/** project.galleryTitle/galleryNote(선택 필드) — 현재 samsung-com·galaxy-campus에만 존재 */
function renderGalleryDisclosure(els, project) {
  if (els.title) {
    if (project.galleryTitle) {
      els.title.textContent = project.galleryTitle;
      els.title.hidden = false;
    } else {
      els.title.hidden = true;
    }
  }

  if (els.note) {
    if (project.galleryNote?.length) {
      els.note.innerHTML = project.galleryNote.map((line) => `<p>${line}</p>`).join('');
      els.note.hidden = false;
    } else {
      els.note.hidden = true;
      els.note.innerHTML = '';
    }
  }
}

function renderGalleryTabs(els, pages, activeIndex) {
  els.tabs.innerHTML = pages
    .map(
      (page, index) => `
        <button
          type="button"
          role="tab"
          id="gallery-tab-${index}"
          class="project-modal__gallery-tab"
          aria-selected="${index === activeIndex}"
          aria-controls="gallery-panel"
          tabindex="${index === activeIndex ? '0' : '-1'}"
          data-gallery-tab="${index}"
        >${page.label}</button>
      `
    )
    .join('');
  els.panel.setAttribute('aria-labelledby', `gallery-tab-${activeIndex}`);
}

function renderGalleryDevices(els, page, activeDevice) {
  const available = GALLERY_DEVICE_ORDER.filter((device) => page.images[device]);
  els.devices.innerHTML = available
    .map(
      (device) => `
        <button
          type="button"
          class="project-modal__gallery-device"
          aria-pressed="${device === activeDevice}"
          data-gallery-device="${device}"
        >${GALLERY_DEVICE_LABEL_KO[device]}</button>
      `
    )
    .join('');
}

/** 뷰포트 기준 선호 디바이스(해당 페이지에 그 캡처가 없으면 존재하는 첫 디바이스로 대체) */
function getPreferredDevice(page) {
  const preferred = window.innerWidth <= GALLERY_MOBILE_BREAKPOINT ? 'mobile' : 'desktop';
  if (page.images[preferred]) return preferred;
  return GALLERY_DEVICE_ORDER.find((d) => page.images[d]);
}

function updateGalleryImage(els, page, device, isFirstLoad) {
  const image = page.images[device];
  if (!image) return;

  const applyImage = () => {
    els.image.src = image.src;
    els.image.alt = image.alt;
    els.image.width = image.width;
    els.image.height = image.height;
    els.image.loading = isFirstLoad ? 'eager' : 'lazy';
    els.image.classList.add('is-visible');
  };

  if (isFirstLoad || prefersReducedMotion()) {
    applyImage();
  } else {
    // 180ms 정도의 짧은 opacity 전환만 허용 — 교체 직전 살짝 투명해졌다가 새 이미지로 다시 밝아진다.
    els.image.classList.remove('is-visible');
    window.setTimeout(applyImage, 180);
  }

  if (els.caption) {
    els.caption.textContent = `${page.siteName ?? page.label} · ${GALLERY_DEVICE_LABEL_KO[device]}`;
  }

  // 현재 선택된 페이지·디바이스 이미지를 새 탭으로 여는 보조 링크 — 탭/디바이스 변경마다 href 갱신
  if (els.original) {
    if (image.src) {
      els.original.href = image.src;
      els.original.hidden = false;
    } else {
      els.original.hidden = true;
      els.original.removeAttribute('href');
    }
  }
}

/** 모달을 새 프로젝트로 채울 때마다 호출. gallery가 없으면 숨기고 상태를 비운다. */
function initGallery(modal, project) {
  const els = getGalleryEls(modal);
  if (!els.root) return;

  const hasGallery = Boolean(project.gallery?.length);
  modal.classList.toggle('project-modal--has-gallery', hasGallery);

  if (!hasGallery) {
    els.root.hidden = true;
    if (els.original) {
      els.original.hidden = true;
      els.original.removeAttribute('href');
    }
    galleryState = null;
    return;
  }

  els.root.hidden = false;
  renderGalleryDisclosure(els, project);

  const firstPage = project.gallery[0];
  const initialDevice = getPreferredDevice(firstPage);
  galleryState = { project, pageIndex: 0, device: initialDevice };

  renderGalleryTabs(els, project.gallery, 0);
  renderGalleryDevices(els, firstPage, initialDevice);
  updateGalleryImage(els, firstPage, initialDevice, true);
}

/**
 * 페이지 탭 전환 — 현재 선택한 디바이스를 그대로 유지한다(해당 페이지에 그 캡처가 있을 때만).
 * 없는 경우에만 그 페이지에서 존재하는 첫 디바이스로 대체한다.
 */
function switchGalleryPage(modal, pageIndex) {
  if (!galleryState) return;
  const page = galleryState.project.gallery[pageIndex];
  if (!page) return;

  const els = getGalleryEls(modal);
  const device = page.images[galleryState.device]
    ? galleryState.device
    : GALLERY_DEVICE_ORDER.find((d) => page.images[d]);

  galleryState.pageIndex = pageIndex;
  galleryState.device = device;

  renderGalleryTabs(els, galleryState.project.gallery, pageIndex);
  renderGalleryDevices(els, page, device);
  updateGalleryImage(els, page, device, false);
}

/** 디바이스 버튼 전환 — 현재 페이지를 유지한 채 캡처만 교체 */
function switchGalleryDevice(modal, device) {
  if (!galleryState) return;
  const page = galleryState.project.gallery[galleryState.pageIndex];
  if (!page?.images[device]) return;

  galleryState.device = device;
  const els = getGalleryEls(modal);
  els.devices.querySelectorAll('[data-gallery-device]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.galleryDevice === device));
  });
  updateGalleryImage(els, page, device, false);
}

/** 모달에 프로젝트 데이터 주입. 제목(h2)이 aria-live="polite"라 프로젝트 전환 시 자동으로 안내된다. */
function fillModal(modal, project) {
  const hasGallery = Boolean(project.gallery?.length);
  const thumbEl = modal.querySelector('[data-modal-thumb]');
  if (thumbEl) {
    thumbEl.hidden = hasGallery;
    thumbEl.innerHTML = hasGallery ? '' : createThumbnail(project, 'project-modal__thumb');
  }

  // project.caseCoverWide(현재 GRO6만 보유) — 케이스 커버를 21:9 가로형으로 넓히는 범위를
  // 이 프로젝트로만 한정한다(다른 caseCover 보유 프로젝트가 생기면 기본값인 16:9 유지)
  modal.classList.toggle('project-modal--wide-cover', Boolean(project.caseCoverWide));

  // 케이스 커버(GRO6)가 실제 캡처로 오해되지 않도록 안내하는 문구
  const caseNoteEl = modal.querySelector('[data-modal-case-note]');
  if (caseNoteEl) {
    if (project.caseCoverNote) {
      caseNoteEl.textContent = project.caseCoverNote;
      caseNoteEl.hidden = false;
    } else {
      caseNoteEl.hidden = true;
    }
  }

  // 과거 작업 화면이 아니라 "현재 공개 중인 사이트"를 직접 캡처한 썸네일(ichallenge 등)에만
  // 노출되는 캡션. 고정 문구라 프로젝트마다 반복 입력하지 않고 isLiveCapture 플래그로만 판단한다.
  const liveNoteEl = modal.querySelector('[data-modal-live-note]');
  if (liveNoteEl) {
    if (project.thumbnail?.isLiveCapture) {
      liveNoteEl.textContent = '현재 공개 사이트 화면';
      liveNoteEl.hidden = false;
    } else {
      liveNoteEl.hidden = true;
    }
  }

  initGallery(modal, project);

  modal.querySelector('[data-modal-title]').textContent = project.title;
  modal.querySelector('[data-modal-meta]').textContent = `${project.company} · ${project.period}`;
  modal.querySelector('[data-modal-summary]').textContent = project.summary;
  modal.querySelector('[data-modal-type]').textContent = project.type;
  modal.querySelector('[data-modal-role]').textContent = project.role;

  // 모달 상세에서는 축약 없이 전체 기술 스택을 노출
  modal.querySelector('[data-modal-tech]').innerHTML = project.tech
    .map((t) => `<span class="tag">${t}</span>`)
    .join('');

  modal.querySelector('[data-modal-tasks]').innerHTML = project.tasks
    .map((t) => `<li>${t}</li>`)
    .join('');

  modal.querySelector('[data-modal-contribution]').textContent =
    project.contribution;

  const linkEl = modal.querySelector('[data-modal-link]');
  const sitesEl = modal.querySelector('[data-modal-sites]');

  if (project.sites?.length) {
    // 사이트가 2개 이상인 프로젝트: 단일 링크는 숨기고 목록으로 노출(동일한 CTA 스타일 공유)
    linkEl.hidden = true;
    sitesEl.hidden = false;
    sitesEl.innerHTML = project.sites
      .map(
        (site) => `
          <li>
            <a href="${site.url}" target="_blank" rel="noopener noreferrer">
              ${site.name}<span class="sr-only">(새 탭에서 열림)</span>${LINK_ICON}
            </a>
          </li>
        `
      )
      .join('');
  } else {
    sitesEl.hidden = true;
    sitesEl.innerHTML = '';
    linkEl.hidden = false;

    if (project.url) {
      linkEl.href = project.url;
      linkEl.removeAttribute('aria-disabled');
      linkEl.removeAttribute('tabindex');
      linkEl.classList.remove('is-disabled');
      linkEl.innerHTML = `사이트 바로가기 <span class="sr-only">(새 탭에서 열림)</span>${LINK_ICON}`;
    } else {
      // href가 없는 <a>는 기본적으로 포커스 대상이 아니므로 tabindex를 별도로 부여하지 않음
      linkEl.removeAttribute('href');
      linkEl.removeAttribute('tabindex');
      linkEl.setAttribute('aria-disabled', 'true');
      linkEl.classList.add('is-disabled');
      linkEl.textContent = '현재 공개 링크 확인 필요';
    }
  }

}

/** Archive 이전/다음 탐색 UI 갱신 (Featured 등 Archive 외부에서 연 경우 숨김) */
function updateModalNav(modal) {
  const navEl = modal.querySelector('[data-modal-nav]');
  const ctx = modal._archiveContext;
  if (!navEl) return;

  if (!ctx) {
    navEl.hidden = true;
    return;
  }

  const total = currentArchiveList.length;
  if (!total) {
    navEl.hidden = true;
    return;
  }

  navEl.hidden = false;
  modal.querySelector('[data-modal-counter]').textContent = `${ctx.index + 1} / ${total}`;

  const prevBtn = modal.querySelector('[data-modal-prev]');
  const nextBtn = modal.querySelector('[data-modal-next]');
  prevBtn.disabled = ctx.index <= 0;
  nextBtn.disabled = ctx.index >= total - 1;
}

/** 모달 열기 — dimmed/본문이 짧게 페이드+스케일인(약 180/240ms)되며 등장 */
function openModal(modal, project, triggerEl, archiveContext) {
  fillModal(modal, project);
  modal._archiveContext = archiveContext ?? null;
  updateModalNav(modal);

  modal.hidden = false;
  modal.dataset.closing = '';
  modal._triggerEl = triggerEl; // 닫힐 때 포커스 복귀용(이전/다음 이동과 무관하게 최초 트리거 유지)

  document.body.classList.add('is-modal-open');

  // 닫기 버튼으로 포커스 이동
  modal.querySelector('.project-modal__close').focus();

  if (prefersReducedMotion()) {
    modal.classList.add('is-open');
    return;
  }

  // hidden 해제 직후 상태가 먼저 페인트된 뒤 클래스를 추가해야 transition이 재생된다.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => modal.classList.add('is-open'));
  });
}

/**
 * 모달 닫기 — is-open을 제거해 역방향 transition을 재생한 뒤(transitionend) 실제로 숨긴다.
 * hidden 처리와 포커스 복귀를 transition 종료 "이후"로 미뤄 배경에 포커스가 먼저 노출되지 않게 한다.
 */
function closeModal(modal) {
  if (modal.hidden || modal.dataset.closing === 'true') return;

  document.body.classList.remove('is-modal-open');
  modal._archiveContext = null;

  const content = modal.querySelector('.project-modal__content');
  const trigger = modal._triggerEl;
  modal._triggerEl = null;

  const finish = (e) => {
    if (e && e.target !== content) return;
    content.removeEventListener('transitionend', finish);
    clearTimeout(fallbackId);
    // 닫히는 도중 같은 모달이 다시 열렸다면(빠른 재클릭) 여기서 숨기지 않는다.
    if (modal.dataset.closing !== 'true') return;
    modal.hidden = true;
    modal.dataset.closing = '';
    trigger?.focus();
  };

  modal.dataset.closing = 'true';
  content.addEventListener('transitionend', finish);
  // transitionend가 발생하지 않는 예외 상황(reduced-motion으로 duration이 0에 가까운 경우 포함)에 대한 안전장치
  const fallbackId = window.setTimeout(finish, 400);
  modal.classList.remove('is-open');
}

/**
 * Archive 탐색 목록 기준 이전/다음 프로젝트로 모달 내용만 교체(포커스는 모달 안에 유지).
 * 클릭한 버튼이 경계(첫/마지막)에 도달해 disabled로 바뀌면 포커스를 잃으므로,
 * 그 경우에만 안전하게 카운터로 포커스를 옮긴다.
 */
function navigateModal(modal, delta, triggerBtn) {
  const ctx = modal._archiveContext;
  if (!ctx) return;

  const nextIndex = ctx.index + delta;
  const project = currentArchiveList[nextIndex];
  if (!project) return;

  modal._archiveContext = { index: nextIndex };
  fillModal(modal, project);
  updateModalNav(modal);

  if (triggerBtn && triggerBtn.disabled) {
    modal.querySelector('[data-modal-counter]').focus();
  }
}

// ─────────────────────────────────────────────
// 초기화
// ─────────────────────────────────────────────

export function initProjects() {
  const container = document.querySelector('[data-project-list]');
  const featuredContainer = document.querySelector('[data-featured-list]');
  const modal = document.querySelector('[data-project-modal]');
  if (!modal) return;

  // Project Archive — 회사별 그룹 카드 렌더링 + 회사 필터
  if (container) {
    const summaryEl = document.querySelector('[data-archive-summary]');
    const filterButtons = document.querySelectorAll('[data-archive-filters] [data-filter]');

    renderArchive(container, summaryEl, 'all');
    renderFilterCounts(filterButtons);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.getAttribute('aria-pressed') === 'true') return;
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        renderArchive(container, summaryEl, btn.dataset.filter, true);
      });
    });
  }

  // Featured Projects — 대표 프로젝트 카드 렌더링
  if (featuredContainer) {
    renderFeatured(featuredContainer);
  }

  // 카드/서브 링크 클릭 → 모달 열기 (문서 전체에 위임, Archive·Featured 공통 처리)
  // data-archive-index가 있으면 Archive 탐색 목록 기준 이전/다음 내비게이션을 함께 노출
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-modal]');
    if (!btn) return;
    const project = findById(btn.dataset.openModal);
    if (!project) return;

    const archiveIndex = btn.dataset.archiveIndex;
    const archiveContext = archiveIndex !== undefined ? { index: Number(archiveIndex) } : null;
    openModal(modal, project, btn, archiveContext);
  });

  // 모달 내부 클릭: 닫기 / 이전 / 다음 / 갤러리 페이지 탭 / 갤러리 디바이스 버튼
  modal.addEventListener('click', (e) => {
    if (e.target.closest('[data-modal-close]')) {
      closeModal(modal);
      return;
    }
    const prevBtn = e.target.closest('[data-modal-prev]:not(:disabled)');
    if (prevBtn) {
      navigateModal(modal, -1, prevBtn);
      return;
    }
    const nextBtn = e.target.closest('[data-modal-next]:not(:disabled)');
    if (nextBtn) {
      navigateModal(modal, 1, nextBtn);
      return;
    }
    const galleryTab = e.target.closest('[data-gallery-tab]');
    if (galleryTab) {
      switchGalleryPage(modal, Number(galleryTab.dataset.galleryTab));
      return;
    }
    const galleryDevice = e.target.closest('[data-gallery-device]');
    if (galleryDevice) {
      switchGalleryDevice(modal, galleryDevice.dataset.galleryDevice);
    }
  });

  // 키보드: ESC 닫기, Tab 포커스 트랩, 갤러리 페이지 탭에서는 좌우 방향키로 이동
  document.addEventListener('keydown', (e) => {
    if (modal.hidden) return;
    if (e.key === 'Escape') closeModal(modal);
    if (e.key === 'Tab') {
      trapFocus(e, modal.querySelector('.project-modal__content'));
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && galleryState) {
      const tab = e.target.closest('[data-gallery-tab]');
      if (!tab) return;
      const nextIndex = galleryState.pageIndex + (e.key === 'ArrowRight' ? 1 : -1);
      if (!galleryState.project.gallery[nextIndex]) return;
      e.preventDefault();
      switchGalleryPage(modal, nextIndex);
      modal.querySelectorAll('[data-gallery-tab]')[nextIndex]?.focus();
    }
  });
}
