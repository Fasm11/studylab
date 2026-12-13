import { useMemo, useState } from 'react'
import { findQuestion, isQuestion, questionsOf } from './engine/courses'
import { shuffle } from './engine/grade'
import { useLibrary } from './engine/library'
import { LabelsContext, defaults, label, useLabels } from './engine/labels'
import { useStore } from './engine/store'
import Library from './components/Library'
import Runner from './components/Runner'
import Sheet from './components/Sheet'

const EXAM_SIZE = 12

function Header({ exam, hasExam, onHome, onExam, onLibrary }) {
  const { state, setSetting } = useStore()
  return (
    <header className="head">
      <button className="logo" onClick={onHome}>
        study<span>lab</span>
      </button>
      <nav className="navtabs">
        <button className={'tab' + (exam ? '' : ' on')} onClick={onHome}>
          Learn
        </button>
        {hasExam && (
          <button className={'tab' + (exam ? ' on' : '')} onClick={onExam}>
            Exam
          </button>
        )}
      </nav>
      <div className="stats">
        <button className="icon" onClick={onLibrary} aria-label="Add or remove courses" title="Add or remove courses">
          📥
        </button>
        <span title="Streak">🔥 {state.streak}</span>
        <span title="XP">⭐ {state.xp}</span>
        <label className="toggle" title="Lose a heart per wrong answer">
          <input type="checkbox" checked={state.settings.hearts} onChange={(e) => setSetting('hearts', e.target.checked)} />
          ❤️ Hearts
        </label>
        <button className="icon" onClick={() => setSetting('dark', !state.settings.dark)} aria-label="Toggle theme">
          {state.settings.dark ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  )
}

function Home({ courses, exams, onPick, onLibrary }) {
  const { state } = useStore()
  const learn = courses.filter((c) => !!c.exam === exams)
  if (!learn.length)
    return (
      <main className="wrap">
        <h1>No courses yet</h1>
        <p className="sub">Courses are downloaded from a web address. Ask whoever gave you the app for the catalog address.</p>
        <button className="btn primary" onClick={onLibrary}>
          Add courses
        </button>
      </main>
    )
  return (
    <main className="wrap">
      <h1>{exams ? 'Pick an exam' : 'Pick a course'}</h1>
      <div className="grid">
        {learn.map((c) => {
          const done = c.lessons.filter((l) => state.done[`${c.id}/${l.id}`]).length
          return (
            <button key={c.id} className="course" style={{ '--c': c.color }} onClick={() => onPick(c)}>
              <div className="cicon">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.subtitle}</p>
              <div className="progress small">
                <div style={{ width: `${(done / c.lessons.length) * 100}%` }} />
              </div>
              <small>
                {done}/{c.lessons.length} {label(c, 'lessons')} · {label(c, 'questions', { n: questionsOf(c).length })}
              </small>
            </button>
          )
        })}
      </div>
      <button className="link" onClick={onLibrary}>
        Add or remove courses
      </button>
    </main>
  )
}

function Path({ course, partNo, setPartNo, onStart, onBack, onSheet }) {
  const { state } = useStore()
  const t = useLabels()
  const hasConcepts = course.lessons.some((l) => l.steps.some((s) => s.type === 'concept'))
  const part = partNo == null ? null : course.parts[partNo]
  const shown = part || course // what the page is about right now
  const missed = Object.keys(state.mistakes).filter((k) => k.startsWith(course.id + '/')).map((k) => k.split('/')[1]).filter((id) => findQuestion(course, id))
  const stats = (lessons) => ({
    done: lessons.filter((l) => state.done[`${course.id}/${l.id}`]).length,
    questions: lessons.reduce((n, l) => n + l.steps.filter(isQuestion).length, 0),
  })
  return (
    <main className="wrap" style={{ '--c': shown.color }}>
      {part ? (
        <button className="link" onClick={() => setPartNo(null)}>
          ← {course.title}
        </button>
      ) : (
        !course.exam && (
          <button className="link" onClick={onBack}>
            {t('allCourses')}
          </button>
        )
      )}
      <h1>
        {shown.icon} {shown.title}
      </h1>
      <p className="sub">{shown.subtitle}</p>
      {course.parts && !part && (
        <div className="grid">
          {course.parts.map((p, n) => {
            const s = stats(p.lessons)
            return (
              <button key={n} className="course" style={{ '--c': p.color }} onClick={() => setPartNo(n)}>
                <div className="cicon">{p.icon}</div>
                <h3>
                  {!p.refs && `${t('part')} ${n + 1 - course.parts.slice(0, n).filter((x) => x.refs).length} · `}
                  {p.title}
                </h3>
                <p>{p.subtitle}</p>
                <div className="progress small">
                  <div style={{ width: `${(s.done / p.lessons.length) * 100}%` }} />
                </div>
                <small>
                  {s.done}/{p.lessons.length} {t('lessons')} · {t('questions', { n: s.questions })}
                </small>
              </button>
            )
          })}
        </div>
      )}
      {course.exam && (
        <>
          <h2>Full papers</h2>
          <p className="sub">No hints, marked at the end.</p>
          <div className="grid">
            {course.papers.map((p) => (
              <button key={p.name} className="course" onClick={() => onStart({ mode: 'exam', paper: p })}>
                <h3>{p.name}</h3>
                <small>{p.steps.length} questions</small>
              </button>
            ))}
          </div>
          <h2>Practice by topic</h2>
        </>
      )}
      <div className="path">
        {(!course.parts || part) &&
          shown.lessons.map((l, n) => {
            const done = state.done[`${course.id}/${l.id}`]
            const qs = l.steps.filter(isQuestion).length
            return (
              <button key={l.id} className={'node' + (done ? ' done' : '')} onClick={() => onStart({ mode: 'lesson', lesson: l })}>
                <span className="dot">{done ? '✓' : n + 1}</span>
                <span>
                  <strong>{l.title}</strong>
                  <small>{t('questions', { n: qs })}</small>
                </span>
              </button>
            )
          })}
        {!part && (
          <button className="node special" disabled={!missed.length} onClick={() => onStart({ mode: 'review', ids: missed })}>
            <span className="dot">↻</span>
            <span>
              <strong>{t('review')}</strong>
              <small>{missed.length ? t('reviewWaiting', { n: missed.length }) : t('reviewNone')}</small>
            </span>
          </button>
        )}
        {part?.refs && (
          <button className="node special" onClick={() => onSheet(part)}>
            <span className="dot">📄</span>
            <span>
              <strong>{t('cheat')}</strong>
              <small>{t('cheatSub')}</small>
            </span>
          </button>
        )}
        {!course.exam && !part && (
          <>
            {hasConcepts && (
              <button className="node special" onClick={() => onSheet(course)}>
                <span className="dot">📄</span>
                <span>
                  <strong>{t('cheat')}</strong>
                  <small>{t('cheatSub')}</small>
                </span>
              </button>
            )}
            <button className="node special" onClick={() => onStart({ mode: 'exam' })}>
              <span className="dot">✍</span>
              <span>
                <strong>{t('exam')}</strong>
                <small>{t('examSub', { n: Math.min(EXAM_SIZE, questionsOf(course).length) })}</small>
              </span>
            </button>
          </>
        )}
      </div>
    </main>
  )
}

export default function App() {
  const [course, setCourse] = useState(null)
  const [run, setRun] = useState(null)
  const [sheet, setSheet] = useState(false) // what the cheat sheet covers: the course or one part
  const [partOf, setPartOf] = useState({}) // open part per course, so finishing a lesson returns to it
  const { courses, ready } = useLibrary()
  // A link like ?catalog=https://host/catalog.json opens the add screen with that address filled in.
  const [lib, setLib] = useState(() => new URLSearchParams(location.search).get('catalog') || false)
  const examCourses = courses.filter((c) => c.exam)
  const [exams, setExams] = useState(false) // the list of exams, when there is more than one

  const session = useMemo(() => {
    if (!run || !course) return null
    if (run.mode === 'lesson') return { title: run.lesson.title, steps: run.lesson.steps, lessonId: run.lesson.id }
    if (run.mode === 'review') return { title: label(course, 'review'), steps: shuffle(run.ids.map((id) => findQuestion(course, id))) }
    if (run.paper) return { title: run.paper.name, steps: run.paper.steps }
    return { title: course.title, steps: shuffle(questionsOf(course)).slice(0, EXAM_SIZE) }
  }, [run, course])

  return (
    <>
      <Header
        exam={exams || !!course?.exam}
        hasExam={examCourses.length > 0}
        onHome={() => {
          setRun(null)
          setSheet(false)
          setCourse(null)
          setLib(false)
          setExams(false)
        }}
        onExam={() => {
          setRun(null)
          setSheet(false)
          setLib(false)
          setExams(examCourses.length > 1)
          setCourse(examCourses.length === 1 ? examCourses[0] : null)
        }}
        onLibrary={() => {
          setRun(null)
          setSheet(false)
          setCourse(null)
          setExams(false)
          setLib(true)
        }}
      />
      {lib ? (
        <Library initialUrl={typeof lib === 'string' ? lib : ''} onBack={() => setLib(false)} />
      ) : (
        // A course can be right-to-left (Arabic) and carry its own interface words.
        <LabelsContext.Provider value={{ ...defaults, ...course?.labels }}>
          <div dir={course?.dir} className={course?.dir === 'rtl' ? 'rtl' : undefined}>
            {!ready ? null : session ? (
              <Runner key={run.mode + (run.lesson?.id || '')} course={course} mode={run.mode} {...session} onExit={() => setRun(null)} />
            ) : course && sheet ? (
              <Sheet course={{ ...course, title: sheet.title, lessons: sheet.lessons }} onBack={() => setSheet(false)} />
            ) : course ? (
              <Path course={course} partNo={partOf[course.id]} setPartNo={(n) => setPartOf((o) => ({ ...o, [course.id]: n }))} onStart={setRun} onBack={() => setCourse(null)} onSheet={setSheet} />
            ) : (
              <Home courses={courses} exams={exams} onPick={setCourse} onLibrary={() => setLib(true)} />
            )}
          </div>
        </LabelsContext.Provider>
      )}
    </>
  )
}
