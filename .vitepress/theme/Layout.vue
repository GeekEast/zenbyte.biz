<script setup lang="ts">
import { provideInterface } from './interface'
import { useData } from 'vitepress'
import { computed, onMounted, watchPostEffect } from 'vue'
import SiteHeader from './SiteHeader.vue'
import Home from './Home.vue'
import Catalog from './Catalog.vue'
import Reader from './Reader.vue'
import { byURL, provideLibrary } from './library'
import { ArrowUp, Moon, Sun } from '@lucide/vue'

provideLibrary()
const { ui, switchLanguage } = provideInterface()
const { page, frontmatter, isDark, title } = useData()
const mode = computed(() => frontmatter.value.layout)
const current = computed(() => byURL.get('/' + page.value.relativePath.replace(/\.md$/, '')))

onMounted(() => {
  watchPostEffect(() => {
    document.documentElement.lang = current.value?.lang || ui.value.lang
    const labels = ui.value
    const section = frontmatter.value.section as keyof typeof labels.sections
    const heading = page.value.isNotFound ? labels.missing
      : mode.value === 'home' ? labels.name
      : mode.value === 'archive' ? labels.sections[section] || labels.allNotes
      : mode.value === 'saved' ? labels.saved
      : mode.value === 'about' ? labels.aboutTitle : ''
    document.title = heading ? heading + ' | ZenByte' : title.value
  })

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
  <div class="garden" :lang="ui.lang" id="top">
    <a class="skip" href="#main">{{ ui.skip }}</a>
    <SiteHeader @switch-language="switchLanguage" />
    <main id="main" :key="page.relativePath" tabindex="-1">
      <div v-if="page.isNotFound" class="outer archive">
        <div class="listhead"><h1>{{ ui.missing }}</h1></div>
        <a class="inkbutton" href="/docs/">{{ ui.browseAll }}</a>
      </div>
      <Home v-else-if="mode === 'home'" />
      <Catalog v-else-if="mode === 'archive' || mode === 'saved'"
        :section="frontmatter.section" :saved-only="mode === 'saved'" />
      <Reader v-else-if="current" :note="current" />
      <div v-else class="outer archive">
        <div class="listhead"><h1>{{ mode === 'about' ? ui.aboutTitle : page.title }}</h1></div>
        <Content class="vp-doc prose about" :lang="frontmatter.lang || 'zh-CN'" />
      </div>
    </main>
    <footer class="outer end">
      <a class="brand" href="/">ZenByte</a>
      <span>© 2024–{{ new Date().getFullYear() }}</span>
      <a href="https://github.com/GeekEast">GitHub</a>
      <a href="https://www.linkedin.com/in/geekeast/">LinkedIn</a>
      <button class="inline" @click="isDark = !isDark">
        <Sun v-if="isDark" /><Moon v-else />{{ isDark ? ui.light : ui.dark }}
      </button>
      <a href="#top" class="iconbtn" :aria-label="ui.top"><ArrowUp /></a>
    </footer>
  </div>
</template>
