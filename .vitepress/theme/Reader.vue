<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { ArrowLeft, ArrowRight, List, X, ZoomOut } from '@lucide/vue'
import { useData } from 'vitepress'
import { useEventListener, useThrottleFn } from '@vueuse/core'
import { filterURL, sections, sectionURL, sectionOrder, topics, type Article } from '../sections'
import { articles, useLibrary } from './library'
import StageMark from './StageMark.vue'
import ArticleTools from './ArticleTools.vue'
import Connections from './Connections.vue'
import Comments from './Comments.vue'

const props = defineProps<{ note: Article }>()
const { page } = useData()
const { progress, recent, size } = useLibrary()
const siblings = computed(() => articles.filter(a => a.section === props.note.section).sort(sectionOrder))
const index = computed(() => siblings.value.indexOf(props.note))
const previous = computed(() => siblings.value[index.value - 1])
const next = computed(() => siblings.value[index.value + 1])
const outline = computed(() => page.value.headers.flatMap(h => [h, ...h.children]))
const active = ref(outline.value[0]?.slug)
const article = ref<HTMLElement>()
const drawer = ref<HTMLDialogElement>()
const lightbox = ref<HTMLDialogElement>()
const photo = ref({ src: '', alt: '' })
const current = ref(0)
const resumeAt = ref(0)

function showPhoto(event: MouseEvent) {
  const el = event.target
  if (!(el instanceof HTMLImageElement) || el.closest('a, .VPTeamMembers')) return
  photo.value = { src: el.currentSrc, alt: el.alt }
  lightbox.value?.showModal()
}

function range() {
  if (!article.value) return 0
  return article.value.getBoundingClientRect().bottom + window.scrollY - window.innerHeight
}

function record() {
  if (!article.value?.isConnected) return
  const distance = range()
  current.value = distance <= 0 ? 100 : Math.min(100, Math.round(window.scrollY / distance * 100))
  const heading = outline.value.findLast(h => (document.getElementById(h.slug)?.getBoundingClientRect().top ?? Infinity) <= 65)
  active.value = (heading || outline.value[0])?.slug
  if (window.scrollY < 8) return
  progress.value[props.note.url] = current.value
  resumeAt.value = 0
}

onMounted(async () => {
  // A direct visit mounts the reader before the parent restores browser storage.
  await nextTick()
  if (!article.value?.isConnected) return
  const url = props.note.url
  const last = progress.value[url] || 0
  if (last < 100) resumeAt.value = last
  recent.value = [url, ...recent.value.filter(link => link !== url)].slice(0, 32)
  if (range() <= 0) progress.value[url] = 100
})
useEventListener('scroll', useThrottleFn(record, 100), { passive: true })
useEventListener('pagehide', record)

function resume() {
  window.scrollTo({ top: range() * resumeAt.value / 100, behavior: 'instant' })
  resumeAt.value = 0
}
</script>

<template>
  <div class="outer reading" :style="{ '--extra': size * 2 + 'px' }">
    <div v-if="current > 0 && current < 100" class="reading-progress" aria-hidden="true" :style="{ width: current + '%' }" />
    <ArticleTools :note="note" @directory="drawer?.showModal()" />
    <div class="readergrid">
      <div class="column">
        <article ref="article" class="paper">
          <Content class="vp-doc prose" :lang="note.lang" @click="showPhoto" />
          <div class="article-meta">
            <div class="meta">
              <time :datetime="note.date">{{ note.date.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1 年 $2 月 $3 日') }}</time>
              <i></i>
              <a v-for="tag in note.tags" :key="tag" :href="filterURL('tag', tag)">#{{ tag }}</a>
              <a :href="filterURL('topic', note.topic)">{{ topics[note.topic] }}</a>
              <a :href="filterURL('stage', note.stage)"><StageMark :stage="note.stage" /></a>
              <button v-if="resumeAt" class="resume" @click="resume">继续阅读 {{ resumeAt }}%</button>
              <span v-else-if="progress[note.url] === 100" class="readpct">已读</span>
            </div>
            <details v-if="outline.length" class="mobiletoc">
              <summary>本篇目录</summary>
              <a v-for="h in outline" :key="h.slug" :href="h.link" :class="{ sub: h.level === 3 }">{{ h.title }}</a>
            </details>
          </div>
        </article>
        <Connections :note="note" />
        <nav class="neighbours" aria-label="同栏翻页">
          <a v-if="previous" :href="previous.url"><span class="inline"><ArrowLeft />上一篇</span>{{ previous.title }}</a>
          <a v-if="next" :href="next.url" class="next"><span class="inline">下一篇<ArrowRight /></span>{{ next.title }}</a>
        </nav>
        <Comments />
      </div>
      <aside class="toc">
        <div class="tocinner">
          <nav v-if="outline.length" aria-label="本篇目录">
            <h2>本篇目录</h2>
            <a v-for="h in outline" :key="h.slug" :href="h.link" :class="{ sub: h.level === 3 }"
              :aria-current="active === h.slug ? 'location' : undefined">{{ h.title }}</a>
          </nav>
          <button class="inline directory" @click="drawer?.showModal()"><List />栏目目录</button>
          <a class="inline goBack" :href="sectionURL(note.section)"><ArrowLeft />返回{{ sections[note.section] }}</a>
        </div>
      </aside>
    </div>
    <dialog ref="drawer" class="garden-dialog" aria-label="栏目目录" @click.self="drawer?.close()">
      <div class="dialog-head">
        <h2>{{ sections[note.section] }}</h2>
        <button class="iconbtn" aria-label="关闭目录" @click="drawer?.close()"><X /></button>
      </div>
      <nav class="sibling-links" aria-label="栏目内的笔记">
        <a v-for="a in siblings" :key="a.url" :href="a.url" :lang="a.lang" :aria-current="note.url === a.url ? 'page' : undefined"
          @click="drawer?.close()">{{ a.title }}</a>
      </nav>
    </dialog>
    <dialog ref="lightbox" class="lightbox" aria-label="图片预览" @click="lightbox?.close()">
      <button class="iconbtn" aria-label="关闭大图"><ZoomOut /></button>
      <img v-if="photo.src" :src="photo.src" :alt="photo.alt">
    </dialog>
  </div>
</template>
