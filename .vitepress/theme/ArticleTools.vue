<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronRight, Copy, Link2, List, Moon, Share2, Sun, Type, X } from '@lucide/vue'
import { useData } from 'vitepress'
import { sections, sectionURL, type Article } from '../sections'
import { useLibrary } from './library'
import Bookmark from './Bookmark.vue'

const props = defineProps<{ note: Article }>()
defineEmits<{ directory: [] }>()
const { size } = useLibrary()
const { isDark } = useData()
const share = ref<HTMLDialogElement>()
const message = ref('')
const url = computed(() => 'https://zenbyte.biz' + props.note.url)
const fonts = ['标准字号', '大号字', '特大号字']

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    message.value = '已复制'
  } catch {
    message.value = '请选中上方链接，手动复制。'
  }
}
</script>

<template>
  <div class="readbar article-tools">
    <nav class="breadcrumbs inline" aria-label="当前位置">
      <a href="/docs/">全部笔记</a><ChevronRight />
      <a :href="sectionURL(note.section)">{{ sections[note.section] }}</a>
    </nav>
    <div class="readtools inline">
      <button class="iconbtn directory" title="栏目目录" aria-label="栏目目录" @click="$emit('directory')"><List /></button>
      <Bookmark :note="note" />
      <button class="iconbtn" title="分享文章" aria-label="分享文章" @click="message = ''; share?.showModal()"><Share2 /></button>
      <button class="iconbtn" :title="'调整字号 · ' + fonts[size]" :aria-label="'调整字号，当前为' + fonts[size]" @click="size = (size + 1) % 3"><Type /></button>
      <button class="iconbtn mode" :title="isDark ? '浅色阅读' : '深色阅读'" :aria-label="isDark ? '浅色阅读' : '深色阅读'"
        @click="isDark = !isDark"><Sun v-if="isDark" /><Moon v-else /></button>
    </div>
    <dialog ref="share" class="garden-dialog" aria-label="分享文章" @click.self="share?.close()">
      <div class="dialog-head">
        <h2>分享文章</h2>
        <button class="iconbtn" aria-label="关闭分享" @click="share?.close()"><X /></button>
      </div>
      <div class="share-body">
        <p>{{ note.title }}</p>
        <input readonly aria-label="文章链接" :value="url" @focus="($event.target as HTMLInputElement).select()">
        <button class="inline" @click="copy(url)"><Link2 />复制链接</button>
        <button class="inline" @click="copy('[' + note.title + '](' + url + ')')"><Copy />复制 Markdown</button>
        <div role="status">{{ message }}</div>
      </div>
    </dialog>
  </div>
</template>
