<script setup lang="ts">
import { useUI } from './interface'
import { computed } from 'vue'
import { ArrowRight, ArrowUpRight, BookOpen, CircleDot, Flower2, FolderCode, Mountain, Sunrise } from '@lucide/vue'
import { articles, findArticles, publishedTopics, useLibrary, lastUpdate } from './library'
import { filterURL } from '../sections'
import { featured } from '../garden'
import NoteList from './NoteList.vue'

const ui = useUI()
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
        <h1>{{ ui.name }}<span class="seal" aria-hidden="true">拾<br>记</span></h1>
        <p>{{ ui.tagline }}</p>
        <a class="inkbutton" href="/docs/">{{ ui.browse }} <ArrowRight /></a>
      </div>
    </div>
  </section>
  <div class="outer papercols">
    <section>
      <div class="grouphead"><h2>{{ ui.featured }}</h2><a href="/docs/" class="inline">{{ ui.viewAll }} <ArrowRight /></a></div>
      <NoteList :notes="selection" />
      <div class="grouphead recent"><h2>{{ ui.latest }}</h2><a href="/docs/?sort=updated" class="inline">{{ ui.viewAll }} <ArrowRight /></a></div>
      <NoteList :notes="latest" show-stage show-updates />
    </section>
    <aside class="paperaside">
      <h2>{{ ui.topic }}</h2>
      <a v-for="id in publishedTopics" :key="id" class="catlink" :href="filterURL('topic', id)">
        <component :is="icons[id]" />
        <span>{{ ui.topics[id] }}</span>
        <small>{{ articles.filter(a => a.topic === id).length }}</small>
      </a>
      <a href="/docs/mantra/0-counter" class="inline toCounter"><CircleDot />{{ ui.counter }}<ArrowUpRight /></a>
      <section v-if="unfinished.length" class="recent">
        <h2>{{ ui.resume }}</h2>
        <a v-for="note in unfinished" :key="note.url" class="catlink" :href="note.url">
          <span :lang="note.lang">{{ note.title }}</span><small>{{ progress[note.url] }}%</small>
        </a>
      </section>
    </aside>
  </div>
</template>
