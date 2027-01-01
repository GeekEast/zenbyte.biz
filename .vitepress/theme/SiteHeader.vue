<script setup lang="ts">
import { ref, watch } from 'vue'
import { useData } from 'vitepress'
import { VPNavBarSearch } from 'vitepress/theme-without-fonts'
import { Menu, X } from '@lucide/vue'
import { onClickOutside, onKeyStroke } from '@vueuse/core'

const { page, frontmatter } = useData()
const menu = ref(false)
const header = ref<HTMLElement>()
const button = ref<HTMLButtonElement>()
const navigation = [
  ['首页', '/', 'home'], ['全部笔记', '/docs/', 'archive'],
  ['我的收藏', '/saved', 'saved'], ['关于', '/about', 'about'],
]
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
    <a class="brand" href="/" aria-label="ZenByte 首页" @click="menu = false">
      <svg width="39" height="39" viewBox="0 0 50 50" fill="currentColor" aria-hidden="true">
        <path d="M42 14C32 2 9 8 8 25c-1 15 16 22 29 13 9-6 7-20-4-26 15 5 17 23 4 32C19 55-2 38 4 18 10-1 36-1 42 14Zm2 5C34-3 6 5 4 26 2 2 37-6 44 19ZM12 37c7 5 18 6 25-2-4 7-17 11-25 2Z"/>
        <circle cx="30" cy="22" r="5.5" fill="#b73824"/>
      </svg>
      <span>ZenByte</span>
    </a>
    <nav id="main-nav" aria-label="主导航" :class="{ open: menu }">
      <a v-for="[label, url, mode] in navigation" :key="url" :href="url"
        :aria-current="frontmatter.layout === mode ? 'page' : undefined" @click="menu = false">{{ label }}</a>
    </nav>
    <VPNavBarSearch @click="menu = false" />
    <button ref="button" class="iconbtn menu" :aria-expanded="menu" aria-controls="main-nav"
      :aria-label="menu ? '关闭导航' : '打开导航'" @click="menu = !menu">
      <X v-if="menu" /><Menu v-else />
    </button>
  </header>
</template>
