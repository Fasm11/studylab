import { useEffect, useState } from 'react'
import CodeView from './CodeView'
import Rich from './Rich'
import { STAT_DEMOS } from './StatDemo'
import CHAPTER_DEMOS from './demos'

// Step-through: one line at a time, with variables and printed output.
// frames: [{ line, note, vars?: {name: value}, print?: 'text appended to output' }]
function Trace({ demo, onDone }) {
  const [i, setI] = useState(0)
  const last = demo.frames.length - 1
  const f = demo.frames[i]
  const out = demo.frames
    .slice(0, i + 1)
    .map((x) => x.print)
    .filter((p) => p != null)
  const vars = Object.entries(f.vars || {})
  useEffect(() => {
    if (i === last) onDone()
  }, [i])
  return (
    <div className="demo">
      <CodeView code={demo.code.text} lang={demo.code.lang} selected={[].concat(f.line)} />
      <div className="note">
        <Rich text={f.note} />
      </div>
      {vars.length > 0 && (
        <div className="vars">
          {vars.map(([k, v]) => (
            <span key={k} className="var">
              <b>{k}</b> = {String(v)}
            </span>
          ))}
        </div>
      )}
      {out.length > 0 && <pre className="console">{out.join('\n')}</pre>}
      <div className="stepper">
        <button className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>
          Back
        </button>
        <span>
          {i + 1} / {last + 1}
        </span>
        <button className="btn primary" disabled={i === last} onClick={() => setI(i + 1)}>
          Next line
        </button>
      </div>
    </div>
  )
}

// Compare versions: tap each one to see what happens.
// options: [{ label, code, result, bad?, note }]
function Toggle({ demo, onDone }) {
  const [pick, setPick] = useState(null)
  const [seen, setSeen] = useState([])
  const o = pick == null ? null : demo.options[pick]
  const choose = (n) => {
    setPick(n)
    const s = seen.includes(n) ? seen : [...seen, n]
    setSeen(s)
    if (s.length === demo.options.length) onDone()
  }
  return (
    <div className="demo">
      <div className="tabs">
        {demo.options.map((x, n) => (
          <button key={n} className={'tab' + (pick === n ? ' on' : '')} onClick={() => choose(n)}>
            {x.label}
          </button>
        ))}
      </div>
      {o ? (
        <>
          <CodeView code={o.code.text} lang={o.code.lang} />
          <div className={'result ' + (o.bad ? 'bad' : 'good')}>{o.result}</div>
          <div className="note">
            <Rich text={o.note} />
          </div>
        </>
      ) : (
        <div className="note">Tap each version to see what happens.</div>
      )}
    </div>
  )
}

export default function Demo({ demo, onDone }) {
  if (demo.type === 'trace') return <Trace demo={demo} onDone={onDone} />
  if (demo.type === 'toggle') return <Toggle demo={demo} onDone={onDone} />
  const Stat = STAT_DEMOS[demo.type] || CHAPTER_DEMOS[demo.type]
  if (Stat)
    return (
      <div className="demo">
        <Stat demo={demo} onDone={onDone} />
      </div>
    )
  return null
}
