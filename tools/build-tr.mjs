// Builds tr/ (course, exam, catalog, README). Lessons and questions live in tools/tr/.
//   node tools/build-tr.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { questions } from './tr/helpers.mjs'
import { plan, rules, ch1, ch2, ch3 } from './tr/a.mjs'
import { ch10, ch19, ch7, ch8, ch9 } from './tr/b.mjs'
import { visuals, ch14, memos, letters } from './tr/c.mjs'
import { reports, refs, reading, essay, collab } from './tr/d.mjs'
import { X } from './tr/exam.mjs'
import { STARS } from './tr/stars.mjs'

const repo = fileURLToPath(new URL('..', import.meta.url))
const VERSION = 4

// Course order follows the study guide's scope map.
const parts = [plan, rules, ch1, ch2, ch3, ch10, ch19, ch7, ch8, ch9, visuals, ch14, memos, letters, reports, refs, reading, essay, collab]
for (const p of parts) {
  if (STARS[p.key]) p.lessons = [...p.lessons, { id: `${p.key}_st`, title: 'From your stars and highlights', steps: STARS[p.key] }]
}
const base = { version: VERSION, color: '#1971c2', runnable: false, letters: ['a', 'b', 'c', 'd'] }
const course = {
  id: 'tr', title: 'Technical Reports', subtitle: 'Exam scope: 19 parts, concept cards plus quizzes', icon: '📘', ...base,
  parts: parts.map(({ key, ...p }) => p),
}

// ---------- exam ----------
const examParts = parts.filter((p) => p !== plan)
const byPart = Object.fromEntries(examParts.map((p) => [p.key, questions(p).map((s) => s.id)]))
const ids = (...keys) => keys.flatMap((k) => byPart[k])
const pick = (list, n, offset) => {
  // evenly spread, shifted per paper so the three mock papers do not repeat questions
  const out = []
  for (let j = 0; j < n; j++) {
    let i = Math.floor(((j * 3 + offset + 0.5) * list.length) / (n * 3))
    while (out.includes(list[i % list.length])) i++
    out.push(list[i % list.length])
  }
  return out
}
const xIds = X.map((s) => s.id)
const mock = (m) => [...examParts.flatMap((p) => pick(byPart[p.key], 2, m)), ...pick(xIds, 4, m)]
const only = (s) => (id) => id.startsWith(s)

const papers = [
  { name: 'Mock exam 1 · mixed (40 questions)', ids: mock(0) },
  { name: 'Mock exam 2 · mixed (40 questions)', ids: mock(1) },
  { name: 'Mock exam 3 · mixed (40 questions)', ids: mock(2) },
  { name: 'Look-alikes lightning round', ids: [
    ...ids('ch8'), ...ids('ch9'), ...ids('ch3').slice(3, 10),
    ...['ch19_8', 'ch19_9', 'ch19_10', 'ch19_11'], ...['ch14_4', 'ch14_5'], ...['x11', 'x12', 'x13', 'x14', 'x17', 'x18', 'x19', 'x20', 'x21', 'x22', 'x23', 'x24', 'x25'],
  ] },
  { name: 'Scenario questions (apply what you learned)', ids: ['ch19_1', 'ch19_2', 'rep_5', 'rep_6', 'rep_7', 'rep_8', 'rep_9', 'rep_10', ...X.map((s) => s.id).filter((id) => !['x39', 'x40', 'x41', 'x42', 'x43'].includes(id))] },
  { name: 'Reading comprehension paper', ids: [...ids('reading'), ...['x39', 'x40', 'x41', 'x42', 'x43']] },
  { name: 'Writing and essays paper', ids: [...ids('rules'), ...ids('essay'), 'x38', 'x44', 'x45'] },
  { name: 'Extra details from your marked slides', ids: examParts.flatMap((p) => byPart[p.key]).filter(only('st_')) },
  ...examParts.map((p) => ({ name: `${p.title.replace(/ · /, ': ')} quick test`, ids: byPart[p.key] })),
]
for (const p of papers) {
  if (new Set(p.ids).size !== p.ids.length) throw new Error(`${p.name} repeats a question`)
}

const exam = {
  id: 'tr-exam', title: 'Technical Reports Exam', subtitle: `${examParts.reduce((n, p) => n + byPart[p.key].length, 0) + X.length} questions · 3 mock papers`,
  icon: '📝', ...base, order: 100, exam: true,
  lessons: [
    ...examParts.map((p) => ({ id: `e_${p.key}`, title: p.title, steps: questions(p) })),
    { id: 'e_scenarios', title: 'New scenario questions', steps: X },
  ],
  papers,
}

const catalog = {
  name: 'Technical Reports',
  courses: [course, exam].map((c) => ({ id: c.id, version: c.version, title: c.title, subtitle: c.subtitle, icon: c.icon, color: c.color, url: `${c.id}/course.json` })),
}

const readme = `# Technical Reports course

A separate catalog for the Technical Reports exam: a course of concept cards and quizzes, and an exam with mock papers. It follows the instructor's study guide (high-priority items only; excluded items are left out).

Address to enter in the app (📥 button): \`https://fasm11.github.io/studylab/tr/catalog.json\`

- The first part is a fast study plan with memory tricks for the look-alike lists.
- Content comes from the slides and the study guide. Pages that the guide excludes (APA/IEEE syntax, constraints, cultural issues, blogs, text messaging) are not taught.
- Stars, highlights and red asterisks on the slides are collected in a "From your stars and highlights" lesson per part, with an exam paper for these extra details. Content that comes only from pages crossed out with a yellow X is left out.
- The exam repeats the course questions and adds new scenario questions. Three mock papers, a look-alike round, a scenario paper, a reading paper, a writing paper, and a quick test per part.
- Do not edit the JSON by hand. Change the files in \`tools/tr/\` and run \`node tools/build-tr.mjs\`. Keep question ids and raise the version when the course changes.
- Check with \`node tools/check-tr.mjs\`.
`

const out = join(repo, 'tr')
for (const c of [course, exam]) {
  mkdirSync(join(out, c.id), { recursive: true })
  writeFileSync(join(out, c.id, 'course.json'), JSON.stringify(c, null, 1) + '\n')
}
writeFileSync(join(out, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n')
writeFileSync(join(out, 'README.md'), readme)
console.log(`course: ${parts.reduce((n, p) => n + questions(p).length, 0)} questions; exam: ${exam.lessons.reduce((n, l) => n + l.steps.length, 0)} questions, ${papers.length} papers`)
