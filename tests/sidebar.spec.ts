import { test, expect } from '@playwright/test'

// 사이드바 최상위 순서가 의도대로인지 (Storybook은 그룹 없는 페이지를 위로 올리므로 모든 페이지를 그룹에 넣음)
test.use({ viewport: { width: 1200, height: 900 } })

test('사이드바 순서', async ({ page }) => {
  await page.goto('/')
  const tree = page.getByRole('treegrid', { name: 'Stories' })
  await expect(tree).toBeVisible()
  const groups = await tree.getByRole('row').evaluateAll((rows) =>
    rows.filter((r) => r.getAttribute('aria-level') === '1').map((r) => r.textContent?.trim()),
  )
  expect(groups).toEqual(['시작하기', '기초', '컴포넌트', '패턴', '가이드'])
})
