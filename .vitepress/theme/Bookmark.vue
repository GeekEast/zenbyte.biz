<script setup lang="ts">
import { Bookmark } from '@lucide/vue'
import { computed } from 'vue'
import type { Article } from '../sections'
import { useLibrary } from './library'
const props = defineProps<{ note: Article }>()
const { saved, toggle } = useLibrary()
const kept = computed(() => saved.value.includes(props.note.url))
const label = computed(() => kept.value ? '取消收藏' : '收藏')
</script>

<template>
  <button class="iconbtn save" :title="label" :aria-label="label + ' ' + note.title"
    :aria-pressed="kept" @click="toggle(note.url)">
    <Bookmark :fill="kept ? 'currentColor' : 'none'" />
  </button>
</template>
