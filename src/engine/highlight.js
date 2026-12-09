// Tiny tokenizer. Pick a language by `lang`; unknown languages fall back to plain text.
const C_LIKE = {
  line: '//',
  keywords: new Set(
    'abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for if implements import instanceof int interface long new package private protected public return short static super switch this throw throws try void volatile while null true false var'.split(' '),
  ),
}
const LANGS = { java: C_LIKE }

const RULES = [
  ['com', /^\/\/.*|^\/\*.*?\*\//],
  ['str', /^"(?:\\.|[^"\\])*"|^'(?:\\.|[^'\\])*'/],
  ['ann', /^@\w+/],
  ['num', /^\d[\d_.]*[LlFfDd]?/],
  ['word', /^[A-Za-z_$][\w$]*/],
  ['sp', /^\s+/],
  ['op', /^[\s\S]/],
]

export function tokenizeLine(lang, line) {
  const L = LANGS[lang]
  if (!L) return [{ cls: '', text: line }]
  const out = []
  let rest = line
  while (rest) {
    for (const [kind, re] of RULES) {
      const m = re.exec(rest)
      if (!m) continue
      let cls = ''
      if (kind === 'word') cls = L.keywords.has(m[0]) ? 'kw' : /^[A-Z]/.test(m[0]) ? 'ty' : ''
      else if (kind !== 'sp' && kind !== 'op') cls = kind
      out.push({ cls, text: m[0] })
      rest = rest.slice(m[0].length)
      break
    }
  }
  return out
}
