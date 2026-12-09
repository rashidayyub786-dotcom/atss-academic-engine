import { useEffect, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'
import { CLAUDE_CHAT_URL } from '../lib/manual'
import { Button, Card, TextArea } from './ui'

/** Copy prompt -> Claude chat -> paste answer back. */
export default function ChatBridge({ title, makePrompt, onSave, onClose }: {
  title: string; makePrompt: () => Promise<string>; onSave: (answer: string) => Promise<string>; onClose: () => void
}) {
  const [prompt, setPrompt] = useState(''); const [answer, setAnswer] = useState('')
  const [copied, setCopied] = useState(false); const [msg, setMsg] = useState(''); const [err, setErr] = useState('')
  useEffect(() => { makePrompt().then(setPrompt) }, [makePrompt])
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt) } catch { const t = document.getElementById('chat-prompt') as HTMLTextAreaElement | null; t?.select(); document.execCommand('copy') }
    setCopied(true)
  }
  const save = async () => { setErr(''); try { setMsg(await onSave(answer)); setAnswer('') } catch (e) { setErr((e as Error).message) } }
  return (
    <Card title={title} actions={<Button variant="ghost" onClick={onClose}>Close</Button>}>
      <ol className="text-sm space-y-3">
        <li><b>1.</b> Copy the prompt. <Button className="ms-2" onClick={copy} disabled={!prompt}><span className="flex items-center gap-1">{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copied' : 'Copy prompt'}</span></Button>
          <details className="mt-1"><summary className="text-xs text-gray-500 cursor-pointer">Show prompt</summary><TextArea id="chat-prompt" readOnly rows={6} value={prompt} className="text-xs font-mono mt-1" /></details></li>
        <li><b>2.</b> Open Claude, paste (Ctrl+V or long-press → Paste) and send. If Claude stops early, type <i>continue</i>.
          <a href={CLAUDE_CHAT_URL} target="_blank" rel="noreferrer" className="ms-2 inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-gray-300 text-sm"><ExternalLink size={16} /> Open Claude</a></li>
        <li><b>3.</b> Copy Claude's whole answer (the copy icon under the reply) and paste it here:
          <TextArea dir="auto" rows={8} value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="Paste Claude's answer here" className="mt-1" /></li>
      </ol>
      <Button className="mt-3" disabled={!answer.trim()} onClick={save}>Save as drafts</Button>
      {msg && <p role="status" className="text-sm text-green-800 mt-2">{msg}</p>}
      {err && <p role="alert" className="text-sm text-red-700 mt-2">{err}</p>}
      <p className="text-xs text-gray-500 mt-3">Uses your normal Claude account (free or Pro). No API key and no extra cost. Free accounts have a daily message limit.</p>
    </Card>
  )
}
