<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, ArrowUpRight, BookOpen, CircleDot, Flower2, FolderCode, Mountain, Sunrise } from '@lucide/vue'
import { articles, findArticles, publishedTopics, useLibrary, lastUpdate } from './library'
import { topics, filterURL } from '../sections'
import { featured } from '../garden'
import NoteList from './NoteList.vue'

const icons = { daily: Sunrise, recitation: BookOpen, special: Flower2, engineering: FolderCode, tao: Mountain }
const { recent, progress } = useLibrary()
const unfinished = computed(() => findArticles(recent.value).filter(a => progress.value[a.url] > 0 && progress.value[a.url] < 100).slice(0, 3))
const selection = findArticles(featured)
const latest = [...articles].sort((a, b) => lastUpdate(b).localeCompare(lastUpdate(a))).slice(0, 3)
</script>

<template>
  <section class="landscape">
    <div class="outer">
      <div class="titlefield">
        <h1>内在空间<span class="seal" aria-hidden="true">拾<br>记</span></h1>
        <p>记下所学与亲身体会。</p>
        <a class="inkbutton" href="/docs/">翻阅笔记 <ArrowRight /></a>
      </div>
    </div>
  </section>
  <div class="outer papercols">
    <section>
      <div class="grouphead"><h2>精选笔记</h2><a href="/docs/" class="inline">查看全部 <ArrowRight /></a></div>
      <NoteList :notes="selection" />
      <div class="grouphead recent"><h2>最近更新</h2><a href="/docs/?sort=updated" class="inline">查看全部 <ArrowRight /></a></div>
      <NoteList :notes="latest" show-stage show-updates />
    </section>
    <aside class="paperaside">
      <h2>笔记主题</h2>
      <a v-for="id in publishedTopics" :key="id" class="catlink" :href="filterURL('topic', id)">
        <component :is="icons[id]" />
        <span>{{ topics[id] }}</span>
        <small>{{ articles.filter(a => a.topic === id).length }}</small>
      </a>
      <a href="/docs/mantra/0-counter" class="inline toCounter"><CircleDot />功课计数<ArrowUpRight /></a>
      <section v-if="unfinished.length" class="recent">
        <h2>继续阅读</h2>
        <a v-for="note in unfinished" :key="note.url" class="catlink" :href="note.url">
          <span>{{ note.title }}</span><small>{{ progress[note.url] }}%</small>
        </a>
      </section>
    </aside>
  </div>
</template>
