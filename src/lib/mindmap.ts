/**
 * Turns a ```mindmap block into an SVG picture.
 * Format: first line = centre idea; "- Branch" lines = branches (max 6); "  - point" lines = points under the branch above.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const COLORS = ['#c8102e', '#1f6feb', '#2e7d32', '#e67e00', '#6a1b9a', '#00838f']

function wrap(text: string, max: number): string[] {
  const out: string[] = []; let line = ''
  for (const w of text.split(/\s+/)) {
    if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w } else line = (line + ' ' + w).trim()
  }
  if (line) out.push(line)
  return out
}

export function parseMindmap(src: string): { centre: string; branches: { title: string; points: string[] }[] } {
  const lines = src.split('\n').filter((l) => l.trim())
  const centre = (lines.shift() ?? '').trim()
  const branches: { title: string; points: string[] }[] = []
  for (const l of lines) {
    const m = l.match(/^(\s*)[-*]\s+(.*)$/)
    if (!m) continue
    if (m[1].length === 0) branches.push({ title: m[2].trim(), points: [] })
    else branches[branches.length - 1]?.points.push(m[2].trim())
  }
  return { centre, branches: branches.slice(0, 6) }
}

export function mindmapSvg(src: string): string {
  const { centre, branches } = parseMindmap(src)
  const W = 760, H = 480, cx = W / 2, cy = H / 2
  const n = Math.max(branches.length, 1)
  const parts: string[] = []
  branches.forEach((b, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n
    const bx = cx + Math.cos(a) * 250, by = cy + Math.sin(a) * 165
    const col = COLORS[i % COLORS.length]
    parts.push(`<path d="M${cx},${cy} Q${(cx + bx) / 2},${cy} ${bx},${by}" stroke="${col}" stroke-width="4" fill="none" stroke-linecap="round"/>`)
    const title = wrap(b.title, 18)
    const pts = b.points.flatMap((p) => wrap('• ' + p, 22)).slice(0, 6)
    const bw = 200, bh = 28 + title.length * 20 + pts.length * 18
    const x = Math.min(Math.max(bx - bw / 2, 4), W - bw - 4), y = Math.min(Math.max(by - bh / 2, 4), H - bh - 4)
    parts.push(`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="#fff" stroke="${col}" stroke-width="2.5"/>`)
    title.forEach((t, k) => parts.push(`<text x="${x + bw / 2}" y="${y + 22 + k * 20}" text-anchor="middle" font-size="18" font-weight="700" fill="${col}">${esc(t)}</text>`))
    const rtl = /[\u0600-\u06FF]/.test(b.title + b.points.join(''))
    pts.forEach((t, k) => parts.push(`<text x="${rtl ? x + bw - 10 : x + 10}" direction="${rtl ? 'rtl' : 'ltr'}" y="${y + 24 + title.length * 20 + k * 18}" font-size="15" fill="#222">${esc(t)}</text>`))
  })
  const c = wrap(centre, 14)
  const ch = 30 + c.length * 20
  parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="95" ry="${ch / 2 + 6}" fill="#c8102e" stroke="#111" stroke-width="2"/>`)
  c.forEach((t, k) => parts.push(`<text x="${cx}" y="${cy - (c.length - 1) * 10 + k * 20 + 6}" text-anchor="middle" font-size="18" font-weight="800" fill="#fff">${esc(t)}</text>`))
  return `<figure class="mindmap"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mind map: ${esc(centre)}" font-family="inherit">${parts.join('')}</svg></figure>`
}
