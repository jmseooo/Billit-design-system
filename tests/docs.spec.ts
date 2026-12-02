import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'

// 문서 페이지(MDX)가 에러 없이 열리고 제목이 보이는지
type Entry = { id: string; title: string; type: 'story' | 'docs' }
const index = JSON.parse(readFileSync('storybook-static/index.json', 'utf8')) as { entries: Record<string, Entry> }
const docs = Object.values(index.entries).filter((e) => e.type === 'docs')

for (const doc of docs) {
  test(`문서: ${doc.title}`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(`/iframe.html?id=${doc.id}&viewMode=docs`)
    await expect(page.locator('#storybook-docs h1').first()).toBeVisible()
    expect(errors).toEqual([])
    // 마크다운 표가 표로 그려졌는지 (| --- | 같은 원문이 보이면 실패)
    await expect(page.locator('#storybook-docs')).not.toContainText(/\|\s*-{3}/)
  })
}
