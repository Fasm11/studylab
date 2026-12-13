import { useState } from 'react'
import Rich from '../Rich'
import { binomial, normalCdf, normalPdf } from '../../engine/demos/ch5'
import './ch5.css'

// Chapter 5 demos:
//   ch5_sampling: draw many samples and watch the sampling distribution of x̄ or p̂ build up
//   ch5_binomial: the B(n, p) probability histogram, exact probabilities and the Normal approximation
//   ch5_mean:     one individual against the mean of n, with a shaded tail area

const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fmt = (x, d = 3) => String(Number(x.toFixed(d)))
const prob = (p) => (p > 0 && p < 0.0001 ? 'less than 0.0001' : p > 0.9999 && p < 1 ? 'more than 0.9999' : p.toFixed(4))
const scale = (lo, hi, W) => (v) => 22 + ((v - lo) / (hi - lo)) * (W - 44)
const range = (lo, hi, n) => Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n)

function Axis({ lo, hi, x, y, W }) {
  return (
    <g className="tick">
      <line x1={8} x2={W - 8} y1={y} y2={y} />
      {range(lo, hi, 4).map((v, i) => (
        <g key={i}>
          <line x1={x(v)} x2={x(v)} y1={y} y2={y + 5} />
          <text x={x(v)} y={y + 18}>
            {fmt(v, 2)}
          </text>
        </g>
      ))}
    </g>
  )
}

const Vars = ({ items }) => (
  <div className="vars" aria-live="polite">
    {items.map(([k, v]) => (
      <span key={k} className="var">
        <b>{k}</b> = {v}
      </span>
    ))}
  </div>
)

const Tabs = ({ label, items, pick, onPick }) => (
  <div className="tabs" role="group" aria-label={label}>
    {items.map((t, i) => (
      <button key={i} className={'tab' + (pick === i ? ' on' : '')} aria-pressed={pick === i} onClick={() => onPick(i)}>
        {t}
      </button>
    ))}
  </div>
)

const Note = ({ text }) => (
  <div className="note">
    <Rich text={text} />
  </div>
)

// Box-Muller.
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
const PEAK = 0.35 // width of each of the two peaks before rescaling to standard deviation 1
const TWO = Math.sqrt(1 + PEAK * PEAK)

// Each shape has mean 0 and standard deviation 1, so a population has exactly the values the pack states.
const SHAPES = {
  normal: { draw: gauss, pdf: (z) => normalPdf(z, 0, 1), from: -3.5, to: 3.5 },
  uniform: { draw: () => Math.sqrt(12) * (Math.random() - 0.5), pdf: (z) => (Math.abs(z) <= Math.sqrt(3) ? 1 / Math.sqrt(12) : 0), from: -3, to: 3 },
  skewed: { draw: () => -Math.log(1 - Math.random()) - 1, pdf: (z) => (z >= -1 ? Math.exp(-z - 1) : 0), from: -1.2, to: 4 },
  peaks: {
    draw: () => ((Math.random() < 0.5 ? -1 : 1) + PEAK * gauss()) / TWO,
    pdf: (z) => (normalPdf(z, -1 / TWO, PEAK / TWO) + normalPdf(z, 1 / TWO, PEAK / TWO)) / 2,
    from: -2.5,
    to: 2.5,
  },
}

function Sampling({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [s, setS] = useState(0)
  const [stats, setStats] = useState([])
  const W = plotWidth()
  const pop = demo.pops[pick]
  const n = demo.sizes[s]
  const yesno = pop.kind === 'yesno'
  const shape = SHAPES[pop.kind]
  const mu = yesno ? pop.p : pop.mean
  const sigma = yesno ? Math.sqrt(pop.p * (1 - pop.p)) : pop.sd
  const se = sigma / Math.sqrt(n)
  const lo = yesno ? 0 : mu + shape.from * sigma
  const hi = yesno ? 1 : mu + shape.to * sigma
  const x = scale(lo, hi, W)
  const name = yesno ? 'p̂' : 'x̄'

  const one = () => {
    let sum = 0
    for (let i = 0; i < n; i++) sum += yesno ? Number(Math.random() < pop.p) : mu + sigma * shape.draw()
    return sum / n
  }
  const take = (k) => {
    const fresh = Array.from({ length: k }, one)
    setStats((a) => [...a, ...fresh].slice(-5000))
    onDone()
  }
  const change = (set) => (i) => {
    set(i)
    setStats([])
    onDone()
  }

  // p̂ can only be a multiple of 1/n, so its classes are too; otherwise the bars look combed.
  const width = yesno ? Math.max(1, Math.round((se * n) / 3)) / n : se / 3
  const start = yesno ? -0.5 / n : lo
  const counts = new Map()
  for (const v of stats) {
    const c = Math.floor((v - start) / width)
    counts.set(c, (counts.get(c) || 0) + 1)
  }
  const expected = stats.length * width // turns a density into an expected count per class
  const top = Math.max(1, ...counts.values(), expected * normalPdf(mu, mu, se))
  const H = 140
  const y = (c) => H - (c / top) * (H - 22)
  const steps = range(lo, hi, 300)
  const popTop = yesno ? Math.max(pop.p, 1 - pop.p) : Math.max(...steps.map((v) => shape.pdf((v - mu) / sigma)))
  const popY = (d) => 80 - (d / popTop) * 50

  const avg = stats.length ? stats.reduce((a, v) => a + v, 0) / stats.length : null
  const dev = stats.length > 1 ? Math.sqrt(stats.reduce((a, v) => a + (v - avg) ** 2, 0) / (stats.length - 1)) : null
  const show = (v) => (v == null ? '–' : fmt(v, hi - lo > 50 ? 2 : 3))

  return (
    <>
      {demo.pops.length > 1 && <Tabs label="Population" items={demo.pops.map((p) => p.label)} pick={pick} onPick={change(setPick)} />}
      <Tabs label="Sample size" items={demo.sizes.map((v) => `n = ${v}`)} pick={s} onPick={change(setS)} />
      <svg className="plot" viewBox={`0 0 ${W} 104`} role="img" aria-label={`Population: ${pop.label}`}>
        <text className="ch5-left mute" x={8} y={13}>
          Population (one individual)
        </text>
        {yesno ? (
          [
            ['no', x(0), 1 - pop.p],
            ['yes', x(1) - 44, pop.p],
          ].map(([label, left, d]) => (
            <g key={label}>
              <rect className="ch5-pop" x={left} width={44} y={popY(d)} height={80 - popY(d)} />
              <text x={left + 22} y={popY(d) - 3}>
                {label} {fmt(d, 2)}
              </text>
            </g>
          ))
        ) : (
          <polygon className="ch5-pop" points={`${x(lo)},80 ${steps.map((v) => `${x(v)},${popY(shape.pdf((v - mu) / sigma))}`).join(' ')} ${x(hi)},80`} />
        )}
        <line className="ch5-mu" x1={x(mu)} x2={x(mu)} y1={22} y2={80} />
        <Axis lo={lo} hi={hi} x={x} y={80} W={W} />
      </svg>
      <svg className="plot" viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label={`Histogram of ${stats.length} values of ${name}`}>
        <text className="ch5-left mute" x={8} y={13}>
          Values of {name}, one for each sample
        </text>
        {[...counts].map(([c, k]) => {
          const from = Math.max(lo, start + c * width)
          const to = Math.min(hi, start + (c + 1) * width)
          return to > from && <rect key={c} className="ch5-hit" x={x(from)} width={x(to) - x(from)} y={y(k)} height={H - y(k)} />
        })}
        {stats.length >= 100 && <polyline className="ch5-curve" points={steps.map((v) => `${x(v)},${y(expected * normalPdf(v, mu, se))}`).join(' ')} />}
        <line className="ch5-mu" x1={x(mu)} x2={x(mu)} y1={H} y2={H - 12} />
        <Axis lo={lo} hi={hi} x={x} y={H} W={W} />
      </svg>
      <div className="stepper">
        <button className="btn" disabled={!stats.length} onClick={() => setStats([])}>
          Clear
        </button>
        <button className="btn" onClick={() => take(1)}>
          1 sample
        </button>
        <button className="btn primary" onClick={() => take(1000)}>
          1000 samples
        </button>
      </div>
      <Vars
        items={[
          ['samples', stats.length],
          [`last ${name}`, show(stats.length ? stats[stats.length - 1] : null)],
          [`average of all ${name}`, show(avg)],
          [yesno ? 'p' : 'μ', fmt(mu)],
          [`standard deviation of all ${name}`, show(dev)],
          [yesno ? '√(p(1 − p)/n)' : 'σ/√n', show(se)],
        ]}
      />
      <Note text={demo.note} />
    </>
  )
}

const MODES = ['eq', 'le', 'ge']

function Binomial({ demo, onDone }) {
  const [n, setN] = useState(demo.n)
  const [p, setP] = useState(demo.p)
  const [k, setK] = useState(demo.k)
  const [mode, setMode] = useState(MODES.indexOf(demo.mode))
  const [curve, setCurve] = useState(false)
  const W = plotWidth()
  const pmf = binomial(n, p)
  const mu = n * p
  const sigma = Math.sqrt(n * p * (1 - p))
  const hit = (i) => [i === k, i <= k, i >= k][mode]
  const total = Math.min(1, pmf.reduce((a, v, i) => (hit(i) ? a + v : a), 0))
  const below = normalCdf((k - mu) / sigma)
  const approx = [null, below, 1 - below][mode]
  // Only the part of the axis where there is something to see, plus the chosen k.
  const from = Math.max(0, Math.min(k, Math.floor(mu - 4.5 * sigma) - 1))
  const to = Math.min(n, Math.max(k, Math.ceil(mu + 4.5 * sigma) + 1))
  const x = scale(from - 0.5, to + 0.5, W)
  const H = 170
  const top = Math.max(...pmf, curve ? normalPdf(mu, mu, sigma) : 0)
  const y = (v) => H - (v / top) * (H - 20)
  const every = Math.ceil((to - from + 1) / (W / 40))
  const event = `X ${['=', '≤', '≥'][mode]} ${k}`
  const change = (set) => (v) => {
    set(v)
    onDone()
  }
  const slider = (label, min, max, step, value, set) => (
    <label>
      {label}
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => change(set)(Number(e.target.value))} />
    </label>
  )
  return (
    <>
      <Tabs label="Event" items={['exactly k', 'at most k', 'at least k']} pick={mode} onPick={change(setMode)} />
      <svg className="plot" viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label={`Binomial distribution with n ${n} and p ${fmt(p, 2)}. Probability that ${event} is ${prob(total)}`}>
        {pmf.slice(from, to + 1).map((v, j) => {
          const i = from + j
          return (
            <g key={i}>
              <rect className={hit(i) ? 'ch5-hit' : 'ch5-miss'} x={x(i - 0.45)} width={x(i + 0.45) - x(i - 0.45)} y={y(v)} height={H - y(v)} />
              {j % every === 0 && (
                <text className="mute" x={x(i)} y={H + 18}>
                  {i}
                </text>
              )}
            </g>
          )
        })}
        {curve && <polyline className="ch5-curve" points={range(from - 0.5, to + 0.5, 200).map((v) => `${x(v)},${y(normalPdf(v, mu, sigma))}`).join(' ')} />}
        <line className="axis" x1={8} x2={W - 8} y1={H} y2={H} />
      </svg>
      <div className="sliders">
        {slider(`n = ${n}`, 1, demo.max, 1, n, (v) => {
          setN(v)
          setK(Math.min(k, v))
        })}
        {slider(`p = ${fmt(p, 2)}`, 0.01, 0.99, 0.01, p, setP)}
        {slider(`k = ${k}`, 0, n, 1, k, setK)}
        <label>
          <input type="checkbox" checked={curve} onChange={(e) => change(setCurve)(e.target.checked)} /> Normal curve
        </label>
      </div>
      <Vars
        items={[
          [`P(${event})`, prob(total)],
          ...(curve && approx != null ? [['Normal approximation', prob(approx)]] : []),
          ['μ = np', fmt(mu, 2)],
          ['σ = √(np(1 − p))', fmt(sigma, 2)],
        ]}
      />
      <p className="hint">
        np = {fmt(mu, 1)} and n(1 − p) = {fmt(n - mu, 1)}. {mu >= 10 && n - mu >= 10 ? 'Both are at least 10, so the Normal approximation is reasonable.' : 'Not both at least 10, so do not rely on the Normal approximation.'}
      </p>
      <Note text={demo.note} />
    </>
  )
}

function SampleMean({ demo, onDone }) {
  const [s, setS] = useState(0)
  const [cut, setCut] = useState(demo.cut.start)
  const [side, setSide] = useState(demo.side === 'above' ? 0 : 1)
  const W = plotWidth()
  const { mean: mu, sd: sigma, unit, skewed } = demo
  const n = demo.sizes[s]
  const se = sigma / Math.sqrt(n)
  // The axis stays put when n changes. A skewed population draws no curve for one value, so zoom in.
  const lo = mu - (3.5 * sigma) / (skewed ? Math.sqrt(Math.min(...demo.sizes)) : 1)
  const hi = 2 * mu - lo
  const x = scale(lo, hi, W)
  const tail = (dev) => (side === 0 ? 1 - normalCdf((cut - mu) / dev) : normalCdf((cut - mu) / dev))
  const H = 180
  const y = (d) => H - (d / normalPdf(mu, mu, se)) * (H - 16)
  const line = (dev, from, to) => range(from, to, 400).map((v) => `${x(v)},${y(normalPdf(v, mu, dev))}`)
  const at = Math.min(hi, Math.max(lo, cut))
  const [a, b] = side === 0 ? [at, hi] : [lo, at]
  const change = (set) => (v) => {
    set(v)
    onDone()
  }
  const sign = side === 0 ? '>' : '<'
  const single = !skewed && n > 1
  return (
    <>
      <Tabs label="Sample size" items={demo.sizes.map((v) => `n = ${v}`)} pick={s} onPick={change(setS)} />
      <Tabs label="Which tail" items={['above the cut', 'below the cut']} pick={side} onPick={change(setSide)} />
      <svg className="plot" viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label={`Normal curve of the sample mean. Probability ${sign} ${fmt(cut)} is ${prob(tail(se))}`}>
        <polygon className="ch5-shade" points={`${x(a)},${H} ${line(se, a, b).join(' ')} ${x(b)},${H}`} />
        {single && <polyline className="ch5-dash" points={line(sigma, lo, hi).join(' ')} />}
        <polyline className="ch5-curve" points={line(se, lo, hi).join(' ')} />
        {cut === at && <line className="ch5-mu" x1={x(cut)} x2={x(cut)} y1={10} y2={H} />}
        <Axis lo={lo} hi={hi} x={x} y={H} W={W} />
      </svg>
      <div className="sliders">
        <label>
          Cut = {fmt(cut, 2)} {unit}
          <input type="range" min={demo.cut.min} max={demo.cut.max} step={demo.cut.step} value={cut} onChange={(e) => change(setCut)(Number(e.target.value))} />
        </label>
      </div>
      <Vars
        items={[
          ['σ/√n', fmt(se)],
          ['z', fmt((cut - mu) / se, 2)],
          [`P(x̄ ${sign} ${fmt(cut, 2)})`, prob(tail(se))],
          ...(single ? [[`P(one value ${sign} ${fmt(cut, 2)})`, prob(tail(sigma))]] : []),
        ]}
      />
      {skewed && n < 30 && <p className="hint">The population is strongly skewed and n is small, so this Normal curve is only a rough guide.</p>}
      <Note text={demo.note} />
    </>
  )
}

export default { ch5_sampling: Sampling, ch5_binomial: Binomial, ch5_mean: SampleMean }
