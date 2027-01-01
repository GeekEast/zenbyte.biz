import { readdirSync } from 'node:fs'
import { expect, test } from '@playwright/test'

function countArticles(folder: string) {
  return readdirSync(folder, { recursive: true, encoding: 'utf8' })
    .filter(path => path.endsWith('.md') && !/(^|[\\/])(index|README)\.md$/.test(path)).length
}

test.beforeEach(async ({ page, baseURL }) => {
  // Only the generated site should be required for reading and local search.
  await page.route('**/*', route => route.request().url().startsWith(baseURL + '/')
    ? route.continue() : route.abort())
  page.on('pageerror', error => { throw error })
})

test('filter the archive, reload, and open a tagged note', async ({ page }) => {
  await page.goto('/docs/')
  const rows = page.locator('.catalog li')
  await expect(rows).toHaveCount(countArticles('docs'))
  await page.locator('.categories a[href="/docs/notes/"]').click()
  await expect(rows).toHaveCount(countArticles('docs/notes'))
  await page.getByRole('combobox', { name: '标签' }).selectOption('Python')
  await page.reload()
  await expect(page.getByRole('combobox', { name: '标签' })).toHaveValue('Python')
  await page.locator('.catalog a.title[href$="/python/string"]').click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('String')
  await page.getByRole('link', { name: '#Syntax' }).click()
  await expect(page.getByRole('combobox', { name: '标签' })).toHaveValue('Syntax')
})

test('search in English and Chinese without third-party calls', async ({ page }) => {
  await page.goto('/')
  await page.locator('.DocSearch-Button').click()
  const input = page.locator('#localsearch-input')
  await input.fill('Jupyter')
  await expect(page.locator('.result').first()).toContainText('Jupyter')
  await input.fill('功课')
  await page.locator('.result[href*="/docs/mantra/0-counter"]').first().click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await expect(page.locator('.counter output')).toHaveText('0000')
})

test('counter waits for its scripts and restores the saved count before the first click', async ({ page }) => {
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route('**/assets/*.js', async route => {
    await gate
    await route.fallback()
  })
  await page.goto('/docs/mantra/0-counter', { waitUntil: 'commit' })
  const add = page.getByRole('button', { name: '加一' })
  try {
    await expect(add).toBeDisabled()
    await expect(page.locator('.counter')).toHaveAttribute('aria-busy', 'true')
    await page.evaluate(() => localStorage.setItem('zenbyte:counter', '41'))
  } finally {
    release()
  }
  await expect(add).toBeEnabled()
  await expect(page.locator('.counter output')).toHaveText('0041')
  await add.click()
  await expect(page.locator('.counter output')).toHaveText('0042')
})

test('counter persists, respects bounds and leaves the search field alone', async ({ page }) => {
  await page.goto('/docs/mantra/0-counter')
  const out = page.locator('.counter output')
  await page.getByRole('button', { name: '加一' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowLeft')
  await expect(out).toHaveText('0001')
  await page.locator('.DocSearch-Button').click()
  await page.locator('#localsearch-input').press('ArrowRight')
  await expect(out).toHaveText('0001')
  await page.keyboard.press('Escape')
  await page.reload()
  await expect(out).toHaveText('0001')
  await page.getByRole('button', { name: '清零', exact: true }).click()
  await page.getByRole('button', { name: '确认清零' }).click()
  await page.keyboard.press('ArrowLeft')
  await expect(out).toHaveText('0000')
  await page.evaluate(() => localStorage.setItem('zenbyte:counter', '9999'))
  await page.reload()
  await expect(page.getByRole('button', { name: '加一' })).toBeDisabled()
  await page.keyboard.press('ArrowRight')
  await expect(out).toHaveText('9999')
})

test('save a note, resume a reading position and remove it', async ({ page }) => {
  await page.goto('/docs/notes/python/file-i-o')
  await page.locator('.article-tools .save').click()
  await expect(page.locator('.article-tools .save')).toHaveAttribute('aria-pressed', 'true')
  await page.evaluate(() => window.scrollTo(0, 760))
  await expect(page.locator('.reading-progress')).toBeVisible()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('zenbyte:progress'))).toContain('/docs/notes/python/file-i-o')
  await page.goto('/saved')
  await page.locator('.catalog a.title').click()
  await page.getByRole('button', { name: /继续阅读/ }).click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500)
  await page.goto('/saved')
  await page.getByRole('button', { name: /取消收藏/ }).click()
  await page.reload()
  await expect(page.locator('.catalog')).toContainText('还没有收藏')
})

test('section navigation and touch controls at phone width', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true })
  await page.route('**/*', route => route.request().url().startsWith(baseURL + '/') ? route.continue() : route.abort())
  for (const path of ['/', '/docs/', '/docs/notes/', '/docs/mantra/', '/docs/mantra/0-counter']) {
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBeTruthy()
  }
  await page.getByRole('button', { name: '加一' }).tap()
  await expect(page.locator('.counter output')).toHaveText('0001')
  await page.getByRole('button', { name: '栏目目录' }).tap()
  await expect(page.locator('.sibling-links')).toBeVisible()
  await page.locator('.sibling-links a[href$="/3-leng-yan-zhou"]').tap()
  await expect(page.locator('main h1')).toContainText('楞严咒')
  await page.getByRole('button', { name: '打开导航' }).tap()
  await page.locator('#main-nav a[href="/docs/"]').tap()
  await page.getByRole('combobox', { name: '花园主题' }).selectOption('sports')
  await expect(page.locator('.catalog .entry')).toHaveCount(countArticles('docs/badminton'))
  await page.close()
})

test('looping clips have playable sources and posters', async ({ page }) => {
  await page.goto('/docs/badminton/badminton-gif')
  const clip = page.locator('video').first()
  await clip.evaluate(async el => {
    const video = el as HTMLVideoElement
    await video.play()
    video.pause()
  })
  expect(await clip.evaluate(el => (el as HTMLVideoElement).videoWidth)).toBeGreaterThan(0)
})

test('garden filters survive refresh and navigation through the same archive URL', async ({ page }) => {
  await page.goto('/')
  const topic = page.locator('.paperaside a[href$="topic=experiments"]')
  const count = Number(await topic.locator('small').textContent())
  await topic.click()
  await expect(page.locator('.catalog .entry')).toHaveCount(count)
  await page.locator('.stage-filter').filter({ hasText: '生长' }).click()
  await page.getByRole('combobox', { name: '标签' }).selectOption('Python')
  await page.reload()
  await expect(page.getByRole('combobox', { name: '标签' })).toHaveValue('Python')
  await expect(page.locator('.chips button[aria-pressed=true]').first()).toHaveText('实验')
  await expect(page.locator('.stage-filter[aria-pressed=true]')).toContainText('生长')
  const matches = await page.locator('.catalog .entry').count()
  expect(matches).toBeGreaterThan(0)
  await page.locator('#main-nav a[href="/docs/"]').click()
  await expect(page.locator('.catalog .entry')).toHaveCount(countArticles('docs'))
  await page.goBack()
  await expect(page.locator('.catalog .entry')).toHaveCount(matches)
  await page.goto('/docs/?tag=__no_such_tag__')
  await expect(page.locator('.empty')).toBeVisible()
  await page.locator('.empty button').click()
  await expect(page.locator('.catalog .entry')).toHaveCount(countArticles('docs'))
})

test('read, enlarge a diagram, share a stable link and follow a reading path', async ({ page }) => {
  const path = '/docs/notes/network/how-http-workds'
  await page.goto(path)
  await page.getByRole('button', { name: '分享文章' }).click()
  await expect(page.getByRole('textbox', { name: '文章链接' })).toHaveValue('https://zenbyte.biz' + path)
  await page.keyboard.press('Escape')
  const size = () => page.locator('.paper .prose').evaluate(el => parseFloat(getComputedStyle(el).fontSize))
  const standard = await size()
  await page.getByRole('button', { name: /调整字号/ }).click()
  await expect.poll(size).toBe(standard + 2)
  await page.reload()
  await expect.poll(size).toBe(standard + 2)
  await page.getByRole('button', { name: '深色阅读' }).click()
  await expect(page.locator('html')).toHaveClass(/dark/)
  await page.locator('.toc a[href="#mechanism"]').click()
  await expect(page).toHaveURL(/#mechanism$/)
  await page.locator('.paper img').first().click()
  await expect(page.getByRole('dialog', { name: '图片预览' })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.locator('.connections a[href$="/how-tcp-ip-works"]').click()
  await expect(page.locator('.paper h1')).toContainText('How TCP/IP works')
})

test('direct article visits read existing local bookmarks and progress', async ({ page }) => {
  const path = '/docs/notes/python/file-i-o'
  await page.goto('/')
  await page.evaluate(url => {
    localStorage.setItem('zenbyte:saved', JSON.stringify([url]))
    localStorage.setItem('zenbyte:progress', JSON.stringify({ [url]: 41 }))
  }, path)
  await page.goto(path)
  await expect(page.locator('.article-tools .save')).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: '继续阅读 41%' })).toBeVisible()
  await page.goto('/')
  await expect(page.locator('.paperaside .recent')).toContainText('File & I/O')
})
