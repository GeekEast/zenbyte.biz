<script setup lang="ts">
import { useUI } from './interface'
import { Leaf, Sprout, Trees } from '@lucide/vue'
import type { Stage } from '../sections'

const ui = useUI()
defineProps<{ stage: Stage }>()
const marks = { seed: Sprout, growing: Leaf, evergreen: Trees }
</script>

<template>
  <span class="stage inline" :title="ui.stages[stage].description">
    <component :is="marks[stage]" />{{ ui.stages[stage].title }}
  </span>
</template>
