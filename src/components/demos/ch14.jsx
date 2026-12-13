import { useState } from 'react'
import Rich from '../Rich'
import { density, invPhi, round2, tableA } from '../../engine/demos/ch14.js'
import { bins, mean, sd } from '../../engine/stats'
import './ch14.css'

// Chapter 1.4 demos.
//   ch14_normal:   a Normal curve. view "shape" (move μ and σ), "rule" (68-95-99.7),
//                  "area" (shade and read Table A) or "inverse" (area → value)
//   ch14_balance:  cut a density curve: equal areas (median) and balance point (mean)
//   ch14_quantile: a histogram and its Normal quantile plot

const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fmt = (x) => String(Math.round(x * 100) / 100)

const Note = ({ text }) => (
  <div className="note">
    <Rich text={text} />
  </div>
)

const Vars = ({ items }) => (
  <div className="vars" aria-live="polite">
    {items.map(([k, v]) => (
      <span key={k} className="var">
        <b>{k}</b> = {v}
      </span>
    ))}
  </div>
)

const Tabs = ({ items, on, pick }) => (
  <div className="tabs">
    {items.map(([key, label]) => (
      <button key={key} className={'tab' + (on === key ? ' on' : '')} aria-pressed={on === key} onClick={() => pick(key)}>
        {label}
      </button>
    ))}
  </div>
)

const Slider = ({ label, value, onChange, ...range }) => (
  <label>
    {label}
    <input type="range" {...range} value={value} onChange={(e) => onChange(Number(e.target.value))} />
  </label>
)

// SVG path of f between two x values; closed down to the axis when shading.
function curve(f, from, to, x, y, closed) {
  const pts = Array.from({ length: 121 }, (_, i) => from + ((to - from) * i) / 120)
  const line = pts.map((v, i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)} ${y(f(v)).toFixed(1)}`).join('')
  return closed ? `${line}L${x(to).toFixed(1)} ${y(0)}L${x(from).toFixed(1)} ${y(0)}Z` : line
}

const H = 170

function Normal({ demo, onDone }) {
  const W = plotWidth()
  const { view } = demo
  const shape = view === 'shape'
  const [mu, setMu] = useState(demo.mu)
  const [s, setS] = useState(demo.sd)
  const [k, setK] = useState(1)
  const [mode, setMode] = useState(view === 'inverse' ? 'bottom' : demo.modes?.[0])
  const [a, setA] = useState(demo.a)
  const [b, setB] = useState(demo.b)
  const [p, setP] = useState(demo.p)
  const act = (set) => (v) => {
    set(v)
    onDone()
  }

  const half = (shape ? 8 : 4) * demo.sd
  const lo = demo.mu - half
  const hi = demo.mu + half
  const x = (v) => 24 + ((v - lo) / (hi - lo)) * (W - 48)
  // The height scales with 1/σ, so the area under the curve stays the same.
  const peak = density(0) / (shape ? demo.sd / 2 : demo.sd)
  const y = (d) => H - (d / peak) * (H - 20)
  const f = (v) => density((v - mu) / s) / s

  let shade = null
  let marks = []
  let readout
  if (view === 'shape') {
    readout = [['μ', fmt(mu)], ['σ', fmt(s)], ['peak height', String(+(density(0) / s).toPrecision(3))]]
  } else if (view === 'rule') {
    shade = [mu - k * s, mu + k * s]
    marks = shade
    readout = [
      ['from', fmt(shade[0])],
      ['to', fmt(shade[1])],
      ['area', `about ${[68, 95, 99.7][k - 1]}%`],
      ['each tail', `about ${[16, 2.5, 0.15][k - 1]}%`],
    ]
  } else if (view === 'area') {
    // The one-bound modes can leave a above b, so "between" sorts them.
    const [u, w] = mode === 'between' && a > b ? [b, a] : [a, b]
    const za = round2((u - mu) / s)
    const zb = round2((w - mu) / s)
    if (mode === 'below') {
      shade = [lo, a]
      marks = [a]
      readout = [['z', za.toFixed(2)], ['area below', tableA(za).toFixed(4)]]
    } else if (mode === 'above') {
      shade = [a, hi]
      marks = [a]
      readout = [['z', za.toFixed(2)], ['Table A (left)', tableA(za).toFixed(4)], ['area above', (1 - tableA(za)).toFixed(4)]]
    } else {
      shade = [u, w]
      marks = [u, w]
      readout = [
        ['z', `${za.toFixed(2)} and ${zb.toFixed(2)}`],
        ['area between', `${tableA(zb).toFixed(4)} − ${tableA(za).toFixed(4)} = ${(tableA(zb) - tableA(za)).toFixed(4)}`],
      ]
    }
  } else {
    const left = mode === 'bottom' ? p / 100 : 1 - p / 100
    const z = round2(invPhi(left))
    const value = mu + z * s
    shade = mode === 'bottom' ? [lo, value] : [value, hi]
    marks = [value]
    readout = [['area to the left', left.toFixed(2)], ['z', z.toFixed(2)], ['x = μ + zσ', fmt(value)]]
  }

  const standard = demo.mu === 0 && demo.sd === 1
  const ticks = shape ? [-6, -4, -2, 0, 2, 4, 6] : [-3, -2, -1, 0, 1, 2, 3]
  const bound = (name, value, set, other) => (
    <Slider
      label={`${name} = ${fmt(value)}`}
      min={demo.mu - 4 * demo.sd}
      max={demo.mu + 4 * demo.sd}
      step={demo.step}
      value={value}
      onChange={act((v) => set(other(v)))}
    />
  )

  return (
    <>
      {view === 'rule' && <Tabs items={[[1, 'within 1σ'], [2, 'within 2σ'], [3, 'within 3σ']]} on={k} pick={act(setK)} />}
      {view === 'area' && demo.modes.length > 1 && <Tabs items={demo.modes.map((m) => [m, m])} on={mode} pick={act(setMode)} />}
      {view === 'inverse' && <Tabs items={[['bottom', 'bottom (lowest)'], ['top', 'top (highest)']]} on={mode} pick={act(setMode)} />}
      <svg
        className="plot ch14"
        viewBox={`0 0 ${W} ${H + 44}`}
        role="img"
        aria-label={`Normal curve with mean ${fmt(mu)} and standard deviation ${fmt(s)}. ${readout.map(([n, v]) => `${n} ${v}`).join(', ')}`}
      >
        {shade && <path className="shade" d={curve(f, Math.max(lo, shade[0]), Math.min(hi, shade[1]), x, y, true)} />}
        <path className="curve" d={curve(f, lo, hi, x, y)} />
        {shape &&
          [-1, 0, 1].map((i) => <line key={i} className={i ? 'guide' : 'guide center'} x1={x(mu + i * s)} x2={x(mu + i * s)} y1={H} y2={y(f(mu + i * s))} />)}
        {marks.map((v, i) => (
          <line key={i} className="cut" x1={x(v)} x2={x(v)} y1={H} y2={12} />
        ))}
        <line className="axis" x1={12} x2={W - 12} y1={H} y2={H} />
        {ticks.map((i) => (
          <g key={i} className="tick">
            <line x1={x(demo.mu + i * demo.sd)} x2={x(demo.mu + i * demo.sd)} y1={H} y2={H + 5} />
            <text x={x(demo.mu + i * demo.sd)} y={H + 19}>
              {fmt(demo.mu + i * demo.sd)}
            </text>
            {!standard && !shape && (
              <text x={x(demo.mu + i * demo.sd)} y={H + 37}>
                z {i}
              </text>
            )}
          </g>
        ))}
      </svg>
      <Vars items={readout} />
      <div className="sliders">
        {shape && (
          <>
            <Slider label={`Mean μ = ${fmt(mu)}`} min={demo.mu - 3 * demo.sd} max={demo.mu + 3 * demo.sd} step={demo.sd / 4} value={mu} onChange={act(setMu)} />
            <Slider label={`Standard deviation σ = ${fmt(s)}`} min={demo.sd / 2} max={demo.sd * 2} step={demo.sd / 4} value={s} onChange={act(setS)} />
          </>
        )}
        {view === 'area' && bound(mode === 'between' ? 'Lower value' : 'Value x', a, setA, (v) => (mode === 'between' ? Math.min(v, b) : v))}
        {view === 'area' && mode === 'between' && bound('Upper value', b, setB, (v) => Math.max(v, a))}
        {view === 'inverse' && <Slider label={`The ${mode} ${p}%`} min={1} max={99} step={1} value={p} onChange={act(setP)} />}
      </div>
      <Note text={demo.note} />
    </>
  )
}

// Three density curves on 0…10, sampled finely enough to read off median and mean.
const SHAPES = {
  sym: ['Symmetric', (v) => Math.exp(-(((v - 5) / 1.6) ** 2) / 2)],
  right: ['Right-skewed', (v) => v * Math.exp(-v / 1.3)],
  left: ['Left-skewed', (v) => (10 - v) * Math.exp(-(10 - v) / 1.3)],
}
const GRID = Array.from({ length: 1000 }, (_, i) => (i + 0.5) / 100)

function measure(f) {
  const w = GRID.map(f)
  const total = w.reduce((t, v) => t + v, 0)
  let run = 0
  const median = GRID[w.findIndex((v) => (run += v) >= total / 2)]
  const left = (cut) => w.reduce((t, v, i) => (GRID[i] < cut ? t + v : t), 0) / total
  return { median, mean: GRID.reduce((t, v, i) => t + v * w[i], 0) / total, left, peak: Math.max(...w) }
}

function Balance({ demo, onDone }) {
  const W = plotWidth()
  const [pick, setPick] = useState('right')
  const [cut, setCut] = useState(8)
  const act = (set) => (v) => {
    set(v)
    onDone()
  }
  const f = SHAPES[pick][1]
  const m = measure(f)
  const x = (v) => 24 + (v / 10) * (W - 48)
  const y = (d) => H - (d / m.peak) * (H - 24)
  // A torque about the cut has the sign of mean − cut.
  const off = m.mean - cut
  const tilt = Math.abs(off) < 0.03 ? 0 : Math.sign(off)
  const area = m.left(cut)
  const state = tilt ? `tips to the ${tilt > 0 ? 'right' : 'left'}` : 'balances: this is the mean'
  return (
    <>
      <Tabs items={Object.entries(SHAPES).map(([key, [label]]) => [key, label])} on={pick} pick={act(setPick)} />
      <svg className="plot ch14" viewBox={`0 0 ${W} ${H + 36}`} role="img" aria-label={`${SHAPES[pick][0]} density curve. The support under it ${state}.`}>
        <g transform={`rotate(${tilt * 3} ${x(cut)} ${H})`}>
          <path className="shade" d={curve(f, 0, cut, x, y, true)} />
          <path className="curve" d={curve(f, 0, 10, x, y)} />
          <line className="cut" x1={x(cut)} x2={x(cut)} y1={H} y2={12} />
          <line className="axis" x1={12} x2={W - 12} y1={H} y2={H} />
        </g>
        <path className={'pivot' + (tilt ? '' : ' level')} d={`M${x(cut)} ${H + 2}l12 22h-24Z`} />
      </svg>
      <Vars
        items={[
          ['area left', `${Math.round(area * 100)}%`],
          ['area right', `${100 - Math.round(area * 100)}%`],
          ['support', state],
        ]}
      />
      <div className="sliders">
        <Slider label="Move the cut and the support" min={0} max={10} step={0.01} value={cut} onChange={act(setCut)} />
      </div>
      <div className="tabs">
        <button className="tab" onClick={() => act(setCut)(m.median)}>
          Jump to median
        </button>
        <button className="tab" onClick={() => act(setCut)(m.mean)}>
          Jump to mean
        </button>
      </div>
      <Note text={demo.note} />
    </>
  )
}

function Quantile({ demo, onDone }) {
  const W = plotWidth()
  const [pick, setPick] = useState(0)
  const set = demo.sets[pick]
  const data = [...set.data].sort((p, q) => p - q)
  const z = data.map((_, i) => invPhi((i + 0.5) / data.length))
  const min = data[0]
  const max = data[data.length - 1]
  const width = (max - min) / 8
  // The largest value is nudged down so it lands in the last class, not a ninth one.
  const bars = bins(data.map((v) => Math.min(v, max - width / 1000)), min, width)
  const tallest = Math.max(...bars.map((r) => r.count))
  const zMax = 3
  const x = (v) => 44 + ((v + zMax) / (2 * zMax)) * (W - 56)
  const m = mean(data)
  const s = sd(data)
  const ends = [Math.min(min, m + s * z[0]), Math.max(max, m + s * z[z.length - 1])]
  const y = (v) => 210 - ((v - ends[0]) / (ends[1] - ends[0])) * 200
  return (
    <>
      <Tabs
        items={demo.sets.map((d, i) => [i, d.label])}
        on={pick}
        pick={(i) => {
          setPick(i)
          onDone()
        }}
      />
      <svg className="plot" viewBox={`0 0 ${W} 100`} role="img" aria-label={`Histogram of the data, ${set.label}`}>
        {bars.map((r, i) => {
          const h = (r.count / tallest) * 80
          return <rect key={i} className="bar-fill" x={44 + (i * (W - 56)) / bars.length} width={(W - 56) / bars.length} y={90 - h} height={h} />
        })}
        <line className="axis" x1={44} x2={W - 12} y1={90} y2={90} />
      </svg>
      <svg className="plot ch14" viewBox={`0 0 ${W} 250`} role="img" aria-label={`Normal quantile plot, ${set.label}`}>
        <line className="axis" x1={44} x2={44} y1={6} y2={214} />
        <line className="axis" x1={44} x2={W - 12} y1={214} y2={214} />
        <line className="guide" x1={x(z[0])} y1={y(m + s * z[0])} x2={x(z[z.length - 1])} y2={y(m + s * z[z.length - 1])} />
        {data.map((v, i) => (
          <circle key={i} className="dot" cx={x(z[i])} cy={y(v)} r={3.5} />
        ))}
        {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
          <g key={t} className="tick">
            <line x1={x(t)} x2={x(t)} y1={214} y2={219} />
            <text x={x(t)} y={231}>
              {t}
            </text>
          </g>
        ))}
        <g className="tick">
          <text x={20} y={y(min) + 4}>
            {fmt(min)}
          </text>
          <text x={20} y={y(max) + 4}>
            {fmt(max)}
          </text>
        </g>
        <text className="mute" x={(W + 32) / 2} y={247}>
          z-score
        </text>
      </svg>
      <Note text={set.note} />
    </>
  )
}

export default { ch14_normal: Normal, ch14_balance: Balance, ch14_quantile: Quantile }
