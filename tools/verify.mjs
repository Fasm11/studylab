// Checks every course pack in packs/: the pack format, then (for Java courses) compiles and runs
// every code question with the real JDK and compares the stored answer.
// Usage: node tools/verify.mjs [courseId] [questionId]
import { execFile, execFileSync } from 'node:child_process'
import { promisify } from 'node:util'
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { catalogProblem, courseProblem, normalize } from '../src/engine/pack.js'

const run = promisify(execFile)
const [onlyCourse, onlyQ] = process.argv.slice(2)

const javacPath = execFileSync(process.platform === 'win32' ? 'where' : 'which', ['javac']).toString().split(/\r?\n/)[0].trim()
const JAVAC = javacPath
const JAVA = join(dirname(javacPath), process.platform === 'win32' ? 'java.exe' : 'java')

const norm = (s) => String(s).replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim()

// Pick file name (public class wins) and main class (last class declared before `static void main`).
function plan(src) {
  const pub = /public\s+(?:final\s+|abstract\s+)?class\s+(\w+)/.exec(src)
  const mainAt = src.search(/static\s+void\s+main\s*\(/)
  let mainClass = 'Main'
  if (mainAt >= 0) {
    const re = /\b(?:class|interface|enum)\s+(\w+)/g
    let m
    // only top-level types count: a nested enum or class is not the one to run
    while ((m = re.exec(src)) && m.index < mainAt) {
      const before = src.slice(0, m.index)
      if (before.split('{').length === before.split('}').length) mainClass = m[1]
    }
  }
  return { file: (pub ? pub[1] : mainClass) + '.java', mainClass }
}

async function exec(src) {
  const dir = mkdtempSync(join(tmpdir(), 'lb-'))
  try {
    const { file, mainClass } = plan(src)
    writeFileSync(join(dir, file), src, 'utf8')
    try {
      await run(JAVAC, ['--release', '8', '-encoding', 'UTF-8', '-Xlint:none', '-d', dir, join(dir, file)], { timeout: 60000 })
    } catch (e) {
      return { stage: 'compile', err: String(e.stderr || e.message) }
    }
    try {
      const { stdout } = await run(JAVA, ['-Dfile.encoding=UTF-8', '-cp', dir, mainClass], { timeout: 20000 })
      return { stage: 'ok', out: stdout }
    } catch (e) {
      return { stage: 'runtime', out: String(e.stdout || ''), err: String(e.stderr || e.message) }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

const fillCode = (q) =>
  q.code.text.replace(/\{\{(\d+)\}\}/g, (_, n) => {
    const b = q.blanks[Number(n) - 1]
    if (!b) throw new Error(`marker {{${n}}} has no blank`)
    return b.answer
  })

const want = (a) => (a === 'compile' ? { kind: 'compile' } : a === 'runtime' ? { kind: 'runtime' } : { kind: 'stdout', text: a.stdout })

async function checkDemo(d) {
  const errs = []
  const check = async (code, expect, label) => {
    const r = await exec(code)
    if (expect === 'compile' || expect === 'runtime') {
      if (r.stage !== expect) errs.push(label + ': expected ' + expect + ' error, got ' + r.stage)
    } else if (expect !== null) {
      if (r.stage !== 'ok') errs.push(label + ': program ' + r.stage + ' error: ' + (r.err || '').split('\n')[0])
      else if (norm(r.out) !== norm(expect)) errs.push(label + ': output mismatch | real: ' + norm(r.out) + ' | stored: ' + norm(expect))
    } else if (r.stage === 'compile') errs.push(label + ': does not compile: ' + r.err.split('\n')[0])
  }
  if (d.type === 'trace') {
    const n = d.code.text.replace(/\n+$/, '').split('\n').length
    if (d.frames.some((f) => [].concat(f.line).some((l) => l < 1 || l > n))) errs.push('frame line out of range')
    await check(d.code.text, d.frames.map((f) => f.print).filter((p) => p != null).join('\n'), 'trace')
  } else if (d.type === 'toggle') {
    for (const o of d.options) {
      const m = /^Prints ([\s\S]+)$/.exec(o.result)
      const exp = /^Compile error/.test(o.result) ? 'compile' : /^Runtime error/.test(o.result) ? 'runtime' : m && !m[1].startsWith('something like') ? m[1] : null
      await check(o.code.text, exp, o.label)
    }
  } else errs.push('unknown demo type ' + d.type)
  return errs
}


async function checkQuestion(q) {
  if (q.type === 'demo') return checkDemo(q.demo)
  const errs = []
  if (!q.explain) errs.push('missing explain')
  if (q.type === 'mcq') {
    if (q.wrong.includes(q.answer)) errs.push('answer duplicated in wrong[]')
    if (q.code?.verify) {
      const r = await exec(q.code.text)
      if (r.stage === 'compile') errs.push('mcq code does not compile: ' + r.err.split('\n')[0])
    }
  } else if (q.type === 'output') {
    const w = want(q.answer)
    const r = await exec(q.code.text)
    if (w.kind === 'compile') {
      if (r.stage !== 'compile') errs.push(`expected compile error, got ${r.stage}`)
    } else if (w.kind === 'runtime') {
      if (r.stage !== 'runtime') errs.push(`expected runtime error, got ${r.stage}${r.stage === 'compile' ? ': ' + r.err.split('\n')[0] : ''}`)
    } else if (r.stage !== 'ok') {
      errs.push(`program ${r.stage} error: ${(r.err || '').split('\n').slice(0, 2).join(' | ')}`)
    } else if (norm(r.out) !== norm(w.text)) {
      errs.push(`output mismatch\n--- real ---\n${norm(r.out)}\n--- stored ---\n${norm(w.text)}`)
    }
    for (const x of q.wrong) {
      const o = want(x)
      if (o.kind === w.kind && (o.kind !== 'stdout' || norm(o.text) === norm(w.text))) errs.push('a wrong[] option equals the answer')
    }
  } else if (q.type === 'fill_blank') {
    const count = (q.code.text.match(/\{\{\d+\}\}/g) || []).length
    if (count !== q.blanks.length) errs.push(`${count} markers but ${q.blanks.length} blanks`)
    const r = await exec(fillCode(q))
    if (r.stage === 'compile') errs.push('filled code does not compile: ' + r.err.split('\n').slice(0, 2).join(' | '))
    else if (q.expect !== undefined && norm(r.out) !== norm(q.expect)) errs.push(`filled output mismatch\n--- real ---\n${norm(r.out)}\n--- expected ---\n${norm(q.expect)}`)
    for (const c of q.chips || []) if (q.blanks.some((b) => b.answer === c)) errs.push(`distractor "${c}" is also an answer`)
  } else if (q.type === 'find_error') {
    const lines = q.code.text.replace(/\n+$/, '').split('\n').length
    if (!q.errorLines?.length || q.errorLines.some((n) => n < 1 || n > lines)) errs.push('errorLines out of range')
    const fail = q.fail || 'compile'
    const bad = await exec(q.code.text)
    if (bad.stage !== fail) errs.push(`buggy code should fail at ${fail}, got ${bad.stage}`)
    if (!q.fixed) errs.push('missing fixed code')
    else {
      const ok = await exec(q.fixed)
      if (ok.stage !== 'ok') errs.push(`fixed code is still broken (${ok.stage}): ${(ok.err || '').split('\n')[0]}`)
    }
    if (q.wrong.includes(q.reason)) errs.push('reason duplicated in wrong[]')
  } else errs.push('unknown type ' + q.type)
  return errs
}

// Courses with `runnable: false` have nothing to compile, so only their shape is checked.
async function checkShape(q) {
  const errs = []
  const lineCount = (code) => code.text.replace(/\n+$/, '').split('\n').length
  if (q.type === 'demo') {
    const d = q.demo
    if (d.type === 'trace') {
      if (d.frames.some((f) => !f.note || [].concat(f.line).some((l) => l < 1 || l > lineCount(d.code)))) errs.push('bad trace frame')
    } else if (d.type === 'toggle') {
      if (d.options.some((o) => !o.label || !o.result || !o.note)) errs.push('bad toggle option')
    } // any other demo type was already checked by courseProblem
    return errs
  }
  if (!q.explain) errs.push('missing explain')
  const unique = (list) => new Set(list).size === list.length
  if (q.type === 'mcq') {
    if (!unique([q.answer, ...q.wrong])) errs.push('duplicate option')
    if (q.options && (q.options.length !== q.wrong.length + 1 || !q.options.includes(q.answer) || q.wrong.some((w) => !q.options.includes(w)))) errs.push('options do not match answer and wrong')
  } else if (q.type === 'fill_blank') {
    const marks = [...q.code.text.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1]))
    if (marks.length !== q.blanks.length || marks.some((n, i) => n !== i + 1)) errs.push('markers do not match blanks')
    const accepted = q.blanks.flatMap((b) => [b.answer, ...b.alt]).map((s) => s.toLowerCase())
    for (const c of q.chips) if (accepted.includes(c.toLowerCase())) errs.push(`distractor "${c}" is also an answer`)
  } else if (q.type === 'find_error') {
    if (!q.errorLines.length || q.errorLines.some((n) => n < 1 || n > lineCount(q.code))) errs.push('errorLines out of range')
    if (!unique([q.reason, ...q.wrong])) errs.push('duplicate reason')
  } else errs.push('type needs a runnable course: ' + q.type)
  return errs
}

// Every catalog folder is a separate publishing unit: packs/ (the main courses), kmc/ (the KMC course) and stat/ (Statistics).
let total = 0
let failed = 0
for (const folder of ['../packs/', '../kmc/', '../stat/']) {
const rootPath = new URL(folder, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')
const ids = readdirSync(rootPath).filter((d) => existsSync(join(rootPath, d, 'course.json')) && (!onlyCourse || d === onlyCourse))
const catalog = JSON.parse(readFileSync(join(rootPath, 'catalog.json'), 'utf8'))
const catalogBad = catalogProblem(catalog)
if (catalogBad) {
  console.log('✗ catalog.json: ' + catalogBad)
  failed++
}
for (const id of ids) {
  const raw = JSON.parse(readFileSync(join(rootPath, id, 'course.json'), 'utf8'))
  const packBad = courseProblem(raw) || (raw.id !== id && 'folder name and course id differ')
  const entry = catalog.courses.find((e) => e.id === id)
  if (packBad || !entry || entry.version !== raw.version || !existsSync(join(rootPath, entry.url))) {
    console.log(`✗ ${id}: ${packBad || 'catalog entry missing, wrong version or wrong url'}`)
    failed++
    continue
  }
  const course = normalize(raw)
  const seen = new Set()
  const jobs = []
  for (const l of course.lessons)
    for (const q of l.steps) {
      if (q.img && !existsSync(join(rootPath, id, q.img.src))) {
        console.log(`✗ ${course.id}/${l.id}: missing image ${q.img.src}`)
        failed++
      }
      if (q.type === 'concept') {
        if (q.demo) jobs.push([l, { type: 'demo', id: `demo:${q.title}`, demo: q.demo }])
        if (q.code?.verify) jobs.push([l, { ...q, type: 'mcq', id: `concept:${q.title}`, wrong: [], answer: 'x', explain: 'x', code: q.code }])
        continue
      }
      if (seen.has(q.id)) {
        console.log(`✗ ${course.id}/${q.id}: duplicate id`)
        failed++
      }
      seen.add(q.id)
      if (!onlyQ || q.id === onlyQ) jobs.push([l, q])
    }
  // modest concurrency
  const queue = [...jobs]
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      while (queue.length) {
        const [l, q] = queue.shift()
        total++
        let errs
        try {
          errs = await (course.runnable === false ? checkShape : checkQuestion)(q)
        } catch (e) {
          errs = [String(e.message)]
        }
        if (errs.length) {
          failed++
          console.log(`✗ ${course.id}/${l.id}/${q.id}\n    ${errs.join('\n    ')}`)
        }
      }
    }),
  )
  console.log(`${course.id}: ${jobs.length} checked`)
}
}
console.log(failed ? `\n${failed} problem(s) in ${total} checks` : `\nAll ${total} checks passed`)
process.exit(failed ? 1 : 0)
