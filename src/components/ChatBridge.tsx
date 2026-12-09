import { useEffect, useRef, useState } from 'react'
import { ClipboardPaste, ExternalLink } from 'lucide-react'
import { CLAUDE_CHAT_URL } from '../lib/manual'
import { Button, Card, TextArea } from './ui'

/** Two-step bridge: Open in Claude (prompt copied + prefilled) -> Paste & save. */
export default function ChatBridge({ title, makePrompt, onSave, onClose }: {
  title: string; makePrompt: () => Promise<string>; onSave: (answer: string) => Promise<string>; onClose: () => void
}) {
  const [prompt, setPrompt] = useState(''); const [answer, setAnswer] = useState('')
  const [opened, setOpened] = useState(false); const [manual, setManual] = useState(false)
  const [msg, setMsg] = useState(''); const [err, setErr] = useState('')
  useEffect(() => { makePrompt().then(setPrompt) }, [makePrompt])
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => { box.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }) }, [])

  const open = async () => {
    try { await navigator.clipboard.writeText(prompt) } catch { /* prefilled link still works */ }
    const q = encodeURIComponent(prompt)
    window.open(q.length < 14000 ? `${CLAUDE_CHAT_URL}?q=${q}` : CLAUDE_CHAT_URL, '_blank', 'noopener')
    setOpened(true)
  }
  const save = async (text: string) => {
    setErr(''); setMsg('')
    if (!text.trim()) { setErr('Nothing to save. Copy Claude\'s answer first.'); return }
    try { setMsg(await onSave(text)); setAnswer('') } catch (e) { setErr((e as Error).message) }
  }
  const pasteAndSave = async () => {
    try { await save(await navigator.clipboard.readText()) } catch { setManual(true); setErr('Your browser blocked auto-paste. Paste the answer in the box below.') }
  }

  return (
    <div ref={box} className="scroll-mt-20"><Card title={title} actions={<Button variant="ghost" onClick={onClose}>Close</Button>}>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-gray-200 p-3">
          <p className="text-sm font-semibold mb-2">Step 1</p>
          <Button className="w-full" onClick={open} disabled={!prompt}><span className="flex items-center justify-center gap-2"><ExternalLink size={18} /> Open in Claude</span></Button>
          <p className="text-xs text-gray-500 mt-2">Claude opens with the request ready. Press send. If the box is empty, paste (Ctrl+V / long-press) — it is already copied.</p>
        </div>
        <div className="rounded-xl border border-gray-200 p-3">
          <p className="text-sm font-semibold mb-2">Step 2</p>
          <Button className="w-full" onClick={pasteAndSave} disabled={!opened && !manual}><span className="flex items-center justify-center gap-2"><ClipboardPaste size={18} /> Paste & save</span></Button>
          <p className="text-xs text-gray-500 mt-2">When Claude finishes, press its Copy button under the answer, then press this.</p>
        </div>
      </div>
      {manual && <div className="mt-3">
        <TextArea dir="auto" rows={6} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Paste Claude's answer here" />
        <Button className="mt-2" onClick={() => save(answer)}>Save as drafts</Button>
      </div>}
      {msg && <p role="status" className="text-sm text-green-800 mt-2">{msg}</p>}
      {err && <p role="alert" className="text-sm text-red-700 mt-2">{err}</p>}
      {!manual && <button className="text-xs text-gray-500 underline mt-3" onClick={() => setManual(true)}>Paste by hand instead</button>}
    </Card></div>
  )
}
