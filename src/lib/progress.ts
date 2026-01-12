type ProgressStore = {
  quizResults: Record<string, {
    bestPercent: number
    attempts: number
    lastPercent: number
    lastTakenISO: string
    domainId?: string
    meta?: any
  }>
}

const KEY = 'skillsprint_progress_v1'
const empty: ProgressStore = { quizResults: {} }

export function loadProgress(): ProgressStore {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw)
    return { ...empty, ...parsed }
  } catch {
    return empty
  }
}

export function saveQuizResult(quizId: string, percent: number, meta?: any) {
  const store = loadProgress()
  const existing = store.quizResults[quizId]
  const nowISO = new Date().toISOString()
  store.quizResults[quizId] = {
    bestPercent: Math.max(existing?.bestPercent ?? 0, percent),
    attempts: (existing?.attempts ?? 0) + 1,
    lastPercent: percent,
    lastTakenISO: nowISO,
    domainId: meta?.domainId,
    meta
  }
  localStorage.setItem(KEY, JSON.stringify(store))
}

export function computeStats(content: any, store: ProgressStore) {
  const results = store.quizResults
  const quizIds: string[] = []
  Object.values(content.quizzes).forEach((arr: any[]) => arr.forEach(q => quizIds.push(q.id)))

  const completed = quizIds.filter(id => results[id]?.attempts)
  const percents = completed.map(id => results[id].lastPercent)

  const overallAccuracy = percents.length
    ? Math.round(percents.reduce((a, b) => a + b, 0) / percents.length)
    : 0

  const practiceBest = results[content.practiceExam.id]?.bestPercent

  return {
    quizzesCompleted: completed.length,
    overallAccuracy,
    practiceBest: (practiceBest !== undefined) ? `${practiceBest}%` : null,
  }
}

export function resetAll() {
  localStorage.removeItem(KEY)
  window.location.href = '/'
}
