import { useEffect, useMemo, useState } from 'react'
import { STEP, Concept } from './Steps'
import Rich from './Rich'
import CodeView from './CodeView'
import { useStore } from '../engine/store'
import { ansLabel, toAns } from '../engine/grade'
import { useLabels } from '../engine/labels'

const HEARTS = 5

const correctAnswer = (q) =>
  q.type === 'output'
    ? ansLabel(toAns(q.answer))
    : q.type === 'fill_blank'
      ? q.blanks.map((b, i) => `(${i + 1}) ${b.answer}`).join('   ')
      : (q.reason || q.answer).replace(/`/g, '')

// Runs a list of steps. mode: 'lesson' (feedback each step) | 'exam' (typed, feedback at end) | 'review'
export default function Runner({ course, title, steps, mode = 'lesson', lessonId, onExit }) {
  const { state, record, completeLesson } = useStore()
  const t = useLabels()
  const exam = mode === 'exam'
  const [queue, setQueue] = useState(() => steps.map((s) => ({ s, retry: false })))
  const [i, setI] = useState(0)
  const [result, setResult] = useState(null)
  const [hearts, setHearts] = useState(HEARTS)
  const [tally, setTally] = useState({ right: 0, wrong: 0, missed: [] })
  const useHearts = state.settings.hearts && !exam
  const total = steps.length
  const cur = queue[i]
  const outOfHearts = useHearts && hearts <= 0
  const finished = i >= queue.length || outOfHearts

  const questionCount = useMemo(() => steps.filter((s) => s.type !== 'concept').length, [steps])

  const submit = (ok) => {
    const q = cur.s
    if (!cur.retry) record(course.id, q.id, ok)
    setTally((t) => ({
      right: t.right + (ok ? 1 : 0),
      wrong: t.wrong + (ok ? 0 : 1),
      missed: ok || t.missed.includes(q) ? t.missed : [...t.missed, q],
    }))
    if (!ok) {
      if (useHearts) setHearts((h) => h - 1)
      // Missed question comes back once at the end of the session.
      if (!cur.retry && !exam) setQueue((qq) => [...qq, { s: q, retry: true }])
    }
    if (exam) next()
    else setResult({ ok })
  }

  const next = () => {
    setResult(null)
    setI((x) => x + 1)
  }

  const markDone = finished && !outOfHearts && !!lessonId && mode === 'lesson'
  useEffect(() => {
    if (markDone) completeLesson(course.id, lessonId)
  }, [markDone])

  if (finished) {
    const asked = tally.right + tally.wrong
    const pct = asked ? Math.round((tally.right / (exam ? asked : questionCount || 1)) * 100) : 100
    const marks = steps.reduce((sum, s) => sum + (s.marks || 0), 0)
    const got = marks - tally.missed.reduce((sum, s) => sum + (s.marks || 0), 0)
    const score = marks ? t('scoreMarks', { got, marks }) : t('score', { right: tally.right, asked, pct })
    return (
      <div className="runner">
        <div className="card center">
          <div className="big">{outOfHearts ? '💔' : pct >= 80 ? '🎉' : '👍'}</div>
          <h2>{outOfHearts ? t('outOfHearts') : exam ? t('examDone') : t('done')}</h2>
          <p>
            {outOfHearts ? t('tryAgain') : exam ? score : t('summary', { right: tally.right, wrong: tally.wrong })}
          </p>
          {exam && tally.missed.length > 0 && (
            <div className="missed">
              <h3>{t('reviewThese')}</h3>
              {tally.missed.map((q) => (
                <div key={q.id} className="miss">
                  <strong>
                    <Rich text={q.prompt} />
                  </strong>
                  {q.img && <img className="slide" src={q.img.src} alt={q.img.alt} />}
                  {q.code && <CodeView code={q.code.text} lang={q.code.lang} right={q.errorLines || []} renderBlank={q.blanks && ((n) => <span className="blank good">{q.blanks[n].answer}</span>)} />}
                  <pre className="correct">{correctAnswer(q)}</pre>
                  <p>
                    <Rich text={q.explain} />
                  </p>
                </div>
              ))}
            </div>
          )}
          <div className="bar">
            <button className="btn primary" onClick={onExit}>
              {t('next')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const q = cur.s
  const Step = STEP[q.type]
  return (
    <div className="runner">
      <div className="topbar">
        <button className="x" onClick={onExit} aria-label="Close">
          ✕
        </button>
        <div className="progress">
          <div style={{ width: `${(Math.min(i, total) / queue.length) * 100}%` }} />
        </div>
        {useHearts && <div className="hearts">❤️ {hearts}</div>}
      </div>
      <div className="runnertitle">
        {title}
        {exam ? t('examTag') : ''}
        {cur.retry ? t('secondTry') : ''}
      </div>
      {q.type === 'concept' ? (
        <Concept key={i} q={q} onNext={next} />
      ) : (
        <Step key={i} q={q} typed={exam} result={result} onSubmit={submit} letters={course.letters} />
      )}
      {result && (
        <div className={'feedback ' + (result.ok ? 'good' : 'bad')}>
          <div>
            <strong>{result.ok ? t('correct') : t('notQuite')}</strong>
            <p>
              <Rich text={q.explain} />
            </p>
          </div>
          <button className="btn primary" onClick={next}>
            {t('next')}
          </button>
        </div>
      )}
    </div>
  )
}
