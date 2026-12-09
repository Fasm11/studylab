import { useMemo, useState } from 'react'
import CodeView from './CodeView'
import Rich from './Rich'
import Demo from './Demo'
import { ansLabel, gradeFill, gradeOutput, sameAns, shuffle, toAns } from '../engine/grade'
import { useLabels } from '../engine/labels'

// Every step gets: q, typed (exam mode), result (null | {ok}), onSubmit(ok, detail)

export function Concept({ q, onNext }) {
  const t = useLabels()
  const [ready, setReady] = useState(!q.demo)
  return (
    <div className="card">
      <h2>{q.title}</h2>
      {q.body.map((p, i) => (
        <p key={i}>
          <Rich text={p} />
        </p>
      ))}
      {q.code && <CodeView code={q.code.text} lang={q.code.lang} />}
      {q.img && <img className="slide" src={q.img.src} alt={q.img.alt} />}
      {q.demo && <Demo demo={q.demo} onDone={() => setReady(true)} />}
      <div className="bar">
        <button className="btn primary" disabled={!ready} onClick={onNext}>
          {ready ? t('gotIt') : t('tryAbove')}
        </button>
      </div>
    </div>
  )
}

function Prompt({ q }) {
  const t = useLabels()
  return (
    <>
      <div className="kind">{t(KIND[q.type])}</div>
      <h2>
        <Rich text={q.prompt} />
      </h2>
    </>
  )
}
const KIND = { mcq: 'kindMcq', output: 'kindOutput', fill_blank: 'kindFill', find_error: 'kindError' }

function Check({ disabled, onClick }) {
  const t = useLabels()
  return (
    <div className="bar">
      <button className="btn primary" disabled={disabled} onClick={onClick}>
        {t('check')}
      </button>
    </div>
  )
}

function optClass(result, isPicked, isRight) {
  if (!result) return isPicked ? 'opt picked' : 'opt'
  if (isRight) return 'opt good'
  return isPicked ? 'opt bad' : 'opt dim'
}

export function Mcq({ q, result, onSubmit, letters }) {
  // A pack can keep the printed order of the choices (and label them) by giving `options`.
  const opts = useMemo(() => q.options || shuffle([q.answer, ...q.wrong]), [q.id])
  const [pick, setPick] = useState(null)
  return (
    <div className="card">
      <Prompt q={q} />
      {q.code && <CodeView code={q.code.text} lang={q.code.lang} />}
      {q.img && <img className="slide" src={q.img.src} alt={q.img.alt} />}
      <div className="opts">
        {opts.map((o, k) => (
          <button key={o} className={optClass(result, pick === o, o === q.answer)} disabled={!!result} onClick={() => setPick(o)}>
            {q.options && letters && <b className="letter">{letters[k]}</b>}
            <Rich text={o} />
          </button>
        ))}
      </div>
      {!result && <Check disabled={pick === null} onClick={() => onSubmit(pick === q.answer)} />}
    </div>
  )
}

export function Output({ q, typed, result, onSubmit }) {
  const right = toAns(q.answer)
  const opts = useMemo(() => shuffle([right, ...q.wrong.map(toAns)]), [q.id])
  const [pick, setPick] = useState(null)
  const [text, setText] = useState('')
  const given = typed ? pick || (text.trim() ? { kind: 'stdout', text } : null) : pick
  return (
    <div className="card">
      <Prompt q={q} />
      <CodeView code={q.code.text} lang={q.code.lang} />
      {typed ? (
        <>
          <textarea
            className="typebox"
            rows={3}
            placeholder="Type the exact output (one line per line)…"
            value={text}
            disabled={!!result}
            onChange={(e) => {
              setText(e.target.value)
              setPick(null)
            }}
          />
          <div className="row">
            {['compile', 'runtime'].map((k) => (
              <button
                key={k}
                className={'chip' + (pick?.kind === k ? ' picked' : '')}
                disabled={!!result}
                onClick={() => {
                  setPick({ kind: k })
                  setText('')
                }}
              >
                {k === 'compile' ? 'Compile error' : 'Runtime error'}
              </button>
            ))}
          </div>
        </>
      ) : (
        <div className="opts">
          {opts.map((o, i) => (
            <button key={i} className={optClass(result, pick && sameAns(pick, o), sameAns(o, right)) + ' mono'} disabled={!!result} onClick={() => setPick(o)}>
              {ansLabel(o)}
            </button>
          ))}
        </div>
      )}
      {!result && <Check disabled={!given} onClick={() => onSubmit(gradeOutput(q, given))} />}
    </div>
  )
}

export function Fill({ q, typed, result, onSubmit }) {
  const pool = useMemo(() => shuffle([...q.blanks.map((b) => b.answer), ...(q.chips || [])]), [q.id])
  const [vals, setVals] = useState(() => q.blanks.map(() => ''))
  const [active, setActive] = useState(0)
  const set = (i, v) => setVals((a) => a.map((x, j) => (j === i ? v : x)))
  // Two blanks can share an answer, so a chip is used up only as many times as its word is placed.
  const isUsed = (c, k) => vals.filter((v) => v === c).length > pool.slice(0, k).filter((x) => x === c).length
  const done = vals.every((v) => v.trim())

  const blank = (i) =>
    typed ? (
      <input
        className="blank typed"
        style={{ width: Math.max(4, q.blanks[i].answer.length + 2) + 'ch' }}
        value={vals[i]}
        disabled={!!result}
        onChange={(e) => set(i, e.target.value)}
      />
    ) : (
      <button
        className={'blank' + (active === i && !result ? ' active' : '') + (result ? (q.blanks[i].answer === vals[i] || (q.blanks[i].alt || []).includes(vals[i]) ? ' good' : ' bad') : '')}
        disabled={!!result}
        onClick={() => (vals[i] ? set(i, '') : setActive(i))}
      >
        {vals[i] || '    '}
      </button>
    )

  const place = (chip) => {
    const target = vals[active] ? vals.findIndex((v) => !v) : active
    if (target < 0) return
    set(target, chip)
    const next = vals.findIndex((v, j) => j !== target && !v)
    if (next >= 0) setActive(next)
  }

  return (
    <div className="card">
      <Prompt q={q} />
      <CodeView code={q.code.text} lang={q.code.lang} renderBlank={blank} />
      {!typed && (
        <div className="row">
          {pool.map((c, k) => (
            <button key={k} className="chip mono" disabled={!!result || isUsed(c, k)} onClick={() => place(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      {result && !result.ok && (
        <p className="answerline">
          Answer: {q.blanks.map((b, i) => <code key={i}>{b.answer}</code>)}
        </p>
      )}
      {!result && <Check disabled={!done} onClick={() => onSubmit(gradeFill(q, vals))} />}
    </div>
  )
}

export function FindError({ q, result, onSubmit }) {
  const reasons = useMemo(() => shuffle([q.reason, ...q.wrong]), [q.id])
  const [line, setLine] = useState(null)
  const [why, setWhy] = useState(null)
  const lineOk = line !== null && q.errorLines.includes(line)
  return (
    <div className="card">
      <Prompt q={q} />
      <p className="hint">Tap the wrong line, then pick the reason.</p>
      <CodeView
        code={q.code.text}
        lang={q.code.lang}
        onLine={result ? undefined : setLine}
        selected={result ? [] : line ? [line] : []}
        wrong={result && !lineOk && line ? [line] : []}
        right={result ? q.errorLines : []}
      />
      <div className="opts">
        {reasons.map((o) => (
          <button key={o} className={optClass(result, why === o, o === q.reason)} disabled={!!result} onClick={() => setWhy(o)}>
            <Rich text={o} />
          </button>
        ))}
      </div>
      {!result && <Check disabled={line === null || why === null} onClick={() => onSubmit(lineOk && why === q.reason)} />}
    </div>
  )
}

export const STEP = { mcq: Mcq, output: Output, fill_blank: Fill, find_error: FindError }
