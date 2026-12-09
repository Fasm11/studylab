// Answers for "output" questions: 'compile' | 'runtime' | { stdout: '...' }
export const toAns = (x) =>
  x === 'compile' ? { kind: 'compile' } : x === 'runtime' ? { kind: 'runtime' } : { kind: 'stdout', text: x.stdout }

export const norm = (s) =>
  String(s).replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').trim()

export const ansLabel = (a) => (a.kind === 'compile' ? 'Compile error' : a.kind === 'runtime' ? 'Runtime error' : a.text)

export const sameAns = (a, b) => a.kind === b.kind && (a.kind !== 'stdout' || norm(a.text) === norm(b.text))

export const gradeOutput = (q, given) => sameAns(toAns(q.answer), given)

export const gradeFill = (q, given) => {
  // Capitals matter in code, not in prose answers.
  const same = q.code.lang === 'java' ? (s) => s : (s) => s.toLowerCase()
  return q.blanks.every((b, i) => [b.answer, ...(b.alt || [])].map(same).includes(same((given[i] ?? '').trim())))
}

// Stable-per-mount shuffle (Fisher-Yates)
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
