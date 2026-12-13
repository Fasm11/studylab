// Builds stat/ (course, mock exams, catalog, README). Questions and lessons live in tools/stat/.
//   node tools/build-stat.mjs
// The figures in stat/stat/img are the source; the exam gets a copy of the ones it uses.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ch1 from './stat/ch1.mjs'
import ch14 from './stat/ch14.mjs'
import ch2 from './stat/ch2.mjs'
import ch4 from './stat/ch4.mjs'
import ch5 from './stat/ch5.mjs'
import ch6 from './stat/ch6.mjs'
import ch9 from './stat/ch9.mjs'

import { CLOS, NEW, TUTORIAL_MIX } from './stat/final.mjs'

const repo = fileURLToPath(new URL('..', import.meta.url))
const imgDir = join(repo, 'stat', 'stat', 'img')

// Chapter number (as shown) and its parts, in course order.
const chapters = [['1.1–1.3', ch1], ['1.4', ch14], ['2', ch2], ['4', ch4], ['5', ch5], ['6', ch6], ['9', ch9]].filter(([, p]) => p.length)

const questions = (part) => part.lessons.flatMap((l) => l.steps).filter((s) => s.type !== 'concept')
const parts = chapters.flatMap(([, p]) => p).map(({ key, ...part }) => part)
const used = parts.flatMap(questions)
const names = chapters.map(([n]) => n).join(', ')

const base = { version: 5, color: '#0c8599', runnable: false, letters: ['a', 'b', 'c', 'd', 'e'] }
const course = { id: 'stat', title: 'Statistics', subtitle: `Chapters ${names}`, icon: '📊', ...base, parts }
const exam = {
  id: 'stat-exam', title: 'Statistics Exam', subtitle: `Chapters ${names} · ${used.length} tutorial questions`, icon: '📝', ...base,
  order: 100, exam: true,
  // a part with no tutorial questions would open as an empty quiz
  lessons: chapters.flatMap(([, p]) => p).map((p) => ({ id: p.key, title: p.title, steps: questions(p) })).filter((l) => l.steps.length),
  papers: chapters.map(([n, p]) => ({ name: `Chapter ${n} mock paper`, ids: p.flatMap(questions).map((s) => s.id) })),
}

// ---------- final exam (STAT 238 blueprint) ----------
const allParts = chapters.flatMap(([, p]) => p)
const partOf = (key) => {
  const p = allParts.find((x) => x.key === key)
  if (!p) throw new Error(`blueprint names a missing part: ${key}`)
  return p
}
// Revision: one card per learning outcome at the top of the course, listing the lessons on the blueprint.
// They are references, so progress is shared with the chapter parts. Each card has its own cheat sheet.
course.parts = [
  ...CLOS.map((c) => ({ title: `Final revision · ${c.title}`, subtitle: `${c.marks} of 40 marks · STAT 238 blueprint`, icon: '🎯', color: c.color, refs: c.parts.flatMap((k) => partOf(k).lessons.map((l) => l.id)) })),
  ...parts,
]

// Paper 1: a fixed, evenly spread pick of tutorial questions from each part (the same on every build).
const spread = (a, n) => {
  if (a.length < n) throw new Error(`only ${a.length} questions, need ${n}`)
  return Array.from({ length: n }, (_, i) => a[Math.floor(((i + 0.5) * a.length) / n)])
}
const paper1 = Object.fromEntries(CLOS.map((c) => [c.key, c.parts.flatMap((k) => spread(questions(partOf(k)).filter((s) => s.id !== 't5_3_9c'), TUTORIAL_MIX[k]))]))
const finals = [paper1, NEW[2], NEW[3]].map((paper, i) => {
  for (const c of CLOS) if (paper[c.key].length !== c.marks) throw new Error(`paper ${i + 1} ${c.key}: ${paper[c.key].length} questions, blueprint says ${c.marks}`)
  const ids = CLOS.flatMap((c) => paper[c.key]).map((s) => s.id)
  if (new Set(ids).size !== 40) throw new Error(`paper ${i + 1} is not 40 different questions`)
  return { name: `Final practice exam ${i + 1}${i ? '' : ' · tutorial questions'}`, ids }
})
exam.papers.unshift(...finals)
exam.lessons.push(...CLOS.map((c) => ({ id: `new_${c.key}`, title: `New final questions · ${c.title}`, steps: [...NEW[2][c.key], ...NEW[3][c.key]] })))

const catalog = { name: 'Statistics', courses: [course, exam].map((c) => ({ id: c.id, version: c.version, title: c.title, subtitle: c.subtitle, icon: c.icon, color: c.color, url: `${c.id}/course.json` })) }

const out = join(repo, 'stat')
for (const c of [course, exam]) {
  mkdirSync(join(out, c.id, 'img'), { recursive: true })
  const json = JSON.stringify(c, null, 1)
  writeFileSync(join(out, c.id, 'course.json'), json + '\n')
  for (const name of new Set([...json.matchAll(/"img\/([\w-]+)\.png"/g)].map((m) => m[1]))) if (c !== course) copyFileSync(join(imgDir, `${name}.png`), join(out, c.id, 'img', `${name}.png`))
}
writeFileSync(join(out, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n')
writeFileSync(join(out, 'README.md'), `# Statistics course

A separate catalog for the Statistics course (chapters ${names}) and its mock exams.

Address to enter in the app (📥 button): \`https://fasm11.github.io/studylab/stat/catalog.json\`

- Lessons follow the lecture slides. The ${used.length} questions are the tutorial questions, with the choices in their printed order.
- Figures are cut from the slides. The IQ histogram data is rebuilt to match the class counts on the slide, and the skew shapes are made-up examples.
- Demo types used here: \`points\`, \`histogram\`, \`stemplot\`, \`bars\` (see \`src/components/StatDemo.jsx\`). Later chapters add their own in \`src/components/demos/\`, with field checks in \`src/engine/demos/\`.
- The Statistics course starts with three "Final revision" cards: the lessons on the STAT 238 final blueprint. The three final practice papers are listed first in the Exam tab. Paper 1 is tutorial questions; papers 2 and 3 are new questions written for the blueprint, not from the slides (\`tools/stat/final.mjs\`).
- Check one chapter alone with \`node tools/check-chapter.mjs <14|2|4|5|6|9>\`.
- Two answers differ from the slides on purpose, because the slide key does not fit the maths (the explanation says so): 5.3-7 (slides 0.057, course 0.058) and 6.2-6 (slides μ > 65, course μ < 65).
- Do not edit the JSON by hand: the exam repeats the questions. Change the chapter file in \`tools/stat/\` and run \`node tools/build-stat.mjs\`.
- To add a chapter, add a file there, keep existing question ids, and raise \`version\`.
- Check with \`npm run verify\`. Try locally with \`npm run packs\`, then enter \`http://localhost:5174/stat/catalog.json\`.
`)
console.log('built', used.length, 'questions')
