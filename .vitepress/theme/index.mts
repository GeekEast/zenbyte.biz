import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import Layout from './Layout.vue'
import '@fontsource-variable/manrope'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/noto-serif-sc'
import '@fontsource/ma-shan-zheng'
import './custom.css'
import './catalog.css'
import './reader.css'

export default { extends: DefaultTheme, Layout } satisfies Theme
