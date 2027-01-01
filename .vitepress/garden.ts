import type { Section, Topic } from './sections'

const mantra = '/docs/mantra/'
const gathering = '/docs/events/guru-rinpoche-empowerment'

export const featured = [
  mantra + '2.2-xin-jing-hui-zhe',
  mantra + '2.1-da-bei-zhou',
  mantra + '3-leng-yan-zhou',
  mantra + '4.4-zhi-hui-zhuan-xiu',
  mantra + '9-bu-que-yuan-man',
  gathering,
]

export function practiceTopic(section: Section, tags: string[]): Topic {
  if (section === 'events') return 'gatherings'
  if (tags.includes('专修')) return 'special'
  if (tags.includes('诵读')) return 'recitation'
  return 'daily'
}

// Related readings are distinct from links in the original notes.
export const paths = [
  [gathering, mantra + '1.3-lian-shi-qi-ju'],
  [mantra + '2.1-da-bei-zhou', mantra + '2.2-xin-jing-hui-zhe', mantra + '3-leng-yan-zhou'],
]
