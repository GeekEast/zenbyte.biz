import { createContentLoader } from 'vitepress'
import { load } from 'cheerio'
import { sectionIds, sectionTopic, stageIds, topicIds, type Article, type Section } from '../sections'
import { featured, paths, seeds, topicOverrides } from '../garden'

declare const data: Article[]
export { data }

const site = 'https://zenbyte.biz'
const date = (raw: string) => new Date(raw).toISOString().slice(0, 10)

export default createContentLoader('docs/**/*.md', {
  includeSrc: true,
  render: true,
  transform(pages): Article[] {
    const notes = pages.filter(p => !p.url.endsWith('/') && !p.url.endsWith('/README'))
    const urls = new Set(notes.map(p => p.url))
    for (const url of [...featured, ...paths.flat(), ...seeds, ...Object.keys(topicOverrides)]) {
      if (!urls.has(url)) throw new Error('Unknown article in garden.ts: ' + url)
    }

    return notes.map(({ url, src, html, frontmatter: fm }): Article => {
      const title = fm.title || src?.match(/^#\s+(.+)$/m)?.[1]?.trim()
      const section = url.split('/')[2] as Section
      const topic = fm.topic ?? topicOverrides[url] ?? sectionTopic[section]
      const stage = fm.stage ?? (seeds.has(url) ? 'seed' : 'growing')
      if (!title || !fm.description || !fm.date || !fm.lang || !fm.tags?.length ||
          !sectionIds.includes(section) || !topicIds.includes(topic) || !stageIds.includes(stage))
        throw new Error('Invalid article metadata or heading in ' + url)

      const links = new Set<string>(fm.related ?? [])
      for (const target of links) {
        if (!urls.has(target) || target === url) throw new Error(url + ' invalid related link: ' + target)
      }
      const $ = load(html || '')
      $('a[href]').each((_, el) => {
        const href = $(el).attr('href')!
        if (!URL.canParse(href, site + url)) return
        const target = new URL(href, site + url)
        const path = decodeURI(target.pathname).replace(/\.(md|html)$/, '')
        if (target.origin === site && path !== url && urls.has(path)) links.add(path)
      })
      const updates = (fm.updates ?? []).map((item: { date: string; note: string }) => {
        if (!item.note?.trim()) throw new Error('Missing update text in ' + url)
        return { date: date(item.date), note: item.note }
      })
      return {
        title, url, section, topic, stage, links: [...links], updates, date: date(fm.date),
        description: fm.description, tags: fm.tags, lang: fm.lang, order: fm.order,
      }
    }).sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url))
  },
})
