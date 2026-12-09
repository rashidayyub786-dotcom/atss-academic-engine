import { marked } from 'marked'
import type { Lang } from './db'

export const dirFor = (lang: Lang) => (lang === 'en' ? 'ltr' : 'rtl')

/** Render Markdown to HTML. Raw HTML in content is escaped for safety. */
export function renderMarkdown(md: string): string {
  const renderer = new marked.Renderer()
  renderer.html = ({ text }) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return marked.parse(md, { renderer, gfm: true, async: false }) as string
}

/** Split student part from teacher answer key (separated by a '---' line before "Answer Key"). */
export function splitAnswerKey(md: string): { student: string; key: string } {
  const lines = md.split('\n')
  for (let i = lines.length - 1; i >= 0; i--) {
    if (/^\s*-{3,}\s*$/.test(lines[i]) && /answer key|marking scheme|جوابات|کلید/i.test(lines.slice(i + 1, i + 6).join('\n')))
      return { student: lines.slice(0, i).join('\n').trim(), key: lines.slice(i + 1).join('\n').trim() }
  }
  return { student: md.trim(), key: '' }
}
