# Billit Design System

[![문서 보기](https://img.shields.io/badge/문서-Storybook-FF4785?logo=storybook&logoColor=white)](https://jmseooo.github.io/Billit-design-system/)
[![CI](https://github.com/jmseooo/Billit-design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/jmseooo/Billit-design-system/actions/workflows/ci.yml)

여행 경비를 함께 기록하고 정산하는 서비스 **Billit**의 디자인 시스템입니다.
Figma 변수·스타일을 **토큰**으로 옮기고, 토큰만 사용해 **React 컴포넌트**와 **문서(Storybook)** 를 만듭니다.

- 📖 **문서 사이트: https://jmseooo.github.io/Billit-design-system/** — 색상·글자·컴포넌트 미리보기와 사용 규칙은 여기서 보세요
- 🎨 기준: Figma (변수 이름은 토큰의 `$description` 에 기록)

## 구성

```
tokens/            색·글자·간격·모서리·효과 — W3C DTCG JSON (단일 기준)
scripts/           토큰 빌드 (Style Dictionary)
build/             CSS 변수·TS 상수 (자동 생성, 커밋하지 않음)
src/components/    Button · TextField · Checkbox · Header · TabBar · Toast · Tooltip
                   Dialog · StepIndicator · ResultCard · InfoBox · Text
src/icons/         Figma 아이콘 (currentColor)
docs/              소개 · 기초 · 패턴 · 문구 규칙 · 접근성 현황 · 기여 방법
tests/             스토리 화면 비교 · 접근성 · 문서 페이지 검사 (Playwright)
```

## 사용

```bash
npm install @billit/design-system
```

```tsx
import '@billit/design-system/fonts.css'   // SUIT (선택)
import '@billit/design-system/styles.css'  // 토큰 + 컴포넌트
import { Button, TextField } from '@billit/design-system'

export function Join() {
  return (
    <div className="bl-root">
      <TextField aria-label="닉네임" placeholder="닉네임을 입력해주세요" maxLength={10} showCounter />
      <Button>이 여행 참여하기</Button>
    </div>
  )
}
```

토큰만 쓰고 싶다면:

```css
@import '@billit/design-system/tokens.css';

.my-button { background: var(--billit-color-action-primary); border-radius: var(--billit-radius-14); }
```

## 개발

```bash
npm install
npx playwright install chromium
npm run storybook          # 문서 사이트 (http://localhost:6106)
npm run build              # 패키지 빌드 → dist/
npm run build-storybook    # 정적 문서 → storybook-static/
npm test                   # 화면 비교 + 접근성 + 문서 검사
```

기여 방법은 [CONTRIBUTING.md](CONTRIBUTING.md), 변경 기록은 [CHANGELOG.md](CHANGELOG.md)를 보세요.

## 라이선스

코드: MIT · 폰트(SUIT): SIL Open Font License 1.1
소셜 로그인 로고(구글·애플·카카오)는 각 회사 브랜드 가이드를 따르므로 이 저장소에 포함하지 않습니다.
