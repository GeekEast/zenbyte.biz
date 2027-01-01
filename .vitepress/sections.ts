export const sections = {
  mantra: '日常念诵',
  projects: '项目实践',
  tao: '道家知识',
} as const
export type Section = keyof typeof sections
export const sectionIds = Object.keys(sections) as Section[]

export const topics = {
  daily: '日常功课',
  recitation: '经咒诵读',
  special: '专修',
  engineering: '技术复盘',
  tao: '道家知识',
} as const
export type Topic = keyof typeof topics
export const topicIds = Object.keys(topics) as Topic[]

export const stages = {
  seed: { title: '萌芽', description: '刚记下的问题或片段' },
  growing: { title: '生长', description: '还在补充的笔记' },
  evergreen: { title: '成熟', description: '经过作者复核的整理' },
} as const
export type Stage = keyof typeof stages
export const stageIds = Object.keys(stages) as Stage[]

export interface Article {
  title: string
  url: string
  section: Section
  date: string
  description: string
  tags: string[]
  lang: string
  order?: number
  topic: Topic
  stage: Stage
  links: string[]
  updates: { date: string; note: string }[]
}

export function sectionOrder(a: Article, b: Article) {
  if (a.section !== 'mantra') return b.date.localeCompare(a.date) || a.url.localeCompare(b.url)
  return (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url)
}

export const sectionURL = (key: Section) => '/docs/' + key + '/'
export const filterURL = (key: 'tag' | 'topic' | 'stage', value: string) =>
  '/docs/?' + key + '=' + encodeURIComponent(value)
