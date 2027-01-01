import { computed, provide } from 'vue'
import { useStorage } from '@vueuse/core'
import { dataSymbol, useData, type DefaultTheme } from 'vitepress'
import { sections, topics, stages } from '../sections'

const zh = {
  lang: 'zh-CN', sections, topics, stages,
  home: '首页', allNotes: '全部笔记', saved: '我的收藏', about: '关于', aboutTitle: '关于 ZenByte',
  mainNav: '主导航', openMenu: '打开导航', closeMenu: '关闭导航', skip: '跳到正文', top: '回到顶部',
  switchLanguage: 'Switch to English', otherLanguage: 'English',
  light: '浅色', dark: '深色', missing: '找不到这篇笔记', browseAll: '翻阅全部笔记',
  name: '内在空间', tagline: '记下所学与亲身体会。', browse: '翻阅笔记', featured: '精选笔记',
  viewAll: '查看全部', latest: '最近更新', topic: '笔记主题', counter: '功课计数', resume: '继续阅读',
  search: '搜索笔记', introduction: '栏目介绍', bySection: '按栏目浏览', sequence: '功课次第',
  savedHelp: '收藏和阅读进度保存在当前浏览器中。打开未读完的笔记，选择「继续阅读」即可回到上次的位置。',
  count: (n: number) => n + ' 篇笔记', clear: '清除筛选', tags: '标签', allTags: '全部标签',
  sort: '排序', practiceOrder: '功课顺序', recentlySaved: '最近收藏', newest: '日期从新到旧',
  oldest: '日期从旧到新', byTitle: '按标题排序', allTopics: '全部主题', stage: '成长阶段',
  allStages: '全部阶段', section: '栏目', allSections: '全部栏目', byTag: '按标签浏览',
  noSaved: '还没有收藏。点击笔记旁的书签，就能把它留在这里。',
  noEvergreen: '这里暂时没有标为「成熟」的笔记。', noMatches: '没有符合这些条件的笔记。',
  save: '收藏', remove: '取消收藏', updated: '更新于', read: '已读',
  breadcrumbs: '当前位置', directory: '栏目目录', share: '分享文章', closeShare: '关闭分享',
  link: '文章链接', copyLink: '复制链接', copyMarkdown: '复制 Markdown',
  copied: '已复制', manualCopy: '请选中上方链接，手动复制。',
  fontSize: '调整字号', sizes: ['标准字号', '大号字', '特大号字'], lightMode: '浅色阅读', darkMode: '深色阅读',
  date: (iso: string) => iso.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1 年 $2 月 $3 日'),
  contents: '本篇目录', previous: '上一篇', next: '下一篇', back: '返回', closeDirectory: '关闭目录',
  sectionNotes: '栏目内的笔记', preview: '图片预览', closeImage: '关闭大图',
  linked: '本文关联', backlinks: '链接到这里', further: '延伸阅读', related: '同标签笔记', history: '成长记录',
  currentCount: '当前次数', less: '减一', more: '加一', reset: '清零', confirmReset: '确认清零', cancel: '取消',
  counterHelp: '按 ← 或 [ 减一，按 → 或 ] 加一。计数保存在当前浏览器中。',
}

const en = {
  lang: 'en',
  sections: { mantra: 'Daily recitations', projects: 'Projects', tao: 'Taoist studies' },
  topics: {
    daily: 'Daily practice', recitation: 'Sutras and mantras', special: 'Focused practice',
    engineering: 'Project reviews', tao: 'Taoist studies',
  },
  stages: {
    seed: { title: 'Seed', description: 'An idea or an open question' },
    growing: { title: 'Growing', description: 'A note in progress' },
    evergreen: { title: 'Evergreen', description: 'Reviewed by the author' },
  },
  home: 'Home', allNotes: 'All notes', saved: 'Saved', about: 'About', aboutTitle: 'About ZenByte',
  mainNav: 'Main navigation', openMenu: 'Open menu', closeMenu: 'Close menu', skip: 'Skip to content', top: 'Back to top',
  switchLanguage: '切换到中文', otherLanguage: '中文',
  light: 'Light', dark: 'Dark', missing: 'Note not found', browseAll: 'Browse all notes',
  name: 'Inner Space', tagline: 'Notes from study and practice.', browse: 'Browse notes', featured: 'Featured notes',
  viewAll: 'View all', latest: 'Recently updated', topic: 'Topics', counter: 'Practice counter', resume: 'Continue reading',
  search: 'Search notes', introduction: 'About this section', bySection: 'Browse by section', sequence: 'Practice order',
  savedHelp: 'Saved notes and reading progress stay in this browser. Open a note and choose “Continue reading” to pick up where you left off.',
  count: (n: number) => n + (n === 1 ? ' note' : ' notes'), clear: 'Clear filters', tags: 'Tags', allTags: 'All tags',
  sort: 'Sort by', practiceOrder: 'Practice order', recentlySaved: 'Recently saved', newest: 'Newest first',
  oldest: 'Oldest first', byTitle: 'Title', allTopics: 'All topics', stage: 'Growth stage',
  allStages: 'All stages', section: 'Section', allSections: 'All sections', byTag: 'Browse by tag',
  noSaved: 'No saved notes yet. Select the bookmark beside a note to save it here.',
  noEvergreen: 'No notes here are marked as evergreen yet.', noMatches: 'No notes match these filters.',
  save: 'Save', remove: 'Remove from saved', updated: 'Updated', read: 'Read',
  breadcrumbs: 'Breadcrumbs', directory: 'Section contents', share: 'Share note', closeShare: 'Close sharing options',
  link: 'Note link', copyLink: 'Copy link', copyMarkdown: 'Copy Markdown',
  copied: 'Copied', manualCopy: 'Select the link above and copy it manually.',
  fontSize: 'Change text size', sizes: ['Standard', 'Large', 'Extra large'], lightMode: 'Light mode', darkMode: 'Dark mode',
  date: (iso: string) => new Date(iso).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' }),
  contents: 'On this page', previous: 'Previous', next: 'Next', back: 'Back to ', closeDirectory: 'Close contents',
  sectionNotes: 'Notes in this section', preview: 'Image preview', closeImage: 'Close image',
  linked: 'Linked notes', backlinks: 'Links to this note', further: 'Further reading', related: 'Shared tags', history: 'Updates',
  currentCount: 'Current count', less: 'Subtract one', more: 'Add one', reset: 'Reset', confirmReset: 'Confirm reset', cancel: 'Cancel',
  counterHelp: 'Press ← or [ to subtract one, → or ] to add one. Your count stays in this browser.',
}

function labels(lang: string) {
  return lang === 'en' ? en : zh
}

export function provideInterface() {
  const data = useData<DefaultTheme.Config>()
  const preference = useStorage('zenbyte:language', 'zh-CN', undefined, { initOnMounted: true, writeDefaults: false })
  const lang = computed(() => preference.value === 'en' ? 'en' : 'zh-CN')
  const ui = computed(() => labels(lang.value))

  // Localize the search controls while keeping one index for the original notes.
  const theme = computed<DefaultTheme.Config>(() => {
    const config = data.theme.value
    const search = config.search
    if (lang.value !== 'en' || search?.provider !== 'local') return config
    const translations = { button: { buttonText: en.search, buttonAriaLabel: en.search } }
    return { ...config, search: { ...search, options: { ...search.options, translations } } }
  })
  provide(dataSymbol, { ...data, lang, theme })

  function switchLanguage() {
    preference.value = lang.value === 'en' ? 'zh-CN' : 'en'
  }
  return { ui, switchLanguage }
}

export function useUI() {
  const { lang } = useData()
  return computed(() => labels(lang.value))
}
