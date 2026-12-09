import early from '../data/topics-early.txt?raw'
import g13 from '../data/topics-g1-3.txt?raw'
import g45 from '../data/topics-g4-5.txt?raw'
import g68 from '../data/topics-g6-8.txt?raw'
import g910 from '../data/topics-g9-10.txt?raw'

/** ATSS starter topic library (written by Claude, SNC/KP-aligned in spirit, NOT an official syllabus). */
export interface LibraryTopic { chapter: string; title: string; example: string }

export function parseLibrary(text: string): Map<string, LibraryTopic[]> {
  const map = new Map<string, LibraryTopic[]>(); let key = ''
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line || line.startsWith('#') && !line.startsWith('## ')) continue
    if (line.startsWith('## ')) { key = line.slice(3).trim(); if (!map.has(key)) map.set(key, []); continue }
    const m = line.match(/^(.+?)\s>\s(.+?)(?:\s::\s(.*))?$/)
    if (m && key) map.get(key)!.push({ chapter: m[1].trim(), title: m[2].trim(), example: (m[3] ?? '').trim() })
  }
  return map
}

let cache: Map<string, LibraryTopic[]> | undefined
export function libraryFor(grade: string, subject: string): LibraryTopic[] {
  cache ??= parseLibrary([early, g13, g45, g68, g910].join('\n'))
  return cache.get(`${grade} | ${subject}`) ?? []
}
export const allLibraryKeys = () => { libraryFor('', ''); return [...cache!.keys()] }
