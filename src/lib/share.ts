import { compressToEncodedURIComponent as pack, decompressFromEncodedURIComponent as unpack } from 'lz-string'
import type { DiaryStatus, DocKind, Lang, Level } from './db'

/**
 * Serverless sharing over WhatsApp. Content travels inside the link's #fragment,
 * which browsers never send to the web server (GitHub Pages only serves the app).
 */
export interface PlanPacket {
  v: 1; school: string; teacher: string; token: string; topicId: number
  cls: string; subject: string; lang: Lang; chapter: string; title: string; date: string; principal: string
  docs: { kind: DocKind; level?: Level; content: string }[]
}
export interface ReportPacket {
  v: 1; token: string; topicId: number; teacher: string; date: string; status: Exclude<DiaryStatus, 'planned'>
  taught: string; classwork: string; homework: string; remarks: string; at: string
}

export const appBase = () => `${location.origin}${location.pathname}`
export const encodePacket = (p: PlanPacket | ReportPacket) => pack(JSON.stringify(p))
export function decodePacket<T extends PlanPacket | ReportPacket>(s: string): T | null {
  try { const o = JSON.parse(unpack(s) ?? ''); return o && o.v === 1 ? (o as T) : null } catch { return null }
}
export const planLink = (p: PlanPacket, base = appBase()) => `${base}#/t/${encodePacket(p)}`
export const reportLink = (r: ReportPacket, base = appBase()) => `${base}#/report/${encodePacket(r)}`

/** Pakistani numbers: 0300-1234567 / +92 300 1234567 -> 923001234567 */
export function normalizeWhatsapp(input: string): string {
  let d = input.replace(/\D/g, '')
  if (d.startsWith('00')) d = d.slice(2)
  if (d.startsWith('0')) d = '92' + d.slice(1)
  if (d.length === 10 && d.startsWith('3')) d = '92' + d
  return d
}
export const isValidWhatsapp = (n: string) => /^\d{11,15}$/.test(normalizeWhatsapp(n))
export const waLink = (number: string, text: string) => `https://wa.me/${normalizeWhatsapp(number)}?text=${encodeURIComponent(text)}`
export const newToken = () => Array.from(crypto.getRandomValues(new Uint8Array(6)), (b) => b.toString(16).padStart(2, '0')).join('')
