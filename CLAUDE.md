# Portfolio Project — CLAUDE.md

## 1. 프로젝트 개요

- HTML, Sass(SCSS), Vanilla JavaScript 기반 웹 포트폴리오
- React, Vue, Next.js 등 프레임워크는 사용하지 않음
- 웹 표준, 웹 접근성(WCAG), SEO를 중요하게 반영하는 9년차 웹퍼블리셔 포트폴리오
- GitHub Pages 배포를 목표로 구성

## 2. 기술 스택

- HTML5
- SCSS (Sass)
- Vanilla JavaScript — ES Modules
- Vite (빌드 도구)

## 3. 코딩 규칙

### HTML / 접근성
- 시맨틱 HTML 우선 사용 (header, nav, main, section, article, footer 등)
- div 남용 금지 — 의미 없는 div 대신 적절한 태그 선택
- 이동(링크)은 `<a>` 태그, 동작(기능)은 `<button>` 태그 사용
- 모든 `<section>`은 `aria-labelledby`로 제목과 연결
- 이미지에는 맥락에 맞는 `alt` 속성 제공 (장식 이미지는 `alt=""`)
- `focus-visible` 스타일 항상 유지 (키보드 접근성)
- `prefers-reduced-motion` 미디어 쿼리로 애니메이션 대응

### SCSS
- `@import` 사용 금지 — `@use` / `@forward` 방식으로 작성
- 파일명은 `_`(언더스코어) 접두사로 partial 구분
- 변수/믹스인은 abstracts 폴더에서 관리하고 필요한 파일에서 `@use`로 불러옴

### JavaScript
- 기능 단위로 모듈 분리 (`modules/` 폴더)
- 정적 데이터는 `data/` 폴더에 분리
- DOM 직접 조작 최소화, querySelector 사용 시 변수에 캐싱
- `type="module"` 기반 ES Modules 사용

## 4. 폴더 구조 규칙

```
src/
├── scss/
│   ├── abstracts/     # 변수(_variables.scss), 믹스인(_mixins.scss) — 출력 없는 코드만
│   ├── base/          # reset(_reset.scss), 타이포그래피(_typography.scss)
│   ├── layout/        # header, footer, 공통 section 레이아웃
│   ├── sections/      # 각 페이지 섹션별 스타일 (hero, about, career, skills, projects, contact)
│   └── components/    # 재사용 가능한 UI 단위 (button, card, skip-link 등)
│
├── js/
│   ├── modules/       # 기능 단위 모듈 (header.js, nav.js, scroll.js 등)
│   └── data/          # 정적 데이터 (projects.js, skills.js 등)
│
└── assets/
    ├── images/        # 프로젝트 스크린샷, 프로필 이미지 등
    └── icons/         # SVG 아이콘
```

## 5. 작업 방식

- 큰 작업(구조 변경, 신규 섹션 추가 등)은 먼저 계획을 제시한 뒤 승인을 받고 진행
- 접근성 또는 SEO에 불리한 구현 요청이 있을 경우, 그 이유와 대안을 함께 제시
- 파일 수정 후에는 변경된 파일 목록과 로컬 확인 방법(`npm run dev`)을 안내
