import chapterDemoOk from './demos/index.js'
// Course packs are plain JSON from a URL. This file is the only gate between that data and the app,
// so it checks every field the app will render, and rebuilds the derived fields (lessons, papers).
const isStr = (x) => typeof x === 'string'
const strs = (a) => Array.isArray(a) && a.every(isStr)
const ID = /^[A-Za-z0-9_-]{1,80}$/
const COLOR = /^#[0-9a-fA-F]{3,8}$/
export const MAX_COURSE_BYTES = 5_000_000
export const MAX_IMAGE_BYTES = 3_000_000

// A picture path must stay inside the pack folder.
export const safePath = (p) => isStr(p) && /^[\w./-]{1,200}$/.test(p) && !p.startsWith('/') && !p.split('/').includes('..')

// A saved course has its pictures inlined as data URLs (see library.jsx). Raster images only, never svg.
const INLINE = /^data:image\/(png|jpeg|gif|webp);base64,[A-Za-z0-9+/=]+$/
const picture = (i) => i && isStr(i.alt) && (safePath(i.src) || (isStr(i.src) && INLINE.test(i.src)))

const code = (c) => c && isStr(c.text) && isStr(c.lang)
// Statistics demos. Sizes and spans are capped so a bad pack cannot freeze the page.
const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const nums = (a, least = 2) => Array.isArray(a) && a.length >= least && a.length <= 200 && a.every(num)
const SHOW = ['mean', 'median', 'sd', 'box']
const statDemoOk = {
  points: (d) =>
    nums(d.data, 4) && num(d.min) && num(d.max) && d.min < d.max && d.max - d.min <= 1000 && d.data.every((v) => v >= d.min && v <= d.max) &&
    Array.isArray(d.show) && d.show.every((s) => SHOW.includes(s)) && isStr(d.note) &&
    (!d.transform || (Array.isArray(d.transform.a) && d.transform.a.length === 2 && d.transform.a.every(num) && num(d.transform.b))),
  histogram: (d) =>
    num(d.start) && Array.isArray(d.widths) && d.widths.length > 0 && d.widths.every((w) => num(w) && w > 0) &&
    Array.isArray(d.sets) && d.sets.length > 0 && (d.sets.length > 1 || d.widths.length > 1) && // else it can never be completed
   
    d.sets.every((s) => s && isStr(s.label) && isStr(s.note) && nums(s.data) && s.data.every((v) => v >= d.start && (v - d.start) / Math.min(...d.widths) < 100)),
  stemplot: (d) => nums(d.data) && d.data.every((v) => Number.isInteger(v) && v >= 0) && Math.max(...d.data) - Math.min(...d.data) <= 1000 && isStr(d.note),
  bars: (d) => Array.isArray(d.items) && d.items.length > 0 && d.items.length <= 20 && d.items.every((i) => i && isStr(i.label) && num(i.count) && i.count > 0) && isStr(d.note),
}
const extraDemoOk = { ...statDemoOk, ...chapterDemoOk }
const demoOk = (d) =>
  d &&
  ((Object.hasOwn(extraDemoOk, d.type) && extraDemoOk[d.type](d)) ||
    (d.type === 'trace' && code(d.code) && Array.isArray(d.frames) && d.frames.length > 0 && d.frames.every((f) => isStr(f.note) && [].concat(f.line).every(Number.isInteger))) ||
    (d.type === 'toggle' && Array.isArray(d.options) && d.options.length > 0 && d.options.every((o) => isStr(o.label) && code(o.code) && isStr(o.result) && isStr(o.note))))

// One check per step type: returns true when the step has everything the app will read.
const STEP = {
  concept: (s) => isStr(s.title) && strs(s.body) && (!s.code || code(s.code)) && (!s.demo || demoOk(s.demo)) && (!s.img || picture(s.img)),
  mcq: (s) => isStr(s.answer) && strs(s.wrong) && (!s.code || code(s.code)) && (!s.img || picture(s.img)) && (!s.options || (strs(s.options) && s.options.includes(s.answer))),
  output: (s) => code(s.code) && s.answer != null && Array.isArray(s.wrong),
  fill_blank: (s) => code(s.code) && Array.isArray(s.blanks) && s.blanks.every((b) => isStr(b.answer) && (!b.alt || strs(b.alt))) && (!s.chips || strs(s.chips)),
  find_error: (s) => code(s.code) && Array.isArray(s.errorLines) && s.errorLines.every(Number.isInteger) && isStr(s.reason) && strs(s.wrong),
}

function lessonProblem(l) {
  if (!l || !ID.test(l.id) || !isStr(l.title) || !Array.isArray(l.steps)) return 'bad lesson'
  for (const s of l.steps) {
    const ok = STEP[s?.type]
    if (!ok) return `${l.id}: unknown step type`
    if (!ok(s)) return `${l.id}: bad ${s.type} step`
    if (s.type !== 'concept' && (!ID.test(s.id) || !isStr(s.prompt) || !isStr(s.explain))) return `${l.id}: question needs id, prompt, explain`
  }
  return null
}

// Returns a problem message, or null when the course is fine.
export function courseProblem(c) {
  if (!c || typeof c !== 'object') return 'not an object'
  if (!ID.test(c.id)) return 'bad course id'
  if (!isStr(c.title) || !isStr(c.subtitle) || !isStr(c.icon) || !COLOR.test(c.color)) return 'bad title, subtitle, icon or color'
  if (!Number.isFinite(c.version)) return 'version must be a number'
  if (c.dir !== undefined && c.dir !== 'rtl' && c.dir !== 'ltr') return 'dir must be rtl or ltr'
  if (c.letters !== undefined && !strs(c.letters)) return 'letters must be a list of text'
  if (c.labels !== undefined && (typeof c.labels !== 'object' || c.labels === null || !Object.values(c.labels).every((v) => isStr(v) && v.length < 200))) return 'labels must be text'
  const parts = c.parts || [{ lessons: c.lessons }]
  if (!Array.isArray(parts) || !parts.length) return 'no lessons'
  // A part may list lessons of other parts by id (`refs`), as a second way into them.
  const own = parts.flatMap((p) => (p?.refs ? [] : p?.lessons || [])).map((l) => l?.id)
  for (const p of parts) {
    if (c.parts && (!isStr(p.title) || !isStr(p.subtitle) || !isStr(p.icon) || !COLOR.test(p.color))) return 'bad part'
    if (p.refs !== undefined) {
      if (p.lessons || !strs(p.refs) || !p.refs.length || p.refs.some((id) => !own.includes(id))) return 'bad part refs'
      continue
    }
    if (!Array.isArray(p.lessons) || !p.lessons.length) return 'part without lessons'
    for (const l of p.lessons) {
      const bad = lessonProblem(l)
      if (bad) return bad
    }
  }
  const qs = parts.flatMap((p) => p.lessons || []).flatMap((l) => l.steps).filter((s) => s.type !== 'concept')
  const ids = qs.map((q) => q.id)
  if (new Set(ids).size !== ids.length) return 'duplicate question id'
  for (const p of c.papers || []) if (!isStr(p.name) || !strs(p.ids) || p.ids.some((id) => !ids.includes(id))) return 'paper names an unknown question'
  return null
}

// Fills in what the pack leaves out: the flat lesson list, and each paper's questions.
export function normalize(c) {
  const lessons = c.parts ? c.parts.flatMap((p) => p.lessons || []) : c.lessons
  const lesson = Object.fromEntries(lessons.map((l) => [l.id, l]))
  const parts = c.parts?.map((p) => (p.refs ? { ...p, lessons: p.refs.map((id) => lesson[id]) } : p))
  const byId = Object.fromEntries(lessons.flatMap((l) => l.steps).map((s) => [s.id, s]))
  return { order: 99, ...c, lessons, ...(parts && { parts }), ...(c.papers && { papers: c.papers.map((p) => ({ name: p.name, steps: p.ids.map((id) => byId[id]) })) }) }
}

export const catalogProblem = (cat) =>
  !cat || !Array.isArray(cat.courses)
    ? 'not a catalog: it needs a "courses" list'
    : cat.courses.find((e) => !ID.test(e?.id) || !isStr(e.title) || !isStr(e.url) || !Number.isFinite(e.version))
      ? 'a catalog entry needs id, title, version and url'
      : null
