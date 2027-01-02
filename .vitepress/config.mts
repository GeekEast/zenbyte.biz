import { globSync } from 'node:fs'
import { basename } from 'node:path'
import { defineConfig } from 'vitepress'
import { getSearchConfig } from './searchConfig.mts'
import { defaultTitles, pageHeading } from './pageTitles'
import { sectionIds } from './sections'

// A section index becomes public with its first note, including in the sitemap.
const emptyIndexes = sectionIds
  .filter(id => !globSync(`docs/${id}/**/*.md`).some(file => !['index.md', 'README.md'].includes(basename(file))))
  .map(id => `docs/${id}/index.md`)

export default defineConfig({
  lang: 'en',
  appearance: 'dark',
  title: 'ZenByte',
  description: '内在空间，记录学习、实践与修行的个人手记。',
  cleanUrls: true,
  metaChunk: true,
  srcExclude: ['**/README.md', '.local/**', 'private/**', 'templates/**', 'tests/**', 'playwright-report/**', 'test-results/**', ...emptyIndexes],
  sitemap: { hostname: 'https://zenbyte.biz' },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/img/zenbyte.svg' }],
    // VitePress stored "auto" even for visitors who never picked a theme.
    // Migrate once before first paint. Later toggles can also save "auto".
    ['script', {}, `(() => {
      try {
        const key = 'vitepress-theme-appearance'
        if (localStorage.getItem('zenbyte:dark-default')) return
        if (localStorage.getItem(key) === 'auto') localStorage.removeItem(key)
        localStorage.setItem('zenbyte:dark-default', '1')
      } catch {}
    })()`],
  ],
  themeConfig: { search: getSearchConfig() },
  markdown: {
    theme: 'vesper',
    headers: { level: [2, 3] },
    image: { lazyLoading: true },
  },
  scrollOffset: 24,
  transformPageData({ frontmatter }) {
    const title = pageHeading(defaultTitles, frontmatter.layout, frontmatter.section)
    if (title) return { title }
  },
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    const canonical = new URL(path, 'https://zenbyte.biz/').href
    return [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:url', content: canonical }],
      ['meta', { property: 'og:type', content: pageData.frontmatter.date ? 'article' : 'website' }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:image', content: 'https://zenbyte.biz/img/ink.webp' }],
      ['meta', { property: 'og:image:alt', content: '山水手记，松下远山与江上一叶小舟' }],
    ]
  },
  transformHtml(html, _id, { pageData }) {
    const lang = pageData.frontmatter.lang
    if (lang === 'zh-CN' || lang === 'zh-Hant' || lang === 'en-US')
      return html.replace('<html lang="en"', '<html lang="' + lang + '"')
  },
})
