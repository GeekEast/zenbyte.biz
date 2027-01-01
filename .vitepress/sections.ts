export const sections = {
  notes: '技术笔记',
  mantra: '日常念诵',
  events: '活动见闻',
  badminton: '羽毛球',
  life: '生活随记',
  bugs: '问题记录',
} as const
export type Section = keyof typeof sections
export const sectionIds = Object.keys(sections) as Section[]

export const topics = {
  thoughts: '思考',
  engineering: '工程',
  experiments: '实验',
  practice: '修行',
  sports: '运动',
  journal: '见闻',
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

export const sectionTopic: Record<Section, Topic> = {
  notes: 'engineering', bugs: 'engineering', mantra: 'practice',
  badminton: 'sports', life: 'journal', events: 'journal',
}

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
  return (a.order ?? Infinity) - (b.order ?? Infinity) || a.url.localeCompare(b.url)
}

export const sectionURL = (key: Section) => '/docs/' + key + '/'
export const filterURL = (key: 'tag' | 'topic' | 'stage', value: string) =>
  '/docs/?' + key + '=' + encodeURIComponent(value)
