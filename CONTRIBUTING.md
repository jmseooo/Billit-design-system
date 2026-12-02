# 기여 방법

## 원칙

1. **Figma가 기준입니다.** 디자인이 바뀌면 Figma가 먼저 바뀌고, 코드는 그걸 따라갑니다.
2. **값은 토큰에서만.** 컴포넌트 CSS에 색·크기를 직접 쓰지 않고 `var(--billit-…)` 를 씁니다.
3. **`build/` 는 직접 고치지 않습니다.** `tokens/*.json` 을 고치고 `npm run tokens` 로 다시 만듭니다.

## 시작하기

```bash
npm install
npx playwright install chromium
npm run storybook        # http://localhost:6106 에서 문서 보기
```

## 흔한 작업

### 토큰 값 바꾸기 (예: 주요 버튼 색)
1. `tokens/color.json` 에서 값 수정 — `$description` 에 Figma 변수 이름을 남깁니다.
2. `npm run tokens`
3. `npm run build-storybook && npm run test:update` → 바뀐 기준 이미지를 눈으로 확인 후 커밋

### 컴포넌트 추가
1. `src/components/이름.tsx` + `이름.stories.tsx` (스토리 `title` 은 `컴포넌트/이름`)
2. 스타일은 `src/styles/components.css` 에 `.bl-이름` 으로
3. `src/index.ts` 에서 export
4. 스토리마다 화면 비교 · 접근성 검사가 자동으로 붙습니다

### Figma 아이콘 추가
Figma에서 SVG로 내보낸 뒤 `src/icons/index.tsx` 에 컴포넌트로 추가하고, 단색 아이콘은 색을 `currentColor` 로 바꿉니다.

## 테스트

| 명령 | 하는 일 |
|---|---|
| `npm test` | 모든 스토리 화면 비교 + 접근성(axe) + 문서 페이지 열림 확인 |
| `npm run test:update` | 기준 화면 이미지 새로 찍기 (의도한 변경일 때만) |

- 기준 이미지는 macOS에서 찍었습니다. CI(리눅스)에서는 글꼴 렌더링 차이 때문에 화면 비교를 건너뛰고 접근성·문서 검사만 합니다.
- 알려진 대비 문제는 `tests/a11y-known-issues.json` 에 있습니다. 고치면 목록에서 지우세요.

## PR

1. `main` 에서 브랜치를 만듭니다 (`feat/…`, `fix/…`, `tokens/…`).
2. `npx changeset` 으로 변경 종류(patch/minor/major)와 한 줄 설명을 남깁니다.
3. PR 템플릿의 체크리스트를 채웁니다.

## 버전 규칙

- **patch** — 값 미세 조정, 버그 수정
- **minor** — 토큰·컴포넌트·변형 추가
- **major** — 토큰 이름 변경/삭제, props 변경
