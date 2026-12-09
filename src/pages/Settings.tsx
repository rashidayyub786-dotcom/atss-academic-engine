import { useEffect, useRef, useState } from 'react'
import { exportBackup, getSetting, importBackup, setSetting } from '../lib/db'
import { DEFAULT_MODEL } from '../lib/claude'
import { Button, Card, Field, Input } from '../components/ui'

export default function Settings() {
  const [apiKey, setApiKey] = useState('')
  const [model, setModel] = useState(DEFAULT_MODEL)
  const [msg, setMsg] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => { getSetting('apiKey').then(setApiKey); getSetting('model', DEFAULT_MODEL).then(setModel) }, [])

  const download = async () => {
    const data = await exportBackup()
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a'); a.href = url; a.download = `atss-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click()
    URL.revokeObjectURL(url); setMsg('Backup downloaded. Keep it safe (USB or Google Drive).')
  }
  const restore = async (file: File) => {
    if (!confirm('Restoring replaces all topics, plans and diary on this computer with the backup. Continue?')) return
    try { await importBackup(JSON.parse(await file.text())); setMsg('Backup restored.') } catch (e) { setMsg((e as Error).message) }
  }

  return (
    <>
      <Card title="Claude AI connection">
        <p className="text-sm text-gray-600 mb-3"><b>Optional.</b> Without a key the app uses the free method: it gives you a prompt to paste into your normal Claude chat (claude.ai) and you paste the answer back. With a key, generation is automatic but paid per use. To use a key, paste your Anthropic API key (from console.anthropic.com). It is saved only on this computer and is never included in backups.</p>
        <Field label="Claude API key"><Input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-ant-..." autoComplete="off" /></Field>
        <Field label="Claude model"><Input value={model} onChange={(e) => setModel(e.target.value)} /></Field>
        <Button onClick={async () => { await setSetting('apiKey', apiKey.trim()); await setSetting('model', model.trim() || DEFAULT_MODEL); setMsg('AI settings saved.') }}>Save AI settings</Button>
      </Card>
      <Card title="Backup and restore">
        <p className="text-sm text-gray-600 mb-3">Everything is stored in this browser. Download a backup regularly, and use it to move your work to another computer.</p>
        <div className="flex gap-2 flex-wrap">
          <Button onClick={download}>Download backup</Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>Restore from backup</Button>
          <input ref={fileRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && restore(e.target.files[0])} />
        </div>
      </Card>
      {msg && <p role="status" className="text-sm text-green-800">{msg}</p>}
    </>
  )
}
