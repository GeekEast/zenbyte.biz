<script setup lang="ts">
import { useUI } from './interface'
import { computed, ref } from 'vue'
import { ChevronRight, Copy, Link2, List, Moon, Share2, Sun, Type, X } from '@lucide/vue'
import { useData } from 'vitepress'
import { sectionURL, type Article } from '../sections'
import { useLibrary } from './library'
import Bookmark from './Bookmark.vue'

const ui = useUI()
const props = defineProps<{ note: Article }>()
defineEmits<{ directory: [] }>()
const { size } = useLibrary()
const { isDark } = useData()
const share = ref<HTMLDialogElement>()
const message = ref<'' | 'copied' | 'manualCopy'>('')
const url = computed(() => 'https://zenbyte.biz' + props.note.url)
const fontLabel = computed(() => ui.value.fontSize + ' · ' + ui.value.sizes[size.value])

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    message.value = 'copied'
  } catch {
    message.value = 'manualCopy'
  }
}
</script>

<template>
  <div class="readbar article-tools">
    <nav class="breadcrumbs inline" :aria-label="ui.breadcrumbs">
      <a href="/docs/">{{ ui.allNotes }}</a><ChevronRight />
      <a :href="sectionURL(note.section)">{{ ui.sections[note.section] }}</a>
    </nav>
    <div class="readtools inline">
      <button class="iconbtn directory" :title="ui.directory" :aria-label="ui.directory" @click="$emit('directory')"><List /></button>
      <Bookmark :note="note" />
      <button class="iconbtn" :title="ui.share" :aria-label="ui.share" @click="message = ''; share?.showModal()"><Share2 /></button>
      <button class="iconbtn" :title="fontLabel" :aria-label="fontLabel" @click="size = (size + 1) % 3"><Type /></button>
      <button class="iconbtn mode" :title="isDark ? ui.lightMode : ui.darkMode" :aria-label="isDark ? ui.lightMode : ui.darkMode"
        @click="isDark = !isDark"><Sun v-if="isDark" /><Moon v-else /></button>
    </div>
    <dialog ref="share" class="garden-dialog" :aria-label="ui.share" @click.self="share?.close()">
      <div class="dialog-head">
        <h2>{{ ui.share }}</h2>
        <button class="iconbtn" :aria-label="ui.closeShare" @click="share?.close()"><X /></button>
      </div>
      <div class="share-body">
        <p :lang="note.lang">{{ note.title }}</p>
        <input readonly :aria-label="ui.link" :value="url" @focus="($event.target as HTMLInputElement).select()">
        <button class="inline" @click="copy(url)"><Link2 />{{ ui.copyLink }}</button>
        <button class="inline" @click="copy('[' + note.title + '](' + url + ')')"><Copy />{{ ui.copyMarkdown }}</button>
        <div role="status">{{ message && ui[message] }}</div>
      </div>
    </dialog>
  </div>
</template>
