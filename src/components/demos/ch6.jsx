import { useState } from 'react'
import Rich from '../Rich'
import { zStar, zTest } from '../../engine/demos/ch6.js'
import './ch6.css'

// Live inference demos.
//   ch6_ci:   draw samples and see how many confidence intervals capture μ
//   ch6_test: move x̄, choose Ha and α, and read z, the P-value and the decision

const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fix = (x, d = 2) => String(Number(x.toFixed(d)))
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random())
const MAX_DRAWS = 1000
const SHOWN = 25

const Tabs = ({ label, options, value, onPick }) => (
  <div className="tabs" role="group" aria-label={label}>
    {options.map(([v, text]) => (
      <button key={v} className={'tab' + (value === v ? ' on' : '')} aria-pressed={value === v} onClick={() => onPick(v)}>
        {text}
      </button>
    ))}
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

function Coverage({ demo, onDone }) {
  // Each sample is kept as a standard Normal value, so it stays valid when n or C changes.
  const [draws, setDraws] = useState([])
  const [c, setC] = useState(demo.levels.includes(0.95) ? 0.95 : demo.levels[0])
  const [n, setN] = useState(demo.ns[0])
  const { mu, sigma } = demo
  const se = sigma / Math.sqrt(n)
  const z = zStar(c)
  const m = z * se
  const hits = draws.filter((e) => Math.abs(e) <= z).length
  const last = draws.slice(-SHOWN)

  // The axis is set by the widest possible interval, so changing C or n visibly changes the lines.
  const reach = (sigma / Math.sqrt(Math.min(...demo.ns))) * (zStar(Math.max(...demo.levels)) + 2.5)
  const W = plotWidth()
  const x = (v) => 12 + ((Math.min(mu + reach, Math.max(mu - reach, v)) - mu + reach) / (2 * reach)) * (W - 24)
  const H = 24 + SHOWN * 9
  const draw = (k) => {
    setDraws((d) => [...d, ...Array.from({ length: k }, gauss)].slice(0, MAX_DRAWS))
    onDone()
  }
  return (
    <>
      <Tabs label="Confidence level" value={c} options={demo.levels.map((v) => [v, `C = ${fix(v * 100, 1)}%`])} onPick={(v) => (setC(v), onDone())} />
      <Tabs label="Sample size" value={n} options={demo.ns.map((v) => [v, `n = ${v}`])} onPick={(v) => (setN(v), onDone())} />
      <svg className="plot ch6-ci" viewBox={`0 0 ${W} ${H + 22}`} role="img" aria-label={`The last ${last.length} confidence intervals. ${last.filter((e) => Math.abs(e) > z).length} of them miss μ.`}>
        <line className="ch6-mu" x1={x(mu)} x2={x(mu)} y1={16} y2={H} />
        <text x={x(mu)} y={12}>
          μ = {mu}
        </text>
        {last.map((e, i) => {
          const at = mu + e * se
          const y = 24 + i * 9
          return (
            <g key={draws.length - last.length + i} className={Math.abs(e) <= z ? 'ch6-hit' : 'ch6-miss'}>
              <line x1={x(at - m)} x2={x(at + m)} y1={y} y2={y} />
              <circle cx={x(at)} cy={y} r={3} />
            </g>
          )
        })}
        <line className="axis" x1={8} x2={W - 8} y1={H} y2={H} />
        {[-0.75, -0.25, 0.25, 0.75].map((f) => (
          <text key={f} className="mute" x={x(mu + f * reach)} y={H + 18}>
            {fix(mu + f * reach, 0)}
          </text>
        ))}
      </svg>
      <div className="stepper">
        <button className="btn" onClick={() => setDraws([])}>
          Reset
        </button>
        <button className="btn" disabled={draws.length >= MAX_DRAWS} onClick={() => draw(1)}>
          Draw 1 sample
        </button>
        <button className="btn primary" disabled={draws.length >= MAX_DRAWS} onClick={() => draw(SHOWN)}>
          Draw {SHOWN}
        </button>
      </div>
      <Vars
        items={[
          ['z*', fix(z, 3)],
          ['margin of error', fix(m)],
          ...(draws.length ? [['captured μ', `${hits} of ${draws.length} (${fix((hits / draws.length) * 100, 1)}%)`]] : []),
        ]}
      />
      <div className="note">
        <Rich text={demo.note} />
      </div>
    </>
  )
}

const HA = { '<': 'μ <', '>': 'μ >', '!=': 'μ ≠' }

function Test({ demo, onDone }) {
  const [lo, hi, step, start] = demo.xbar
  const [xbar, setXbar] = useState(start)
  const [alt, setAlt] = useState(demo.alt)
  const [alpha, setAlpha] = useState(0.05)
  const { mu0, sigma, n } = demo
  const decimals = Math.max(0, Math.ceil(-Math.log10(step) - 1e-9))
  const se = sigma / Math.sqrt(n)
  const { z, p } = zTest(demo, xbar, alt)
  const reject = p <= alpha
  const m = zStar(1 - alpha) * se

  const W = plotWidth()
  const x = (v) => 12 + ((Math.min(4, Math.max(-4, v)) + 4) / 8) * (W - 24)
  const y = (v) => 150 - 130 * Math.exp((-v * v) / 2)
  const curve = (from, to) => Array.from({ length: 61 }, (_, i) => from + ((to - from) * i) / 60).map((v) => `${x(v)} ${y(v)}`)
  const area = (from, to) => `M${x(from)} 150 L${curve(from, to).join(' L')} L${x(to)} 150 Z`
  const a = Math.abs(z)
  const tails = alt === '<' ? [[-4, z]] : alt === '>' ? [[z, 4]] : [[-4, -a], [a, 4]]
  return (
    <>
      <Tabs label="Alternative hypothesis" value={alt} options={Object.entries(HA).map(([k, v]) => [k, `Ha: ${v} ${mu0}`])} onPick={(v) => (setAlt(v), onDone())} />
      <Tabs label="Significance level" value={alpha} options={[0.1, 0.05, 0.01].map((v) => [v, `α = ${v}`])} onPick={(v) => (setAlpha(v), onDone())} />
      <svg className="plot" viewBox={`0 -14 ${W} 204`} role="img" aria-label={`Standard Normal curve with z = ${z} and shaded area ${p}`}>
        {tails.map(([from, to], i) => {
          const l = Math.max(-4, Math.min(4, from))
          const r = Math.max(-4, Math.min(4, to))
          return r > l ? <path key={i} className="ch6-tail" d={area(l, r)} /> : null
        })}
        <path className="ch6-curve" d={`M${curve(-4, 4).join(' L')}`} />
        <line className="axis" x1={8} x2={W - 8} y1={150} y2={150} />
        {[-3, -2, -1, 0, 1, 2, 3].map((v) => (
          <text key={v} className="mute" x={x(v)} y={168}>
            {v}
          </text>
        ))}
        <line className="ch6-mu" x1={x(z)} x2={x(z)} y1={12} y2={150} />
        <text x={x(z)} y={6}>
          z = {z}
        </text>
      </svg>
      <div className="sliders">
        <label>
          Sample mean x̄ = {xbar.toFixed(decimals)}
          <input
            type="range"
            min={lo}
            max={hi}
            step={step}
            value={xbar}
            onChange={(e) => {
              setXbar(Number(e.target.value))
              onDone()
            }}
          />
        </label>
      </div>
      <Vars
        items={[
          ['n', n],
          ['σ/√n', fix(se, decimals + 2)],
          ['z', z],
          ['P-value', p.toFixed(4)],
        ]}
      />
      <p className="ch6-verdict" aria-live="polite">
        {reject ? `P ≤ α = ${alpha}: reject H₀.` : `P > α = ${alpha}: fail to reject H₀.`}
      </p>
      {/* Only on the two-sided preset: elsewhere a rounded z can sit on the interval's edge and contradict it. */}
      {alt === '!=' && demo.alt === '!=' && (
        <p className="hint">
          {fix((1 - alpha) * 100, 0)}% confidence interval: ({(xbar - m).toFixed(decimals + 1)}, {(xbar + m).toFixed(decimals + 1)}). μ₀ = {mu0} is {reject ? 'outside' : 'inside'} it.
        </p>
      )}
      <div className="note">
        <Rich text={demo.note} />
      </div>
    </>
  )
}

export default { ch6_ci: Coverage, ch6_test: Test }
