import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../lib/db'
import { FULL_PACK, ensureDiaryEntry } from '../lib/generate'
import { buildBatchPrompt, saveBatchAnswer } from '../lib/manual'
import ChatBridge from './ChatBridge'
import { Button, Card, Select } from './ui'

/** Prepare many topics of one class + subject per Claude chat. */
export default function BatchPrepare({ classId, subjectId, subject }: { classId: number; subjectId: number; subject: string }) {
  const [size, setSize] = useState(2); const [open, setOpen] = useState(false)
  const all = useLiveQuery(() => db.topics.where('classId').equals(classId).and((t) => t.subjectId === subjectId).sortBy('plannedDate'), [classId, subjectId], [])
  const withPlan = useLiveQuery(async () => new Set((await db.docs.filter((d) => d.kind === 'lesson_plan').toArray()).map((d) => d.topicId)), [], new Set<number>())
  const pending = all.filter((t) => !withPlan.has(t.id!))
  const batch = pending.slice(0, size)
  return (
    <Card title={`Prepare many topics at once (${subject})`}>
      {!pending.length ? <p className="text-sm text-gray-600">Every {subject} topic of this class already has a lesson plan. Add topics above to prepare more.</p> : <>
        <p className="text-sm">{pending.length} topic(s) still need lessons. Each round prepares the full pack (lesson plan, worksheets, homework, test, diary) for several topics in one Claude chat.</p>
        <div className="flex flex-wrap items-end gap-3 mt-2">
          <label className="text-sm">Topics per round <Select value={size} onChange={(e) => setSize(+e.target.value)} className="w-24">{[1, 2, 3, 4, 5].map((n) => <option key={n}>{n}</option>)}</Select></label>
          {!open && <Button onClick={() => setOpen(true)}>Start</Button>}
        </div>
        <p className="text-xs text-gray-500 mt-1">Next: {batch.map((t) => t.title).join(', ')}. Tip: 2 per round fits in one Claude reply. If Claude stops early, press Paste & save, then type "continue" in Claude and paste the next part too.</p>
        {open && <div className="mt-3"><ChatBridge title={`Round: ${batch.length} topic(s)`}
          makePrompt={() => buildBatchPrompt(batch, FULL_PACK)} onClose={() => setOpen(false)}
          onSave={(answer) => saveBatchAnswer(all, answer, FULL_PACK, ensureDiaryEntry)} /></div>}
      </>}
    </Card>
  )
}
