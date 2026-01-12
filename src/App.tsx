import React from 'react'
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import sfAdmin from './data/salesforce_admin_201.json'
import { loadProgress, saveQuizResult, computeStats, resetAll } from './lib/progress'

type Platform = { id: string; name: string; status: 'active' | 'coming_soon' }

const PLATFORMS: Platform[] = [
  { id: 'salesforce', name: 'Salesforce', status: 'active' },
  { id: 'aws', name: 'AWS', status: 'coming_soon' },
  { id: 'pmp', name: 'PMP', status: 'coming_soon' },
  { id: 'comptia', name: 'CompTIA', status: 'coming_soon' },
]

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/platform/:platformId" element={<PlatformPage />} />
      <Route path="/platform/salesforce/cert/admin-201" element={<SalesforceAdmin201 />} />
      <Route path="/platform/salesforce/cert/admin-201/knowledge/:domainId" element={<Knowledge />} />
      <Route path="/platform/salesforce/cert/admin-201/quiz/:quizId" element={<Quiz />} />
      <Route path="/platform/salesforce/cert/admin-201/practice" element={<PracticeExam />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

function Shell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="container">
      <div className="header">
        <div className="brand">
          <div className="logo" />
          <div>
            <h1 className="h1">{title}</h1>
            {subtitle ? <div className="small">{subtitle}</div> : null}
          </div>
        </div>
        <div className="row">
          <Link className="btn" to="/">Home</Link>
          <button className="btn" onClick={() => resetAll()}>Reset Progress</button>
        </div>
      </div>
      {children}
    </div>
  )
}

function Home() {
  return (
    <Shell title="SkillSprint" subtitle="Modular study + quiz app for tech certifications.">
      <div className="grid">
        <div className="card">
          <div className="small">Platforms</div>
          <div className="pills" style={{ marginTop: 10 }}>
            {PLATFORMS.map(p => (
              p.status === 'active'
                ? <Link key={p.id} className="pill" to={`/platform/${p.id}`}>{p.name}</Link>
                : <div key={p.id} className="pill disabled" title="Coming soon">{p.name}</div>
            ))}
          </div>
          <div className="hr" />
          <div className="small">
            Tip: Install on iPhone → open in Safari → Share → “Add to Home Screen”.
          </div>
        </div>
      </div>
    </Shell>
  )
}

function PlatformPage() {
  const { platformId } = useParams()
  const navigate = useNavigate()
  if (platformId !== 'salesforce') {
    return (
      <Shell title="SkillSprint" subtitle="This platform is coming soon.">
        <div className="card">
          <div className="small">Not live yet.</div>
          <div className="hr" />
          <button className="btn primary" onClick={() => navigate('/')}>Back</button>
        </div>
      </Shell>
    )
  }
  return (
    <Shell title="Salesforce" subtitle="Choose a certification track.">
      <div className="grid">
        <div className="card">
          <div className="pills">
            <Link className="pill" to="/platform/salesforce/cert/admin-201">Admin (ADM-201)</Link>
            <div className="pill disabled">Advanced Admin</div>
            <div className="pill disabled">Platform App Builder</div>
            <div className="pill disabled">Service Cloud Consultant</div>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function SalesforceAdmin201() {
  const progress = loadProgress()
  const stats = computeStats(sfAdmin as any, progress)

  return (
    <Shell title="Salesforce Admin (ADM-201)" subtitle="Knowledge Base + Quizzes + Weighted Practice Exam">
      <div className="grid">
        <div className="card half">
          <div className="small">Domains (weighted)</div>
          <div className="hr" />
          <div className="pills">
            {(sfAdmin as any).domains.map((d: any) => (
              <Link key={d.id} className="pill" to={`/platform/salesforce/cert/admin-201/knowledge/${d.id}`}>
                {d.name} <span className="tag" style={{ marginLeft: 8 }}>{d.weight}%</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="card half">
          <div className="small">Progress</div>
          <div className="hr" />
          <div className="kpi">
            <div className="kpiBox">
              <div className="kpiVal">{stats.overallAccuracy}%</div>
              <div className="kpiLab">Overall quiz accuracy</div>
            </div>
            <div className="kpiBox">
              <div className="kpiVal">{stats.quizzesCompleted}</div>
              <div className="kpiLab">Quizzes completed</div>
            </div>
            <div className="kpiBox">
              <div className="kpiVal">{stats.practiceBest ?? '—'}</div>
              <div className="kpiLab">Best practice exam</div>
            </div>
          </div>
          <div className="hr" />
          <div className="row">
            <Link className="btn primary" to="/platform/salesforce/cert/admin-201/practice">Take full practice exam</Link>
          </div>
        </div>

        <div className="card">
          <div className="small">Quick-start</div>
          <div className="hr" />
          <ol className="small">
            <li>Tap a domain → review key terms + deep dive.</li>
            <li>Take the 3 quizzes for that domain (5 questions each).</li>
            <li>After finishing most domains, take the 60-question practice exam.</li>
          </ol>
          <div className="small" style={{ marginTop: 10 }}>
            Note: Practice questions are original and not copied from the real exam.
          </div>
        </div>
      </div>
    </Shell>
  )
}

function Knowledge() {
  const { domainId } = useParams()
  const domain = (sfAdmin as any).domains.find((d: any) => d.id === domainId)
  if (!domain) return <NotFound />

  const kb = (sfAdmin as any).knowledgeBase?.[domainId || ''] ?? null

  return (
    <Shell title={domain.name} subtitle="Knowledge Base">
      <div className="grid">
        <div className="card half">
          <div className="small">Key terms</div>
          <div className="hr" />
          {kb?.keyTerms?.length ? kb.keyTerms.map((kt: any) => (
            <div key={kt.term} className="q" style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 700 }}>{kt.term}</div>
              <div className="small">{kt.definition}</div>
            </div>
          )) : (
            <div className="small">Content coming soon for this domain. (Framework is ready.)</div>
          )}
        </div>

        <div className="card half">
          <div className="small">Deep dive</div>
          <div className="hr" />
          {kb?.deepDive?.length ? kb.deepDive.map((dd: any) => (
            <div key={dd.title} className="q" style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 700 }}>{dd.title}</div>
              <ul className="small">
                {dd.body.map((b: string, i: number) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          )) : (
            <div className="small">Deep dive coming soon for this domain.</div>
          )}
        </div>

        <div className="card">
          <div className="small">Quizzes for this domain</div>
          <div className="hr" />
          <div className="pills">
            {((sfAdmin as any).quizzes?.[domainId || ''] ?? []).map((qz: any) => (
              <Link key={qz.id} className="pill" to={`/platform/salesforce/cert/admin-201/quiz/${qz.id}`}>{qz.title}</Link>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  )
}

function Quiz() {
  const { quizId } = useParams()
  const quiz = findQuiz(quizId || '')
  const navigate = useNavigate()

  const [answers, setAnswers] = React.useState<Record<string, number>>({})
  const [submitted, setSubmitted] = React.useState(false)

  if (!quiz) return <NotFound />

  const questions = quiz.questionIds.map((id: string) => (sfAdmin as any).questions[id])
  const score = submitted ? computeScore(questions, answers) : null

  return (
    <Shell title={quiz.title} subtitle="5 questions • Immediate feedback after submit">
      <div className="grid">
        <div className="card">
          {questions.map((q: any, i: number) => (
            <div key={q.id} className="q" style={{ marginBottom: 12 }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 700 }}>{i + 1}. {q.prompt}</div>
                <span className="badge">{q.difficulty}</span>
              </div>

              {q.choices.map((c: string, idx: number) => (
                <label key={idx} className="opt">
                  <input
                    type="radio"
                    name={q.id}
                    disabled={submitted}
                    checked={answers[q.id] === idx}
                    onChange={() => setAnswers(a => ({ ...a, [q.id]: idx }))}
                  />
                  <span className="small">{c}</span>
                </label>
              ))}

              {submitted ? <div className="hr" /> : null}

              {submitted ? (
                <div className="row">
                  {answers[q.id] === q.answerIndex
                    ? <span className="badge ok">Correct</span>
                    : <span className="badge bad">Incorrect</span>}
                  <span className="small">{q.explanation}</span>
                </div>
              ) : null}
            </div>
          ))}

          {!submitted ? (
            <button
              className="btn primary"
              onClick={() => {
                const result = computeScore(questions, answers)
                saveQuizResult(quiz.id, result.percent, {
                  domainId: quiz.domainId,
                  questionCount: questions.length,
                  correct: result.correct
                })
                setSubmitted(true)
              }}
            >
              Submit Quiz
            </button>
          ) : (
            <div className="row">
              <span className="badge ok">Score: {score?.percent}%</span>
              <button className="btn" onClick={() => navigate(-1)}>Back</button>
              <Link className="btn primary" to="/platform/salesforce/cert/admin-201">Dashboard</Link>
            </div>
          )}
        </div>
      </div>
    </Shell>
  )
}

function PracticeExam() {
  const exam = (sfAdmin as any).practiceExam
  const [answers, setAnswers] = React.useState<Record<string, number>>({})
  const [submitted, setSubmitted] = React.useState(false)

  const questionIds: string[] = exam.questionIds
  const questions = questionIds.map((id: string) => (sfAdmin as any).questions[id])

  const score = submitted ? computeScore(questions, answers) : null

  const perDomain = React.useMemo(() => {
    const map: Record<string, { correct: number; total: number }> = {}
    questions.forEach((q: any) => {
      const domainId = q.id.split('_q')[0]
      map[domainId] = map[domainId] ?? { correct: 0, total: 0 }
      map[domainId].total += 1
      if (answers[q.id] === q.answerIndex) map[domainId].correct += 1
    })
    return map
  }, [submitted, answers])

  return (
    <Shell title={exam.title} subtitle="Timed mode coming soon • For now: untimed practice">
      <div className="grid">
        <div className="card">
          <div className="small">Weighted by domain. Tracks your score per section.</div>
          <div className="hr" />

          {questions.map((q: any, i: number) => (
            <div key={q.id} className="q" style={{ marginBottom: 12 }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <div style={{ fontWeight: 700 }}>{i + 1}. {q.prompt}</div>
                <span className="badge">{q.difficulty}</span>
              </div>

              {q.choices.map((c: string, idx: number) => (
                <label key={idx} className="opt">
                  <input
                    type="radio"
                    name={q.id}
                    disabled={submitted}
                    checked={answers[q.id] === idx}
                    onChange={() => setAnswers(a => ({ ...a, [q.id]: idx }))}
                  />
                  <span className="small">{c}</span>
                </label>
              ))}

              {submitted ? <div className="hr" /> : null}

              {submitted ? (
                <div className="row">
                  {answers[q.id] === q.answerIndex
                    ? <span className="badge ok">Correct</span>
                    : <span className="badge bad">Incorrect</span>}
                  <span className="small">{q.explanation}</span>
                </div>
              ) : null}
            </div>
          ))}

          {!submitted ? (
            <button className="btn primary" onClick={() => setSubmitted(true)}>
              Submit Practice Exam
            </button>
          ) : (
            <>
              <div className="hr" />
              <div className="kpi">
                <div className="kpiBox">
                  <div className="kpiVal">{score?.percent}%</div>
                  <div className="kpiLab">Overall score</div>
                </div>
                <div className="kpiBox">
                  <div className="kpiVal">{score?.correct}/{score?.total}</div>
                  <div className="kpiLab">Correct</div>
                </div>
              </div>

              <div className="hr" />
              <div className="small" style={{ fontWeight: 700, marginBottom: 8 }}>Score by domain</div>
              <div className="pills">
                {(sfAdmin as any).domains.map((d: any) => {
                  const m = perDomain[d.id]
                  const pct = m?.total ? Math.round((m.correct / m.total) * 100) : 0
                  return (
                    <div key={d.id} className="pill" style={{ minWidth: 220, justifyContent: 'space-between' }}>
                      <span>{d.name}</span>
                      <span className="tag">{pct}% • {m?.correct ?? 0}/{m?.total ?? 0}</span>
                    </div>
                  )
                })}
              </div>

              <div className="hr" />
              <Link className="btn primary" to="/platform/salesforce/cert/admin-201">Back to dashboard</Link>
            </>
          )}
        </div>
      </div>
    </Shell>
  )
}

function NotFound() {
  return (
    <Shell title="SkillSprint" subtitle="Page not found">
      <div className="card">
        <div className="small">That page doesn’t exist.</div>
        <div className="hr" />
        <Link className="btn primary" to="/">Go home</Link>
      </div>
    </Shell>
  )
}

function findQuiz(quizId: string) {
  const all = (sfAdmin as any).quizzes
  for (const domainId of Object.keys(all)) {
    const qz = all[domainId].find((q: any) => q.id === quizId)
    if (qz) return { ...qz, domainId }
  }
  return null
}

function computeScore(questions: any[], answers: Record<string, number>) {
  let correct = 0
  questions.forEach(q => {
    if (answers[q.id] === q.answerIndex) correct += 1
  })
  const total = questions.length
  const percent = Math.round((correct / total) * 100)
  return { correct, total, percent }
}
