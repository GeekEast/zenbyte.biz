<script setup lang="ts">
import { useUI } from './interface'
import { ref, watch } from 'vue'
import { useData } from 'vitepress'
import { VPNavBarSearch } from 'vitepress/theme-without-fonts'
import { Globe, Menu, X } from '@lucide/vue'
import { onClickOutside, onKeyStroke, useMounted } from '@vueuse/core'

defineEmits<{ switchLanguage: [] }>()
const ui = useUI()
const ready = useMounted()
const { page, frontmatter } = useData()
const menu = ref(false)
const header = ref<HTMLElement>()
const button = ref<HTMLButtonElement>()
watch(page, () => { menu.value = false })
onClickOutside(header, () => { menu.value = false })
onKeyStroke('Escape', () => {
  if (menu.value) {
    menu.value = false
    button.value?.focus()
  }
})
</script>

<template>
  <header ref="header" class="masthead outer" :class="{ ruled: frontmatter.layout !== 'home' }">
    <a class="brand" href="/" :aria-label="'ZenByte ' + ui.home" @click="menu = false">
      <img src="/img/zenbyte.svg" alt="" width="39" height="39" />
      <span>ZenByte</span>
    </a>
    <nav id="main-nav" :aria-label="ui.mainNav" :class="{ open: menu }">
      <a href="/docs/" :aria-current="frontmatter.layout === 'archive' ? 'page' : undefined" @click="menu = false">{{ ui.allNotes }}</a>
      <a href="/about" :aria-current="frontmatter.layout === 'about' ? 'page' : undefined" @click="menu = false">{{ ui.about }}</a>
    </nav>
    <div class="header-actions">
      <VPNavBarSearch @click="menu = false" />
      <button class="language inline" type="button" :disabled="!ready" :lang="ui.lang === 'en' ? 'zh-CN' : 'en'"
        :aria-label="ui.switchLanguage" :title="ui.switchLanguage" @click="$emit('switchLanguage')">
        <Globe aria-hidden="true" />{{ ui.otherLanguage }}
      </button>
    </div>
    <button ref="button" class="iconbtn menu" :aria-expanded="menu" aria-controls="main-nav"
      :aria-label="menu ? ui.closeMenu : ui.openMenu" @click="menu = !menu">
      <X v-if="menu" /><Menu v-else />
    </button>
  </header>
</template>
