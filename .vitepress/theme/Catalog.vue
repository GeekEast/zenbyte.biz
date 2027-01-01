<script setup lang="ts">
import { useUI } from './interface'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { Search, Tags, Bookmark, X } from '@lucide/vue'
import { useData, useRouter } from 'vitepress'
import { sectionURL, stageIds, sectionOrder, type Section, type Article } from '../sections'
import { articles, findArticles, publishedSections, publishedTopics, useLibrary, lastUpdate } from './library'
import NoteList from './NoteList.vue'
import StageMark from './StageMark.vue'
import Comments from './Comments.vue'

const ui = useUI()
const props = defineProps<{ section?: Section; savedOnly?: boolean }>()
const { frontmatter } = useData()
const { saved } = useLibrary()
const source = computed(() => props.savedOnly ? findArticles(saved.value) : articles)
const category = ref<Section | ''>(props.section || '')
const topic = ref('')
const stage = ref('')
const tag = ref('')
const sort = ref('')
const multipleSections = publishedSections.length > 1
const count = (id: Section) => source.value.filter(a => id === a.section).length
const availableTopics = computed(() => publishedTopics.filter(id => id === topic.value ||
  source.value.some(a => a.topic === id && (!category.value || a.section === category.value))))
const group = computed(() => source.value.filter(a => (!category.value || a.section === category.value)
  && (!topic.value || a.topic === topic.value) && (!stage.value || a.stage === stage.value)))
const tags = computed(() => {
  const frequency = new Map<string, number>()
  for (const a of group.value) for (const t of a.tags) frequency.set(t, (frequency.get(t) || 0) + 1)
  return [...frequency.keys()].sort((a, b) => frequency.get(b)! - frequency.get(a)!)
})
const visible = computed(() => {
  const result = group.value.filter(a => !tag.value || a.tags.includes(tag.value))
  const newest = (a: Article, b: Article) => b.date.localeCompare(a.date)
  switch (sort.value) {
    case 'new': return result.sort(newest)
    case 'old': return result.sort((a, b) => newest(b, a))
    case 'updated': return result.sort((a, b) => lastUpdate(b).localeCompare(lastUpdate(a)))
    case 'title': return result.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'))
    default: return category.value === 'mantra' ? result.sort(sectionOrder) : result
  }
})
const active = computed(() => !!(tag.value || topic.value || stage.value || (!props.section && category.value)))
const router = useRouter()
function readQuery() {
  const q = new URLSearchParams(location.search)
  const section = q.get('section') as Section
  category.value = props.section || (publishedSections.includes(section) ? section : '')
  topic.value = publishedTopics.find(id => id === q.get('topic')) || ''
  stage.value = stageIds.find(id => id === q.get('stage')) || ''
  tag.value = q.get('tag') || ''
  sort.value = q.get('sort') || ''
  nextTick(() => {
    const nav = document.querySelector<HTMLElement>('.categories')
    const selected = nav?.querySelector<HTMLElement>('[aria-current]')
    if (nav && selected) nav.scrollLeft += selected.getBoundingClientRect().left - nav.getBoundingClientRect().left - 24
  })
}

onMounted(() => {
  readQuery()
  router.onAfterRouteChange = readQuery
})
onBeforeUnmount(() => {
  if (router.onAfterRouteChange === readQuery) router.onAfterRouteChange = undefined
})

function updateFilters(resetTag = false) {
  if (resetTag) tag.value = ''
  const url = new URL(location.href)
  const filters = { section: props.section ? '' : category.value, tag: tag.value, sort: sort.value, stage: stage.value, topic: topic.value }
  for (const [key, value] of Object.entries(filters)) {
    if (value) url.searchParams.set(key, value)
    else url.searchParams.delete(key)
  }
  history.replaceState(history.state, '', url)
}
function clear() {
  category.value = props.section || ''
  tag.value = topic.value = stage.value = sort.value = ''
  updateFilters()
}
function search() {
  document.querySelector<HTMLButtonElement>('.masthead .DocSearch-Button')?.click()
}
</script>

<template>
  <div class="archive outer">
    <div class="listhead">
      <h1>{{ savedOnly ? ui.saved : section ? ui.sections[section] : ui.allNotes }}</h1>
      <button v-if="!savedOnly" class="searchbtn inline" @click="search">
        <Search />{{ ui.search }}<kbd>Ctrl K</kbd>
      </button>
    </div>
    <p v-if="savedOnly" class="lead">{{ ui.savedHelp }}</p>
    <details v-if="frontmatter.intro" class="intro">
      <summary>{{ ui.introduction }}</summary>
      <Content class="vp-doc prose" :lang="frontmatter.lang || 'zh-CN'" />
    </details>
    <nav v-if="!savedOnly || multipleSections" class="categories" :aria-label="ui.bySection">
      <a :href="savedOnly ? '/saved' : '/docs/'" :aria-current="!category ? 'page' : undefined">
        {{ ui.allNotes }} <small v-if="multipleSections">{{ source.length }}</small>
      </a>
      <a v-for="id in publishedSections" :key="id" :aria-current="category === id ? 'page' : undefined"
          :href="savedOnly ? '/saved?section=' + id : sectionURL(id)">
        {{ !multipleSections && id === 'mantra' ? ui.sequence : ui.sections[id] }} <small v-if="multipleSections">{{ count(id) }}</small>
      </a>
    </nav>
    <div class="listgrid">
      <section class="catalog">
        <div class="listcontrols">
          <span role="status">{{ ui.count(visible.length) }}</span>
          <button v-if="active" class="clear inline" @click="clear"><X />{{ ui.clear }}</button>
          <label>
            <Tags />
            <select v-model="tag" :aria-label="ui.tags" @change="updateFilters()">
              <option value="">{{ ui.allTags }}</option>
              <option v-if="tag && !tags.includes(tag)">{{ tag }}</option>
              <option v-for="t in tags" :key="t">{{ t }}</option>
            </select>
          </label>
          <select v-model="sort" :aria-label="ui.sort" @change="updateFilters()">
            <option value="">{{ category === 'mantra' ? ui.practiceOrder : savedOnly ? ui.recentlySaved : ui.newest }}</option>
            <option v-if="category === 'mantra' || savedOnly" value="new">{{ ui.newest }}</option>
            <option value="old">{{ ui.oldest }}</option>
            <option value="updated">{{ ui.latest }}</option>
            <option value="title">{{ ui.byTitle }}</option>
          </select>
        </div>
        <div class="gardenfilters">
          <select v-if="availableTopics.length > 1 || topic" v-model="topic" :aria-label="ui.topic" @change="updateFilters(true)">
            <option value="">{{ ui.allTopics }}</option>
            <option v-for="id in availableTopics" :key="id" :value="id">{{ ui.topics[id] }}</option>
          </select>
          <select v-model="stage" :aria-label="ui.stage" @change="updateFilters(true)">
            <option value="">{{ ui.allStages }}</option>
            <option v-for="id in stageIds" :key="id" :value="id">{{ ui.stages[id].title }}</option>
          </select>
          <select v-if="!section && multipleSections" v-model="category" :aria-label="ui.section" @change="topic = ''; updateFilters(true)">
            <option value="">{{ ui.allSections }}</option>
            <option v-for="id in publishedSections" :key="id" :value="id">{{ ui.sections[id] }}</option>
          </select>
        </div>
        <NoteList v-if="visible.length" :notes="visible" show-stage :show-updates="sort === 'updated'" />
        <div v-else-if="savedOnly && !source.length" class="empty">
          <Bookmark /><p>{{ ui.noSaved }}</p>
          <a href="/docs/">{{ ui.browseAll }}</a>
        </div>
        <div v-else class="empty">
          <p>{{ stage === 'evergreen' ? ui.noEvergreen : ui.noMatches }}</p>
          <button v-if="active" @click="clear">{{ ui.clear }}</button>
          <a v-else href="/docs/">{{ ui.browseAll }}</a>
        </div>
        <div v-if="!savedOnly" class="catalog-comments"><Comments /></div>
      </section>
      <aside class="indices">
        <template v-if="availableTopics.length > 1 || topic">
          <h2>{{ ui.topic }}</h2>
          <div class="chips">
            <button v-for="id in availableTopics" :key="id" :aria-pressed="topic === id"
              @click="topic = topic === id ? '' : id; updateFilters(true)">{{ ui.topics[id] }}</button>
          </div>
        </template>
        <h2>{{ ui.stage }}</h2>
        <button v-for="id in stageIds" :key="id" class="stage-filter" :aria-pressed="stage === id"
          @click="stage = stage === id ? '' : id; updateFilters(true)">
          <StageMark :stage="id" /><span>{{ ui.stages[id].description }}</span>
        </button>
        <template v-if="tags.length">
          <h2>{{ ui.byTag }}</h2>
          <div class="chips">
            <button v-for="t in tags.slice(0, 16)" :key="t" :aria-pressed="tag === t"
              @click="tag = tag === t ? '' : t; updateFilters()">{{ t }}</button>
          </div>
        </template>
      </aside>
    </div>
  </div>
</template>
