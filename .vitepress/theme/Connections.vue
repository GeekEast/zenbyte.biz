<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUpRight } from '@lucide/vue'
import { paths } from '../garden'
import type { Article } from '../sections'
import { articles, findArticles } from './library'

const props = defineProps<{ note: Article }>()
const groups = computed(() => {
  const note = props.note
  const seen = new Set([note.url])
  function unique(items: Article[]) {
    return items.filter(a => !seen.has(a.url) && seen.add(a.url))
  }
  const outgoing = unique(findArticles(note.links))
  const incoming = unique(articles.filter(a => a.links.includes(note.url)))
  const trails = unique(findArticles(paths.filter(p => p.includes(note.url)).flat()))
  const matches = articles.map(a => ({
    a, score: a.tags.filter(t => note.tags.includes(t)).length,
  })).filter(m => m.score).sort((a, b) => b.score - a.score)
  const related = unique(matches.map(m => m.a)).slice(0, Math.max(0, 3 - trails.length))
  return [
    { title: '本文关联', notes: outgoing },
    { title: '链接到这里', notes: incoming },
    { title: '延伸阅读', notes: trails },
    { title: '同标签笔记', notes: related },
  ].filter(g => g.notes.length)
})
</script>

<template>
  <section v-if="note.updates.length" class="connections">
    <h2>成长记录</h2>
    <p v-for="update in note.updates" :key="update.date + update.note">
      <time :datetime="update.date">{{ update.date }}</time> {{ update.note }}
    </p>
  </section>
  <section v-for="group in groups" :key="group.title" class="connections">
    <h2>{{ group.title }}</h2>
    <a v-for="a in group.notes" :key="a.url" :href="a.url" :lang="a.lang">{{ a.title }}<ArrowUpRight /></a>
  </section>
</template>
