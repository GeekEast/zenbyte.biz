<script setup lang="ts">
import { useUI } from './interface'
import { Bookmark } from '@lucide/vue'
import { computed } from 'vue'
import type { Article } from '../sections'
import { useLibrary } from './library'

const ui = useUI()
const props = defineProps<{ note: Article }>()
const { saved, toggle } = useLibrary()
const kept = computed(() => saved.value.includes(props.note.url))
const label = computed(() => kept.value ? ui.value.remove : ui.value.save)
</script>

<template>
  <button class="iconbtn save" :title="label" :aria-label="label + ' ' + note.title"
    :aria-pressed="kept" @click="toggle(note.url)">
    <Bookmark :fill="kept ? 'currentColor' : 'none'" />
  </button>
</template>
