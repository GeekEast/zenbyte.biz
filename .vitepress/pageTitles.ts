import type { Section } from './sections'

// The static page title and the interactive interface share the same labels.
export const defaultTitles = {
  name: 'Inner Space',
  allNotes: 'All notes',
  saved: 'Saved',
  aboutTitle: 'About ZenByte',
  sections: { mantra: 'Daily recitations', projects: 'Projects', tao: 'Taoist studies' } satisfies Record<Section, string>,
}

export function pageHeading(labels: typeof defaultTitles, layout?: string, section?: Section) {
  switch (layout) {
    case 'home': return labels.name
    case 'archive': return section ? labels.sections[section] : labels.allNotes
    case 'saved': return labels.saved
    case 'about': return labels.aboutTitle
  }
}
