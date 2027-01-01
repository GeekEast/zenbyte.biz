<script setup lang="ts">
import { useData } from 'vitepress'
import { computed, onMounted, watchPostEffect } from 'vue'
import SiteHeader from './SiteHeader.vue'
import Home from './Home.vue'
import Catalog from './Catalog.vue'
import Reader from './Reader.vue'
import { byURL, provideLibrary } from './library'
import { ArrowUp, Moon, Sun } from '@lucide/vue'

provideLibrary()
const { page, frontmatter, isDark } = useData()
const mode = computed(() => frontmatter.value.layout)
const current = computed(() => byURL.get('/' + page.value.relativePath.replace(/\.md$/, '')))

onMounted(() => {
  watchPostEffect(() => { document.documentElement.lang = frontmatter.value.lang || 'zh-CN' })

  if (import.meta.env.PROD && location.hostname === 'zenbyte.biz') {
    const analytics = document.createElement('script')
    analytics.async = true
    analytics.src = 'https://www.googletagmanager.com/gtag/js?id=G-NGLYK3RRPY'
    const w = window as Window & { dataLayer?: IArguments[] }
    function track(..._args: unknown[]) { (w.dataLayer ??= []).push(arguments) }
    track('js', new Date())
    track('config', 'G-NGLYK3RRPY')
    document.head.append(analytics)
  }
})
</script>

<template>
  <div class="garden" lang="zh-CN" id="top">
    <a class="skip" href="#main">跳到正文</a>
    <SiteHeader />
    <main id="main" :key="page.relativePath" tabindex="-1">
      <div v-if="page.isNotFound" class="outer archive">
        <div class="listhead"><h1>找不到这篇笔记</h1></div>
        <a class="inkbutton" href="/docs/">翻阅全部笔记</a>
      </div>
      <Home v-else-if="mode === 'home'" />
      <Catalog v-else-if="mode === 'archive' || mode === 'saved'"
        :section="frontmatter.section" :saved-only="mode === 'saved'" />
      <Reader v-else-if="current" :note="current" />
      <div v-else class="outer archive">
        <div class="listhead"><h1>{{ page.title }}</h1></div>
        <Content class="vp-doc prose about" />
      </div>
    </main>
    <footer class="outer end">
      <a class="brand" href="/">ZenByte</a>
      <span>© 2024–{{ new Date().getFullYear() }}</span>
      <a href="https://github.com/GeekEast">GitHub</a>
      <a href="https://www.linkedin.com/in/geekeast/">LinkedIn</a>
      <button class="inline" @click="isDark = !isDark">
        <Sun v-if="isDark" /><Moon v-else />{{ isDark ? '浅色' : '深色' }}
      </button>
      <a href="#top" class="iconbtn" aria-label="回到顶部"><ArrowUp /></a>
    </footer>
  </div>
</template>
