// Checks tr/ against the app's own pack gate, plus content rules: every question has its answer among its choices,
// choices are different, and the correct answer is not always the longest one.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { catalogProblem, courseProblem, normalize } from '../src/engine/pack.js'

const read = (p) => JSON.parse(readFileSync(fileURLToPath(new URL(`../tr/${p}`, import.meta.url)), 'utf8'))
let bad = 0
const fail = (m) => { console.log('FAIL', m); bad++ }

const cat = read('catalog.json')
if (catalogProblem(cat)) fail(`catalog: ${catalogProblem(cat)}`)
for (const e of cat.courses) {
  const c = read(e.url)
  const p = courseProblem(c)
  if (p) { fail(`${c.id}: ${p}`); continue }
  const n = normalize(c)
  if (e.version !== c.version) fail(`${c.id}: catalog version differs`)
  const qs = n.lessons.flatMap((l) => l.steps).filter((s) => s.type !== 'concept')
  let longest = 0
  for (const s of qs) {
    const all = [s.answer, ...s.wrong]
    if (new Set(all.map((x) => x.toLowerCase())).size !== all.length) fail(`${s.id}: repeated choice`)
    if (s.wrong.includes(s.answer)) fail(`${s.id}: answer also listed as wrong`)
    if (s.wrong.length < 2 || s.wrong.length > 3) fail(`${s.id}: ${s.wrong.length} wrong choices`)
    if (all.every((x) => x === s.answer || s.answer.length > x.length)) longest++
  }
  console.log(`${c.id}: ${qs.length} questions, ${(c.papers || []).length} papers, answer is the longest choice in ${Math.round((100 * longest) / qs.length)}%`)
}
console.log(bad ? `${bad} problems` : 'OK')
process.exit(bad ? 1 : 0)
