import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

// Progress is keyed by "courseId/questionId" so reordering or adding content never wipes it.
// Storage keys keep the old name (learnbit) so existing progress is not lost.
const KEY = 'learnbit:v1'
const fresh = () => ({
  xp: 0,
  streak: 0,
  lastDay: null,
  done: {}, // "courseId/lessonId" -> true
  stats: {}, // "courseId/qid" -> { right, wrong }
  mistakes: {}, // "courseId/qid" -> true while unresolved
  settings: { dark: false, hearts: false },
})

// The four lecture courses became parts of one course, so their saved keys move over.
const MERGED = /^java-l0[4-7]-[a-z-]+\//
const moveKeys = (map = {}) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k.replace(MERGED, 'java-oop/'), v]))

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    if (raw) for (const f of ['done', 'stats', 'mistakes']) raw[f] = moveKeys(raw[f])
    return raw ? { ...fresh(), ...raw, settings: { ...fresh().settings, ...raw.settings } } : fresh()
  } catch {
    return fresh()
  }
}

const day = (d = new Date()) => d.toISOString().slice(0, 10)

const Ctx = createContext(null)

export function StoreProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
    document.documentElement.dataset.theme = state.settings.dark ? 'dark' : 'light'
  }, [state])

  const touchStreak = (s) => {
    const today = day()
    if (s.lastDay === today) return s
    const y = new Date()
    y.setDate(y.getDate() - 1)
    return { ...s, lastDay: today, streak: s.lastDay === day(y) ? s.streak + 1 : 1 }
  }

  const record = useCallback((courseId, qid, ok) => {
    const k = `${courseId}/${qid}`
    setState((s) => {
      const st = s.stats[k] || { right: 0, wrong: 0 }
      const mistakes = { ...s.mistakes }
      if (ok) delete mistakes[k]
      else mistakes[k] = true
      return touchStreak({
        ...s,
        xp: s.xp + (ok ? 10 : 0),
        stats: { ...s.stats, [k]: ok ? { ...st, right: st.right + 1 } : { ...st, wrong: st.wrong + 1 } },
        mistakes,
      })
    })
  }, [])

  const completeLesson = useCallback((courseId, lessonId) => {
    setState((s) => touchStreak({ ...s, xp: s.xp + 20, done: { ...s.done, [`${courseId}/${lessonId}`]: true } }))
  }, [])

  const setSetting = useCallback((name, value) => {
    setState((s) => ({ ...s, settings: { ...s.settings, [name]: value } }))
  }, [])

  const reset = useCallback(() => setState(fresh()), [])

  const value = useMemo(() => ({ state, record, completeLesson, setSetting, reset }), [state, record, completeLesson, setSetting, reset])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useStore = () => useContext(Ctx)
