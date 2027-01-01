import { defineConfig } from 'vitepress'
import { getSearchConfig } from './searchConfig.mts'

export default defineConfig({
  lang: 'zh-CN',
  title: 'ZenByte',
  description: '内在空间，收录日常念诵、经咒、专修与法会记录。',
  cleanUrls: true,
  metaChunk: true,
  srcExclude: ['**/README.md', '.local/**', 'private/**', 'templates/**', 'tests/**', 'playwright-report/**', 'test-results/**'],
  sitemap: { hostname: 'https://zenbyte.biz' },
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/img/enso.svg' }]],
  themeConfig: { search: getSearchConfig() },
  markdown: {
    theme: 'vesper',
    headers: { level: [2, 3] },
    image: { lazyLoading: true },
  },
  scrollOffset: 24,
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
    if (lang === 'en-US' || lang === 'zh-Hant')
      return html.replace('<html lang="zh-CN"', '<html lang="' + lang + '"')
  },
})
