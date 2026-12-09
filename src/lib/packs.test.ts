import { parsePackFile } from './packs'

const packs = import.meta.glob('../data/packs/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const lib = Object.values(import.meta.glob('../data/topics-*.txt', { query: '?raw', import: 'default', eager: true }) as Record<string, string>).join('\n')

describe('ready-made packs', () => {
  for (const [f, text] of Object.entries(packs)) {
    it(`${f}: every topic is in the library and has a full set of documents`, () => {
      const { key, topics } = parsePackFile(text)
      expect(key).not.toBe('')
      const [grade, subject] = text.match(/^##\s*(.+?)\s*\|\s*(.+?)\s*$/m)!.slice(1)
      const section = lib.split(/^## /m).find((s) => s.startsWith(`${grade} | ${subject}`))!
      expect(section).toBeTruthy()
      for (const [title, docs] of topics) {
        expect(section.toLowerCase()).toContain(`> ${title} ::`)
        expect(docs.map((d) => d.kind + (d.level ?? ''))).toEqual(['lesson_plan', 'worksheetstandard', 'homework', 'test'])
        docs.forEach((d) => expect(d.content.length).toBeGreaterThan(300))
      }
    })
  }
})
