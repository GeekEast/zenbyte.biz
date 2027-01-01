import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { load } from 'cheerio'

const dist = '.vitepress/dist'
const origin = 'https://zenbyte.biz'
const normalize = path => decodeURIComponent(path).replace(/index\.html$/, '').replace(/\.html$/, '')
const files = readdirSync(dist, { recursive: true })
const pages = new Map(files.filter(f => f.endsWith('.html') && f !== '404.html').map(file => [
  normalize('/' + file.replaceAll('\\', '/')), load(readFileSync(join(dist, file), 'utf8')),
]))
const articles = [...pages.keys()].filter(path => path.startsWith('/docs/') && !path.endsWith('/'))

test('every page is in the sitemap and linked from home', () => {
  const sources = readdirSync('docs', { recursive: true })
    .map(path => path.replaceAll('\\', '/'))
    .filter(path => path.endsWith('.md') && !path.endsWith('README.md'))
  for (const file of sources) {
    const path = '/docs/' + file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    assert(pages.has(path), 'not built: ' + file)
  }
  const sitemap = load(readFileSync(join(dist, 'sitemap.xml'), 'utf8'), { xml: true })
  const listed = sitemap('loc').toArray().map(el => normalize(new URL(sitemap(el).text()).pathname))
  assert.deepEqual(new Set(listed), new Set(pages.keys()))
  const reached = new Set(['/'])
  for (const path of reached) {
    const $ = pages.get(path)
    assert(!/^\/(private|templates|\.local)\//.test(path), 'unpublished page: ' + path)
    assert.equal($('link[rel=canonical]').attr('href'), new URL(path, origin).href, path)
    assert.equal($('meta[property="og:url"]').attr('content'), new URL(path, origin).href, path)
    assert.equal($('meta[property="og:title"]').attr('content'), $('title').text(), path)
    $('a[href]').each((_, el) => {
      const href = $(el).attr('href')
      const target = new URL(href, origin + path)
      if (target.origin !== origin) return
      assert(!href.includes('\\'), path + ' contains a Windows path')
      const route = normalize(target.pathname)
      if (pages.has(route)) reached.add(route)
      else assert(existsSync(join(dist, route)), path + ' → ' + route)
    })
  }
  assert.deepEqual(reached, new Set(pages.keys()))
})

test('archive, sections and reader directories cover every article', () => {
  assert(articles.filter(url => url.startsWith('/docs/mantra/')).length >= 15)
  assert(articles.includes('/docs/events/guru-rinpoche-empowerment'))
  assert(articles.every(url => /^\/docs\/(mantra|events)\//.test(url)))
  const index = pages.get('/docs/')
  const all = index('.catalog a.title').toArray().map(el => index(el).attr('href'))
  assert.deepEqual(all.sort(), [...articles].sort())
  for (const path of articles) {
    const $ = pages.get(path)
    const section = pages.get(path.split('/').slice(0, 3).join('/') + '/')
    const link = 'a[href="' + path + '"]'
    assert.equal(section('.catalog ' + link).length, 1, 'missing from section ' + path)
    assert.equal($('.sibling-links ' + link).length, 1, 'missing from reader directory ' + path)
    assert.equal($('.paper .vp-doc > div > h1:first-child').length, 1, path)
    assert.match($('.article-meta time').attr('datetime'), /^\d{4}-\d\d-\d\d$/, path)
    for (const filter of ['tag', 'stage', 'topic'])
      assert($('.article-meta a[href*="?' + filter + '="]').length, path + ' missing ' + filter)
    assert.deepEqual($('.sibling-links a').toArray().map(el => $(el).attr('href')).sort(),
      section('.catalog a.title').toArray().map(el => section(el).attr('href')).sort(), path)
    assert($('meta[name=description]').attr('content')?.trim(), path)
    assert.equal($('html').attr('lang'), index('.catalog ' + link).attr('lang'), path)
  }
  assert.equal(pages.get('/docs/mantra/0-counter')('html').attr('lang'), 'zh-CN')
  assert.equal(pages.get('/docs/mantra/1.3-lian-shi-qi-ju')('html').attr('lang'), 'zh-Hant')
  const mantra = pages.get('/docs/mantra/')
  const links = selector => mantra(selector).toArray().map(el => mantra(el).attr('href'))
  const counter = pages.get('/docs/mantra/0-counter')
  assert.deepEqual(counter('.sibling-links a').toArray().map(el => counter(el).attr('href')), links('.catalog a.title'))
})

test('retired pages and media are absent from the built site', () => {
  for (const path of pages.keys()) {
    assert(!/^\/docs\/(badminton|bugs|life|notes)\//.test(path), path)
    assert(!/^\/docs\/events\/(aws-summit-2024|build-self-healing-code|product-hunt-2024|scalable-custom-authorization|thoughtworks-radar)$/.test(path), path)
  }
  const featured = pages.get('/')('.entries .title')
  assert(featured.length > 0)
  assert(!files.some(f => /\.(mp4|gif)$/i.test(f)))
})

test('practice illustrations and recitation audio are preserved and deferred', () => {
  let images = 0
  let recordings = 0
  for (const [path, $] of pages) {
    let total = 0
    $('main audio').each((_, el) => {
      assert($(el).is('[controls][loop][preload=none]'), path)
      assert($(el).find('source[type="audio/mpeg"][src$=".mp3"]').length, path)
      recordings++
    })
    $('main img[src], main video[src], main video[poster]').each((_, el) => {
      for (const attr of ['src', 'poster']) {
        const src = $(el).attr(attr)
        if (!src) continue
        const url = new URL(src, origin + path)
        if (url.origin !== origin || !path.startsWith('/docs/')) continue
        const file = join(dist, decodeURIComponent(url.pathname))
        assert(existsSync(file), file)
        total += statSync(file).size
        assert.match(src, /\.(webp|mp4)$/i, path)
        assert($(el).attr('width') && $(el).attr('height'), path)
        if (el.name === 'img') {
          assert.equal($(el).attr('loading'), 'lazy', path)
          images++
        }
      }
      if (el.name === 'video') {
        assert.equal($(el).attr('preload'), 'none')
        assert($(el).is('[controls][poster][muted]'))
      }
    })
    assert(total < 10 * 1024 * 1024, path + ' exceeds the 10 MiB media budget')
  }
  assert(images >= 20)
  assert(recordings >= 3)
})
