/** Spaced-repetition revision timetable (30 / 15 / 7 days) with mock-test days. Pure function, easy to test. */
export interface PlanDay { date: string; learn: string[]; revise: string[]; mock: boolean }

const addDays = (iso: string, n: number) => new Date(new Date(iso + 'T00:00:00Z').getTime() + n * 86400000).toISOString().slice(0, 10)

export function schoolDays(start: string, count: number): string[] {
  const out: string[] = []; let d = start
  while (out.length < count) { if (new Date(d + 'T00:00:00Z').getUTCDay() !== 0) out.push(d); d = addDays(d, 1) }
  return out
}

export function revisionPlan(topics: string[], length: 30 | 15 | 7, start: string): PlanDay[] {
  const days = schoolDays(start, length)
  const mockIdx = new Set(length === 30 ? [6, 13, 20, 27, 28, 29] : length === 15 ? [6, 13, 14] : [5, 6])
  const study = days.map((_, i) => i).filter((i) => !mockIdx.has(i))
  const plan: PlanDay[] = days.map((date, i) => ({ date, learn: [], revise: [], mock: mockIdx.has(i) }))
  const firstPass = study.slice(0, Math.max(1, Math.ceil(study.length * 0.6)))
  topics.forEach((t, k) => {
    const slot = firstPass[Math.floor((k * firstPass.length) / topics.length)]
    plan[slot].learn.push(t)
    for (const gap of [1, 3, 7, 14]) { // spaced repetition: revisit after 1, 3, 7, 14 study days
      const pos = study.indexOf(slot) + gap
      if (pos < study.length) plan[study[pos]].revise.push(t)
    }
  })
  return plan
}
