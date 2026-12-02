import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
import known from './a11y-known-issues.json' with { type: 'json' }

const knownPairs = new Set(known.colorContrast.map((c) => `${c.fg} on ${c.bg}`))

// Storybook이 만든 목록(index.json)에서 스토리를 모두 가져와 하나씩 검사
type Entry = { id: string; title: string; name: string; type: 'story' | 'docs' }
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as { entries: Record<string, Entry> }
const stories = Object.values(index.entries).filter((e) => e.type === 'story')

for (const story of stories) {
  test.describe(`${story.title} / ${story.name}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/iframe.html?id=${story.id}&viewMode=story`)
      await page.locator('#storybook-root > *').first().waitFor()
      await page.evaluate(() => document.fonts.ready)
    })

    test('화면이 기준 이미지와 같다', async ({ page }) => {
      await expect(page.locator('#storybook-root')).toHaveScreenshot(`${story.id}.png`)
    })

    test('접근성 위반이 없다', async ({ page }) => {
      const result = await new AxeBuilder({ page }).include('#storybook-root').analyze()
      // 알려진 대비 문제(a11y-known-issues.json)는 허용, 그 외 위반은 모두 실패
      const problems = result.violations.flatMap((v) =>
        v.nodes
          .filter((n) => {
            if (v.id !== 'color-contrast') return true
            const d = (n.any[0]?.data ?? {}) as { fgColor?: string; bgColor?: string }
            return !knownPairs.has(`${d.fgColor} on ${d.bgColor}`)
          })
          .map((n) => `${v.id}: ${v.help} → ${n.target.join(' ')}`),
      )
      expect(problems).toEqual([])
    })
  })
}
