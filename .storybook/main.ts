import type { StorybookConfig } from '@storybook/react-vite'
import remarkGfm from 'remark-gfm'

const config: StorybookConfig = {
  stories: ['../docs/**/*.mdx', '../docs/**/*.stories.tsx', '../src/**/*.stories.tsx'],
  addons: [
    {
      name: '@storybook/addon-docs',
      // MDX에서 | 표 | 문법을 쓰기 위해 GFM 플러그인 사용
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  // 사이드바 순서 (Storybook 11부터 main.ts 에서 지정)
  storySorts: [
    {
      order: ['시작하기', ['소개', '기여 방법'], '기초', ['색상', '글자', '간격과 모서리', '효과'], '컴포넌트', '패턴', ['개요', '예시'], '가이드', ['문구 규칙', '접근성 현황']],
    },
  ],
  // GitHub Pages(https://jmseooo.github.io/Billit-design-system/) 하위 경로에서도 동작
  viteFinal: async (cfg) => ({ ...cfg, base: './' }),
}
export default config
