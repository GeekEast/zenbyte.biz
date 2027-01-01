<script setup lang="ts">
import { useUI } from './interface'
import { sectionURL, type Article } from '../sections'
import Bookmark from './Bookmark.vue'
import { useLibrary, lastUpdate } from './library'
import StageMark from './StageMark.vue'

const ui = useUI()
defineProps<{ notes: Article[]; showStage?: boolean; showUpdates?: boolean }>()
const { progress } = useLibrary()
</script>

<template>
  <ul class="entries">
    <li v-for="note in notes" :key="note.url" class="entry">
      <div class="entrybody">
        <div class="meta">
          <a :href="sectionURL(note.section)">{{ ui.sections[note.section] }}</a>
          <i></i>
          <time v-if="showUpdates && lastUpdate(note) !== note.date" :datetime="lastUpdate(note)">{{ ui.updated }} {{ lastUpdate(note).replaceAll('-', '.') }}</time>
          <time v-else :datetime="note.date">{{ note.date.replaceAll('-', '.') }}</time>
          <StageMark v-if="showStage" :stage="note.stage" />
          <span v-if="progress[note.url]" class="readpct">{{ progress[note.url] >= 100 ? ui.read : progress[note.url] + '%' }}</span>
        </div>
        <a class="title" :href="note.url" :lang="note.lang">{{ note.title }}</a>
        <p :lang="note.lang">{{ note.description }}</p>
      </div>
      <Bookmark :note="note" />
    </li>
  </ul>
</template>
