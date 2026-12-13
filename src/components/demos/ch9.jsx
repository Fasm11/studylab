import { useState } from 'react'
import Rich from '../Rich'
import { chiCritical, chiDensity, chiTail, drawSample, fitTest, tableTest } from '../../engine/demos/ch9.js'
import './ch9.css'

// Chapter 9 demos.
//   ch9_table: a two-way table with percents, expected counts and the chi-square test
//   ch9_fit:   goodness of fit, with editable counts and random samples drawn from the claim
//   ch9_chisq: the chi-square curve with the P-value shaded

const f2 = (x) => x.toFixed(2)
const fp = (p) => (p < 0.0005 ? '< 0.0005' : '= ' + p.toFixed(4))
const Note = ({ text }) => (
  <div className="note">
    <Rich text={text} />
  </div>
)
const Stat = ({ name, value }) => (
  <span className="var">
    <b>{name}</b> {value}
  </span>
)
const Tabs = ({ items, on, pick }) => (
  <div className="tabs">
    {items.map((label, i) => (
      <button key={i} className={'tab' + (on === i ? ' on' : '')} aria-pressed={on === i} onClick={() => pick(i)}>
        {label}
      </button>
    ))}
  </div>
)

const VIEWS = ['Observed', 'Row %', 'Column %', 'Expected', '(O − E)² / E']

function Table({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [view, setView] = useState(0)
  const [cell, setCell] = useState([0, 0])
  const [counts, setCounts] = useState(demo.sets[0].counts)
  const set = demo.sets[pick]
  const t = tableTest(counts)
  const [i, j] = cell
  const o = counts[i][j]
  const value = (a, b) =>
    [counts[a][b], `${((counts[a][b] / t.rows[a]) * 100).toFixed(1)}%`, `${((counts[a][b] / t.cols[b]) * 100).toFixed(1)}%`, f2(t.expected[a][b]), f2(t.parts[a][b])][view]
  const change = (d) => {
    const next = counts.map((r, a) => r.map((v, b) => (a === i && b === j ? Math.min(10000, Math.max(0, v + d)) : v)))
    // Keep every row and column non-empty, or an expected count would be 0.
    if (next[i].every((v) => !v) || next.every((r) => !r[j])) return
    setCounts(next)
    onDone()
  }
  const open = (k) => {
    setPick(k)
    setCounts(demo.sets[k].counts)
    setCell([0, 0])
    onDone()
  }
  // Totals only make sense next to counts.
  const totals = view === 0 || view === 3

  return (
    <>
      {demo.sets.length > 1 && <Tabs items={demo.sets.map((s) => s.label)} on={pick} pick={open} />}
      <Tabs
        items={VIEWS}
        on={view}
        pick={(v) => {
          setView(v)
          onDone()
        }}
      />
      <div className="ch9-scroll">
        <table className="ch9-table">
          <thead>
            <tr>
              <td />
              {set.cols.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
              {totals && <th scope="col">Total</th>}
            </tr>
          </thead>
          <tbody>
            {set.rows.map((r, a) => (
              <tr key={r}>
                <th scope="row">{r}</th>
                {set.cols.map((c, b) => (
                  <td key={c}>
                    <button
                      className={a === i && b === j ? 'on' : ''}
                      aria-pressed={a === i && b === j}
                      aria-label={`${r}, ${c}: ${value(a, b)}`}
                      onClick={() => {
                        setCell([a, b])
                        onDone()
                      }}
                    >
                      {value(a, b)}
                    </button>
                  </td>
                ))}
                {totals && <td className="sum">{t.rows[a]}</td>}
              </tr>
            ))}
            {totals && (
              <tr>
                <th scope="row">Total</th>
                {t.cols.map((v, b) => (
                  <td key={b} className="sum">
                    {v}
                  </td>
                ))}
                <td className="sum">{t.n}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="ch9-cell" aria-live="polite">
        <p>
          <b>
            {set.rows[i]} / {set.cols[j]}
          </b>
          : expected = {t.rows[i]} × {t.cols[j]} / {t.n} = {f2(t.expected[i][j])}; part of χ² = ({o} − {f2(t.expected[i][j])})² / {f2(t.expected[i][j])} = {f2(t.parts[i][j])}
        </p>
        <div className="ch9-buttons">
          <span>Observed count {o}:</span>
          {[-10, -1, 1, 10].map((d) => (
            <button key={d} className="tab" aria-label={`${d < 0 ? 'Remove' : 'Add'} ${Math.abs(d)}`} onClick={() => change(d)}>
              {d > 0 ? `+${d}` : `−${-d}`}
            </button>
          ))}
        </div>
      </div>
      <div className="vars" aria-live="polite">
        <Stat name="χ²" value={'= ' + f2(t.chi)} />
        <Stat name="df" value={'= ' + t.df} />
        <Stat name="P" value={fp(t.p)} />
        <Stat name="smallest expected" value={f2(t.smallest)} />
        <Stat name="average expected" value={f2(t.average)} />
      </div>
      <p className="hint">{t.ok ? 'The expected counts are large enough for the chi-square test.' : 'Warning: the expected counts are too small to trust the chi-square P-value.'}</p>
      <Note text={set.note} />
      <button className="link" onClick={() => setCounts(set.counts)}>
        Reset counts
      </button>
    </>
  )
}

function Fit({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [counts, setCounts] = useState(demo.sets[0].counts)
  const [sim, setSim] = useState({ drawn: 0, extreme: 0 })
  const set = demo.sets[pick]
  const t = fitTest(counts, set.probs)
  const real = fitTest(set.counts, set.probs).chi
  const top = Math.max(...counts, ...t.expected)
  const show = (next) => {
    setCounts(next)
    onDone()
  }
  const change = (i, d) => {
    const next = counts.map((v, k) => (k === i ? v + d : v))
    const n = next.reduce((s, v) => s + v, 0)
    if (next[i] >= 0 && n > 0 && n <= 10000) show(next)
  }
  const draw = (times) => {
    const n = set.counts.reduce((s, v) => s + v, 0)
    let last
    let extreme = 0
    for (let k = 0; k < times; k++) {
      last = drawSample(n, set.probs)
      if (fitTest(last, set.probs).chi >= real - 1e-9) extreme++
    }
    setSim((s) => ({ drawn: s.drawn + times, extreme: s.extreme + extreme }))
    show(last)
  }
  const reset = (k) => {
    setPick(k)
    setSim({ drawn: 0, extreme: 0 })
    setCounts(demo.sets[k].counts)
  }
  return (
    <>
      {demo.sets.length > 1 && (
        <Tabs
          items={demo.sets.map((s) => s.label)}
          on={pick}
          pick={(k) => {
            reset(k)
            onDone()
          }}
        />
      )}
      <p className="hint">Solid bar: observed count. Dashed line: expected count under the claim.</p>
      {set.cats.map((c, i) => (
        <div key={c} className="ch9-row">
          <span className="ch9-name">{c}</span>
          <span className="ch9-track" aria-hidden="true">
            <i style={{ width: `${(counts[i] / top) * 100}%` }} />
            <u style={{ left: `${(t.expected[i] / top) * 100}%` }} />
          </span>
          <span className="ch9-step">
            <button className="tab" aria-label={`Remove one ${c}`} onClick={() => change(i, -1)}>
              −
            </button>
            <button className="tab" aria-label={`Add one ${c}`} onClick={() => change(i, 1)}>
              +
            </button>
          </span>
          <small>
            observed {counts[i]}, expected {f2(t.expected[i])}, part {f2(t.parts[i])}
          </small>
        </div>
      ))}
      <div className="vars" aria-live="polite">
        <Stat name="n" value={'= ' + t.n} />
        <Stat name="χ²" value={'= ' + f2(t.chi)} />
        <Stat name="df" value={'= ' + t.df} />
        <Stat name="P" value={fp(t.p)} />
      </div>
      {t.smallest < 5 && <p className="hint">Warning: an expected count is below 5, so the P-value is only rough.</p>}
      <div className="ch9-buttons">
        <button className="tab" onClick={() => draw(1)}>
          Draw 1 sample from the claim
        </button>
        <button className="tab" onClick={() => draw(100)}>
          Draw 100
        </button>
        <button className="tab" onClick={() => reset(pick)}>
          Back to the real data
        </button>
      </div>
      {sim.drawn > 0 && (
        <p aria-live="polite">
          Samples drawn: {sim.drawn}. With χ² at least {f2(real)} (the real data): {sim.extreme}, a proportion of {(sim.extreme / sim.drawn).toFixed(3)}.
        </p>
      )}
      <Note text={set.note} />
    </>
  )
}

function ChiSquare({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [df, setDf] = useState(demo.examples[0].df)
  const [x, setX] = useState(demo.examples[0].x)
  const W = window.matchMedia('(max-width: 500px)').matches ? 340 : 600
  const H = 190
  const crit = chiCritical(df)
  const p = chiTail(x, df)
  const max = Math.min(60, Math.ceil(Math.max(20, x * 1.2, crit * 1.3) / 5) * 5)
  // For 1 and 2 degrees of freedom the curve is highest at 0, so the top is cut off.
  const top = df < 3 ? 0.5 : chiDensity(df - 2, df) * 1.1
  const px = (v) => 20 + (v / max) * (W - 40)
  const py = (v) => H - (Math.min(v, top) / top) * (H - 20)
  const curve = (from) => {
    const pts = []
    for (let k = 0; k <= 200; k++) {
      const v = Math.max(from + ((max - from) * k) / 200, 0.01)
      pts.push(`${px(v).toFixed(1)},${py(chiDensity(v, df)).toFixed(1)}`)
    }
    return pts.join(' ')
  }
  const slider = (label, value, lo, hi, step, set) => (
    <label>
      {label} = {value}
      <input
        type="range"
        min={lo}
        max={hi}
        step={step}
        value={value}
        onChange={(e) => {
          set(Number(e.target.value))
          setPick(-1)
          onDone()
        }}
      />
    </label>
  )
  return (
    <>
      <Tabs
        items={demo.examples.map((e) => e.label)}
        on={pick}
        pick={(k) => {
          setPick(k)
          setDf(demo.examples[k].df)
          setX(demo.examples[k].x)
          onDone()
        }}
      />
      <svg className="plot" viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label={`Chi-square curve with ${df} degrees of freedom. The area to the right of ${x} is shaded.`}>
        <polygon className="ch9-area" points={`${px(x)},${H} ${curve(x)} ${px(max)},${H}`} />
        <polyline className="ch9-curve" points={curve(0)} />
        <g className="ch9-crit">
          <line x1={px(crit)} x2={px(crit)} y1={40} y2={H} />
          <text x={px(crit)} y={34}>
            5% cut: {f2(crit)}
          </text>
        </g>
        <line className="axis" x1={20} x2={W - 20} y1={H} y2={H} />
        {Array.from({ length: max / 5 + 1 }, (_, k) => k * 5).map((v) => (
          <text key={v} className="mute" x={px(v)} y={H + 18}>
            {v}
          </text>
        ))}
      </svg>
      <div className="sliders">
        {slider('Degrees of freedom', df, 1, 20, 1, setDf)}
        {slider('χ²', x, 0, 40, 0.01, setX)}
      </div>
      <div className="vars" aria-live="polite">
        <Stat name="P-value" value={fp(p)} />
        <Stat name="mean of the curve" value={'= ' + df} />
      </div>
      <div className="note">{p < 0.05 ? 'P is below 0.05: reject H₀ at the 5% level.' : 'P is 0.05 or more: do not reject H₀ at the 5% level.'}</div>
      <Note text={demo.note} />
    </>
  )
}

export default { ch9_table: Table, ch9_fit: Fit, ch9_chisq: ChiSquare }
