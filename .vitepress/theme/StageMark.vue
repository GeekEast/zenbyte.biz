<script setup lang="ts">
import { Leaf, Sprout, Trees } from '@lucide/vue'
import { stages, type Stage } from '../sections'
defineProps<{ stage: Stage }>()
const marks = { seed: Sprout, growing: Leaf, evergreen: Trees }
</script>

<template>
  <span class="stage inline" :title="stages[stage].description">
    <component :is="marks[stage]" />{{ stages[stage].title }}
  </span>
</template>
