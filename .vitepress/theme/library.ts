import { useStorage } from '@vueuse/core'
import { inject, provide, type InjectionKey } from 'vue'
import { data } from './articles.data'
import { sectionIds, topicIds, type Article } from '../sections'

export const articles = data
export const publishedSections = sectionIds.filter(id => articles.some(a => a.section === id))
export const publishedTopics = topicIds.filter(id => articles.some(a => a.topic === id))
export const lastUpdate = (a: Article) => a.updates.reduce((latest, item) =>
  item.date > latest ? item.date : latest, a.date)
export const byURL = new Map(articles.map(a => [a.url, a]))
export function findArticles(urls: string[]) {
  return urls.map(url => byURL.get(url)).filter((a): a is Article => !!a)
}

const key: InjectionKey<ReturnType<typeof provideLibrary>> = Symbol('library')
export function provideLibrary() {
  const options = { initOnMounted: true, writeDefaults: false }
  const saved = useStorage<string[]>('zenbyte:saved', [], undefined, options)
  const recent = useStorage<string[]>('zenbyte:recent', [], undefined, options)
  const progress = useStorage<Record<string, number>>('zenbyte:progress', {}, undefined, options)
  const size = useStorage('zenbyte:size', 0, undefined, options)
  function toggle(url: string) {
    saved.value = saved.value.includes(url)
      ? saved.value.filter(link => link !== url)
      : [url, ...saved.value]
  }
  const library = { saved, progress, recent, size, toggle }
  provide(key, library)
  return library
}

export function useLibrary() {
  return inject(key)!
}
