import { defineConfig, devices } from '@playwright/test'

// 빌드된 Storybook(storybook-static)을 6107 포트로 띄워 모든 스토리를 검사
export default defineConfig({
  testDir: './tests',
  reporter: [['list'], ['html', { open: 'never' }]],
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01 } },
  use: { baseURL: 'http://localhost:6107' },
  webServer: {
    command: 'npx http-server storybook-static -p 6107 -s',
    url: 'http://localhost:6107/index.json',
    reuseExistingServer: false,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 480, height: 900 } } }],
})
