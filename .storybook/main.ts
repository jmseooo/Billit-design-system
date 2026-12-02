import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../docs/**/*.mdx', '../docs/**/*.stories.tsx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: { name: '@storybook/react-vite', options: {} },
  // GitHub Pages(https://<계정>.github.io/billit-design-system/) 하위 경로에서도 동작
  viteFinal: async (cfg) => ({ ...cfg, base: './' }),
}
export default config
