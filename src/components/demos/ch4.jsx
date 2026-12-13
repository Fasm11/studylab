import { useState } from 'react'
import Rich from '../Rich'
import { DICE_EVENTS } from '../../engine/demos/ch4.js'
import './ch4.css'

// Chapter 4 demos.
//   ch4_longrun: simulate a chance process and watch the running mean settle down
//   ch4_dist:    pick values of a discrete random variable, with its mean and standard deviation
//   ch4_density: probability as area under a uniform or Normal density curve
//   ch4_dice:    events on the 36 outcomes of two dice, with "or", "and" and "given"
//   ch4_tree:    tree diagram and Bayes's rule for a screening test

const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fmt = (x, places = 2) => String(Math.round(x * 10 ** places) / 10 ** places)
const Note = ({ text }) => (
  <div className="note">
    <Rich text={text} />
  </div>
)
const Var = ({ k, v }) => (
  <span className="var">
    <b>{k}</b> = {v}
  </span>
)
const Slider = ({ label, value, min, max, step = 1, set }) => (
  <label>
    {label}
    <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
  </label>
)

export const meanOf = (values, probs) => values.reduce((s, v, i) => s + v * probs[i], 0)
export const varianceOf = (values, probs) => {
  const m = meanOf(values, probs)
  return values.reduce((s, v, i) => s + (v - m) ** 2 * probs[i], 0)
}

function draw(values, probs) {
  let r = Math.random()
  for (let i = 0; i < values.length; i++) if ((r -= probs[i]) < 0) return values[i]
  // probabilities may add to a hair under 1
  return values[probs.findLastIndex((p) => p > 0)]
}

const EMPTY = { means: [], sum: 0, last: [] }

function LongRun({ demo, onDone }) {
  const [run, setRun] = useState(EMPTY)
  const [old, setOld] = useState(null)
  const W = plotWidth()
  const H = 190
  const lo = Math.min(...demo.values)
  const hi = Math.max(...demo.values)
  const mu = meanOf(demo.values, demo.probs)
  const n = run.means.length
  const x = (i) => 40 + (Math.log10(i) / Math.log10(demo.max)) * (W - 56)
  const y = (v) => H - ((v - lo) / (hi - lo || 1)) * (H - 10)
  // every trial at first, then about 100 points per tenfold, so long runs stay light
  const path = (means) => {
    let d = ''
    for (let i = 1; i <= means.length; i += Math.max(1, Math.floor(i / 50))) d += `${d ? 'L' : 'M'}${x(i).toFixed(1)} ${y(means[i - 1]).toFixed(1)}`
    return means.length ? d + `L${x(means.length).toFixed(1)} ${y(means[means.length - 1]).toFixed(1)}` : ''
  }
  const add = (k) => {
    const means = [...run.means]
    let { sum } = run
    const last = [...run.last]
    for (let i = 0; i < k && means.length < demo.max; i++) {
      const v = draw(demo.values, demo.probs)
      sum += v
      means.push(sum / (means.length + 1))
      last.push(v)
    }
    setRun({ means, sum, last: last.slice(-12) })
    onDone()
  }
  const ticks = [1, 10, 100, 1000, 10000].filter((t) => t <= demo.max)
  return (
    <>
      <svg className="plot ch4-run" viewBox={`0 0 ${W} ${H + 26}`} role="img" aria-label={`Running ${demo.name} over ${n} trials`}>
        <line className="axis" x1={40} x2={W - 16} y1={H} y2={H} />
        {ticks.map((t) => (
          <g key={t} className="tick">
            <line x1={x(t)} x2={x(t)} y1={H} y2={H + 5} />
            <text x={x(t)} y={H + 18}>
              {t}
            </text>
          </g>
        ))}
        {[lo, hi].map((v) => (
          <text key={v} className="mute" x={20} y={y(v) + 4}>
            {v}
          </text>
        ))}
        <line className="ch4-mu" x1={40} x2={W - 16} y1={y(mu)} y2={y(mu)} />
        <text className="mute" x={20} y={y(mu) + 4}>
          {fmt(mu, 3)}
        </text>
        {old && <path className="ch4-old" d={path(old)} />}
        <path className="ch4-path" d={path(run.means)} />
      </svg>
      <div className="row">
        {[1, 10, 100, 1000].map((k) => (
          <button key={k} className="tab" disabled={n >= demo.max} onClick={() => add(k)}>
            +{k}
          </button>
        ))}
        <button
          className="tab"
          disabled={!n}
          onClick={() => {
            setOld(run.means)
            setRun(EMPTY)
          }}
        >
          New run
        </button>
      </div>
      <p className="hint">{n ? `Latest outcomes: ${run.last.join(' ')}` : 'No trials yet.'}</p>
      <div className="vars" aria-live="polite">
        <Var k="trials" v={n} />
        <Var k={demo.name} v={n ? fmt(run.means[n - 1], 3) : '–'} />
        <Var k="long-run value" v={fmt(mu, 3)} />
      </div>
      <Note text={demo.note} />
    </>
  )
}

function Dist({ demo, onDone }) {
  const [picked, setPicked] = useState([])
  const { values, probs } = demo
  const W = plotWidth()
  const H = 170
  const first = values[0]
  const slot = (W - 20) / (values[values.length - 1] - first + 1)
  const x = (v) => 10 + (v - first + 0.5) * slot
  const top = Math.max(...probs)
  const mu = meanOf(values, probs)
  const variance = varianceOf(values, probs)
  const chosen = values.map((v, i) => i).filter((i) => picked.includes(i))
  const total = chosen.reduce((s, i) => s + probs[i], 0)
  const short = (p) => fmt(p, 3).replace(/^0\./, '.')
  const toggle = (i) => {
    setPicked((s) => (s.includes(i) ? s.filter((j) => j !== i) : [...s, i]))
    onDone()
  }
  return (
    <>
      <svg className="plot" viewBox={`0 0 ${W} ${H + 40}`} role="group" aria-label="Probability histogram. Choose bars to build an event.">
        {values.map((v, i) => {
          const h = (probs[i] / top) * (H - 24)
          return (
            <g
              key={v}
              className={'ch4-bar' + (picked.includes(i) ? ' on' : '')}
              role="button"
              tabIndex={0}
              aria-pressed={picked.includes(i)}
              aria-label={`X = ${v}, probability ${fmt(probs[i], 3)}`}
              onClick={() => toggle(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  toggle(i)
                }
              }}
            >
              <rect className="ch4-hit" x={x(v) - slot / 2} width={slot} y={0} height={H + 24} />
              <rect className="ch4-col" x={x(v) - slot / 2} width={slot} y={H - h} height={h} />
              <text x={x(v)} y={H - h - 5}>
                {short(probs[i])}
              </text>
              <text className="mute" x={x(v)} y={H + 17}>
                {v}
              </text>
            </g>
          )
        })}
        <line className="axis" x1={10} x2={W - 10} y1={H} y2={H} />
        <path className="ch4-fulcrum" d={`M${x(mu)} ${H + 22}l-8 14h16z`} />
      </svg>
      <p className="hint" aria-live="polite">
        {chosen.length ? `P(X is ${chosen.map((i) => values[i]).join(' or ')}) = ${chosen.map((i) => fmt(probs[i], 3)).join(' + ')} = ${fmt(total, 3)}` : 'Choose bars to add up the probability of an event.'}
      </p>
      <div className="vars">
        <Var k="mean μ (▲)" v={fmt(mu, 3)} />
        <Var k="variance σ²" v={fmt(variance, 3)} />
        <Var k="σ" v={fmt(Math.sqrt(variance), 3)} />
      </div>
      <Note text={demo.note} />
      <button className="link" onClick={() => setPicked([])}>
        Clear
      </button>
    </>
  )
}

// Standard Normal cumulative probability (Abramowitz and Stegun 7.1.26, error below 1e-7).
export function phi(z) {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2))
  const poly = t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))))
  const erf = 1 - poly * Math.exp(-(z * z) / 2)
  return z >= 0 ? (1 + erf) / 2 : (1 - erf) / 2
}

function Density({ demo, onDone }) {
  const [from, setFrom] = useState(demo.from)
  const [to, setTo] = useState(demo.to)
  const normal = demo.shape === 'normal'
  const { mean, sd } = demo
  const min = normal ? mean - 4 * sd : 0
  const max = normal ? mean + 4 * sd : 1
  const step = normal ? sd / 5 : 0.05
  const a = Math.min(from, to)
  const b = Math.max(from, to)
  const W = plotWidth()
  const H = 160
  const x = (v) => 20 + ((v - min) / (max - min)) * (W - 40)
  const y = (v) => H - (normal ? Math.exp(-(((v - mean) / sd) ** 2) / 2) : 1) * (H - 20)
  const curve = (l, r) => Array.from({ length: 81 }, (_, i) => l + ((r - l) * i) / 80).map((v) => `L${x(v).toFixed(1)} ${y(v).toFixed(1)}`).join('')
  const region = (l, r) => `M${x(l)} ${H}${curve(l, r)}L${x(r)} ${H}Z`
  const z = (v) => (v - mean) / sd
  const p = normal ? phi(z(b)) - phi(z(a)) : b - a
  const ticks = normal ? [-3, -2, -1, 0, 1, 2, 3].map((k) => mean + k * sd) : [0, 0.25, 0.5, 0.75, 1]
  const move = (set) => (v) => {
    set(Math.round(v * 1e6) / 1e6)
    onDone()
  }
  return (
    <>
      <svg className="plot" viewBox={`0 0 ${W} ${H + 26}`} role="img" aria-label={`Area from ${fmt(a)} to ${fmt(b)} is ${fmt(p, 4)}`}>
        <path className="ch4-area" d={region(a, b)} />
        <path className="ch4-curve" d={region(min, max)} />
        <line className="axis" x1={12} x2={W - 12} y1={H} y2={H} />
        {ticks.map((v) => (
          <g key={v} className="tick">
            <line x1={x(v)} x2={x(v)} y1={H} y2={H + 5} />
            <text x={x(v)} y={H + 18}>
              {fmt(v)}
            </text>
          </g>
        ))}
        {!normal && (
          <text className="mute" x={W / 2} y={14}>
            height = 1
          </text>
        )}
      </svg>
      <div className="sliders">
        <Slider label={`Lower end = ${fmt(a)}`} value={from} min={min} max={max} step={step} set={move(setFrom)} />
        <Slider label={`Upper end = ${fmt(to < from ? from : to)}`} value={to} min={min} max={max} step={step} set={move(setTo)} />
      </div>
      <div className="vars" aria-live="polite">
        {normal && <Var k="z-scores" v={`${fmt(z(a))} and ${fmt(z(b))}`} />}
        <Var k={`P(${fmt(a)} ≤ X ≤ ${fmt(b)})`} v={p.toFixed(4)} />
      </div>
      <Note text={demo.note} />
    </>
  )
}

const FACES = [1, 2, 3, 4, 5, 6]

export function diceCounts(a, b) {
  const all = FACES.flatMap((i) => FACES.map((j) => [i, j]))
  const inA = all.map(([i, j]) => DICE_EVENTS[a][1](i, j))
  const inB = all.map(([i, j]) => Boolean(b) && DICE_EVENTS[b][1](i, j))
  const count = (f) => all.filter((_, k) => f(k)).length
  return { inA, inB, a: count((k) => inA[k]), b: count((k) => inB[k]), both: count((k) => inA[k] && inB[k]) }
}

function Dice({ demo, onDone }) {
  const [a, setA] = useState(demo.a)
  const [b, setB] = useState(demo.b)
  const two = demo.b !== undefined
  const n = diceCounts(a, b)
  const either = n.a + n.b - n.both
  const pick = (label, value, set) => (
    <label className="ch4-pick">
      {label}
      <select
        value={value}
        onChange={(e) => {
          set(e.target.value)
          onDone()
        }}
      >
        {Object.entries(DICE_EVENTS).map(([k, [name]]) => (
          <option key={k} value={k}>
            {name}
          </option>
        ))}
      </select>
    </label>
  )
  return (
    <>
      <div className="row">
        {pick(two ? 'Event A' : 'Event', a, setA)}
        {two && pick('Event B', b, setB)}
      </div>
      <div className="ch4-grid" role="img" aria-label={`36 outcomes of two dice. ${n.a} are in ${two ? 'A' : 'the event'}${two ? `, ${n.b} in B, ${n.both} in both` : ''}.`}>
        {n.inA.map((inA, k) => (
          <span key={k} className={inA ? (n.inB[k] ? 'both' : 'a') : n.inB[k] ? 'b' : ''}>
            {Math.floor(k / 6) + 1},{(k % 6) + 1}
          </span>
        ))}
      </div>
      {two ? (
        <>
          <p className="ch4-key">
            <span className="a">A only</span> <span className="b">B only</span> <span className="both">A and B</span>
          </p>
          <div className="vars" aria-live="polite">
            <Var k="P(A)" v={`${n.a}/36`} />
            <Var k="P(B)" v={`${n.b}/36`} />
            <Var k="P(A and B)" v={`${n.both}/36`} />
            <Var k="P(A or B)" v={`${n.a}/36 + ${n.b}/36 − ${n.both}/36 = ${either}/36`} />
            <Var k="P(A | B)" v={`${n.both}/${n.b} = ${fmt(n.both / n.b, 3)}`} />
          </div>
          <p className="hint">
            {n.both === 0 ? 'A and B are disjoint.' : 'A and B are not disjoint.'} {n.both * 36 === n.a * n.b ? 'They are independent: P(A and B) = P(A)P(B).' : 'They are not independent: P(A and B) ≠ P(A)P(B).'}
          </p>
        </>
      ) : (
        <div className="vars" aria-live="polite">
          <Var k="P(event)" v={`${n.a}/36 = ${fmt(n.a / 36, 3)}`} />
          <Var k="P(not the event)" v={`${36 - n.a}/36 = ${fmt(1 - n.a / 36, 3)}`} />
        </div>
      )}
      <Note text={demo.note} />
    </>
  )
}

export function bayes(prior, sens, fp) {
  const hit = prior * sens
  const miss = prior - hit
  const alarm = (1 - prior) * fp
  const clear = 1 - prior - alarm
  return { hit, miss, alarm, clear, positive: hit + alarm, posterior: hit / (hit + alarm) }
}

function Tree({ demo, onDone }) {
  const [at, setAt] = useState(0)
  const [sens, setSens] = useState(demo.sens)
  const [fp, setFp] = useState(demo.fp)
  const prior = demo.priors[at]
  const r = bayes(prior, sens, fp)
  const [yes, no, pos, neg] = demo.names
  const move = (set) => (v) => {
    set(v)
    onDone()
  }
  const W = plotWidth()
  const mid = W * 0.34
  const leaf = W * 0.64
  const pct = (p) => `${Number((p * 100).toPrecision(3))}%`
  const branch = (x1, y1, x2, y2, label) => (
    <>
      <line className="axis" x1={x1} y1={y1} x2={x2} y2={y2} />
      <text className="ch4-halo" x={(x1 + x2) / 2} y={(y1 + y2) / 2 + 4}>
        {label}
      </text>
    </>
  )
  const node = (y, chance, miss, label) => (
    <>
      {branch(10, 110, mid - 4, y, fmt(chance, 4))}
      <text className="ch4-halo" x={mid + 22} y={y + 4}>
        {label}
      </text>
      {branch(mid + 48, y, leaf, y - 30, fmt(1 - miss, 4))}
      {branch(mid + 48, y, leaf, y + 30, fmt(miss, 4))}
    </>
  )
  const end = (y, label, p, on) => (
    <text className={'ch4-leaf' + (on ? ' on' : '')} x={leaf + 6} y={y + 4}>
      {label}: {fmt(p, 5)}
    </text>
  )
  return (
    <>
      <svg className="plot" viewBox={`0 0 ${W} 220`} role="img" aria-label={`Tree diagram. ${yes} and ${pos}: ${fmt(r.hit, 5)}. ${no} and ${pos}: ${fmt(r.alarm, 5)}.`}>
        {node(50, prior, 1 - sens, yes)}
        {node(170, 1 - prior, 1 - fp, no)}
        {end(20, pos, r.hit, true)}
        {end(80, neg, r.miss)}
        {end(140, pos, r.alarm, true)}
        {end(200, neg, r.clear)}
      </svg>
      <div className="sliders">
        <Slider label={`P(${yes}) = ${prior}`} value={at} min={0} max={demo.priors.length - 1} set={move(setAt)} />
        <Slider label={`P(${pos} | ${yes}) = ${sens}`} value={sens} min={0.5} max={1} step={0.01} set={move(setSens)} />
        <Slider label={`P(${pos} | ${no}) = ${fp}`} value={fp} min={0} max={0.5} step={0.01} set={move(setFp)} />
      </div>
      <div className="vars" aria-live="polite">
        <Var k={`P(${pos})`} v={pct(r.positive)} />
        <Var k={`P(${yes} | ${pos})`} v={pct(r.posterior)} />
      </div>
      <p className="hint">
        Out of 100,000 cases, about {Math.round(r.positive * 1e5)} test {pos.toLowerCase()}, and {Math.round(r.hit * 1e5)} of those really are in the “{yes}” group.
      </p>
      <Note text={demo.note} />
    </>
  )
}

export default { ch4_longrun: LongRun, ch4_dist: Dist, ch4_density: Density, ch4_dice: Dice, ch4_tree: Tree }
