import type { Section, Topic } from './sections'

const mantra = '/docs/mantra/'

export const featured = [
  mantra + '2.2-xin-jing-hui-zhe',
  mantra + '2.1-da-bei-zhou',
  mantra + '3-leng-yan-zhou',
  mantra + '4.4-zhi-hui-zhuan-xiu',
  mantra + '9-bu-que-yuan-man',
]

const defaults: Record<Section, Topic> = {
  mantra: 'daily',
  projects: 'engineering',
  tao: 'tao',
}

export function defaultTopic(section: Section, tags: string[]): Topic {
  if (section === 'mantra') {
    if (tags.includes('专修')) return 'special'
    if (tags.includes('诵读')) return 'recitation'
  }
  return defaults[section]
}

// Related readings are distinct from links in the original notes.
export const paths = [
  [mantra + '2.1-da-bei-zhou', mantra + '2.2-xin-jing-hui-zhe', mantra + '3-leng-yan-zhou'],
]
