<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { useData } from 'vitepress'
const { isDark, frontmatter } = useData()
const Giscus = defineAsyncComponent(() => import('@giscus/vue'))
</script>

<template>
  <ClientOnly v-if="frontmatter.comment !== false">
    <Giscus repo="GeekEast/zenbyte.biz" repo-id="R_kgDOLn2hzA"
      category="General" category-id="DIC_kwDOLn2hzM4CeZkW" mapping="pathname"
      input-position="top" reactions-enabled="1" loading="lazy"
      lang="zh-CN" :theme="isDark ? 'transparent_dark' : 'light'" />
  </ClientOnly>
</template>
