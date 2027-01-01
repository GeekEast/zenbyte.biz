<script setup lang="ts">
import { sections, sectionURL, type Article } from '../sections'
import Bookmark from './Bookmark.vue'
import { useLibrary, lastUpdate } from './library'
import StageMark from './StageMark.vue'
defineProps<{ notes: Article[]; showStage?: boolean; showUpdates?: boolean }>()
const { progress } = useLibrary()
</script>

<template>
  <ul class="entries">
    <li v-for="note in notes" :key="note.url" class="entry">
      <div class="entrybody">
        <div class="meta">
          <a :href="sectionURL(note.section)">{{ sections[note.section] }}</a>
          <i></i>
          <time v-if="showUpdates && lastUpdate(note) !== note.date" :datetime="lastUpdate(note)">更新于 {{ lastUpdate(note).replaceAll('-', '.') }}</time>
          <time v-else :datetime="note.date">{{ note.date.replaceAll('-', '.') }}</time>
          <StageMark v-if="showStage" :stage="note.stage" />
          <span v-if="progress[note.url]" class="readpct">{{ progress[note.url] >= 100 ? '已读' : progress[note.url] + '%' }}</span>
        </div>
        <a class="title" :href="note.url" :lang="note.lang">{{ note.title }}</a>
        <p :lang="note.lang">{{ note.description }}</p>
      </div>
      <Bookmark :note="note" />
    </li>
  </ul>
</template>
