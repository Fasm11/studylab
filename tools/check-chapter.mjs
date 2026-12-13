// Checks one Statistics chapter without writing anything: node tools/check-chapter.mjs <14|2|4|...>
// Validates the pack format, ids, figures, and renders every demo once on the server.
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { courseProblem } from '../src/engine/pack.js'

const n = process.argv[2]
const parts = (await import(`./stat/ch${n}.mjs`)).default
const root = fileURLToPath(new URL('..', import.meta.url))
const problems = []
const course = { id: 'x', title: 'x', subtitle: 'x', icon: 'x', color: '#000000', version: 1, parts: parts.map(({ key, ...p }) => p) }
const bad = parts.length ? courseProblem(course) : 'no parts yet'
if (bad) problems.push(bad)

const lessons = parts.flatMap((p) => p.lessons)
const ids = [...parts.map((p) => p.key), ...lessons.map((l) => l.id)]
// Chapter 1 was written before the naming rule; renaming its ids would reset saved progress.
const prefixed = n !== '1'
if (new Set(ids).size !== ids.length || (prefixed && ids.some((i) => !i || !i.startsWith(`ch${n}`)))) problems.push(`part keys and lesson ids must be unique and start with ch${n}`)

const steps = lessons.flatMap((l) => l.steps)
for (const s of steps) {
  if (s.img && !existsSync(`${root}stat/stat/${s.img.src}`)) problems.push(`missing figure ${s.img.src}`)
  if (prefixed && s.img && !s.img.src.startsWith(`img/ch${n}-`)) problems.push(`figure names must start with ch${n}-: ${s.img.src}`)
  if (s.type === 'mcq' && (new Set(s.options).size !== s.options.length || !s.answer)) problems.push(`${s.id}: duplicate or missing option`)
}

// Demo names are merged with every other chapter's, so they must not clash.
const demoNames = []
globalThis.window = { matchMedia: () => ({ matches: false }) }
const vite = await createServer({ root, server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error' })
try {
  const { default: Demo } = await vite.ssrLoadModule('/src/components/Demo.jsx')
  if (prefixed) {
    const checks = Object.keys((await import(`../src/engine/demos/ch${n}.js`)).default).sort()
    demoNames.push(...Object.keys((await vite.ssrLoadModule(`/src/components/demos/ch${n}.jsx`)).default).sort())
    if (checks.join() !== demoNames.join() || checks.some((k) => !k.startsWith(`ch${n}_`))) problems.push(`demo names must start with ch${n}_ and match in both files: ${checks} / ${demoNames}`)
  }
  for (const s of steps.filter((x) => x.demo)) {
    const html = renderToStaticMarkup(createElement(Demo, { demo: s.demo, onDone: () => {} }))
    if (!html || /NaN|undefined|\[object/.test(html)) problems.push(`demo "${s.title}" (${s.demo.type}) renders nothing or NaN/undefined`)
  }
} catch (e) {
  problems.push(`demo render failed: ${e.message}`)
} finally {
  await vite.close()
}

const questions = steps.filter((s) => s.type !== 'concept').length
console.log(`ch${n}: ${lessons.length} lessons, ${steps.filter((s) => s.demo).length} demos, ${questions} questions`)
console.log(problems.length ? problems.map((p) => '✗ ' + p).join('\n') : 'ok')
process.exit(problems.length ? 1 : 0)
