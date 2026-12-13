import { useId, useRef, useState } from 'react'
import Rich from '../Rich'
import { base, fit, margins, squares } from '../../engine/demos/ch2.js'
import './ch2.css'

// A phone gets a narrower drawing, so text and dots are not scaled down to nothing.
const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fmt = (v) => (Math.abs(v) < 1e-9 ? '0' : String(Number(v.toPrecision(3))))
const two = (v) => (v == null ? '—' : (Math.round(v * 100) / 100 || 0).toFixed(2))
const equation = (b0, b1) => `ŷ = ${fmt(b0)} ${b1 < 0 ? '−' : '+'} ${fmt(Math.abs(b1))}x`

function ticks(min, max, about) {
  const raw = (max - min) / about
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = mag * ([1, 2, 5, 10].find((k) => k * mag >= raw) || 10)
  const out = []
  for (let i = Math.ceil(min / step - 1e-9); i * step <= max + 1e-9; i++) out.push(Number((i * step).toPrecision(12)))
  return out
}

function Scatter({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const set = demo.sets[pick]
  const [points, setPoints] = useState(set.points)
  const [drag, setDrag] = useState(null)
  const [mine, setMine] = useState(null) // the user's own line: { b1, mid } with mid = height at x̄
  const [reveal, setReveal] = useState(false)
  const [at, setAt] = useState(null)
  const svg = useRef(null)
  const clip = useId()

  const W = plotWidth()
  const H = W > 400 ? 340 : 260
  const L = 46
  const R = 14
  const T = 30
  const B = 44
  const { x: ax, y: ay } = set
  const px = (v) => L + ((v - ax.min) / (ax.max - ax.min)) * (W - L - R)
  const py = (v) => H - B - ((v - ay.min) / (ay.max - ay.min)) * (H - T - B)

  const show = (k) => demo.show.includes(k)
  const f = fit(points)
  const slopeMax = (2 * (ay.max - ay.min)) / (ax.max - ax.min)
  const guess = demo.guess && f.b1 != null
  const own = mine || { b1: 0, mid: f.my }
  const ownB0 = own.mid - own.b1 * f.mx
  const best = !demo.guess || reveal
  // The line that residuals are measured from.
  const [b0, b1] = guess ? [ownB0, own.b1] : [f.b0, f.b1]
  const xs = points.map((p) => p[0])
  const lo = Math.min(...xs)
  const hi = Math.max(...xs)
  const x0 = at ?? (ax.min + ax.max) / 2
  const resid = b1 == null ? [] : points.map(([x, y]) => [x, y - b0 - b1 * x])
  const far = Math.max((ay.max - ay.min) / 20, ...resid.map((r) => Math.abs(r[1]))) * 1.15

  const snap = (v, a) => Math.round(v / a.step) * a.step
  const clamp = (v, a) => Math.min(a.max, Math.max(a.min, Number(v.toFixed(6))))
  const move = (i, x, y) => {
    const next = [clamp(x, ax), clamp(y, ay)]
    if (next[0] === points[i][0] && next[1] === points[i][1]) return
    setPoints((all) => all.map((p, j) => (j === i ? next : p)))
    onDone()
  }
  const drop = (e, i) => {
    const r = svg.current.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * W
    const y = ((e.clientY - r.top) / r.height) * H
    move(i, snap(ax.min + ((x - L) / (W - L - R)) * (ax.max - ax.min), ax), snap(ay.min + ((H - B - y) / (H - T - B)) * (ay.max - ay.min), ay))
  }
  const restart = (i) => {
    setPick(i)
    setPoints(demo.sets[i].points)
    setMine(null)
    setReveal(false)
    setAt(null)
  }
  const line = (c0, c1, cls) => <line className={cls} x1={px(ax.min)} y1={py(c0 + c1 * ax.min)} x2={px(ax.max)} y2={py(c0 + c1 * ax.max)} clipPath={`url(#${clip})`} />
  const slider = (label, value, min, max, step, change) => (
    <label>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          change(Number(e.target.value))
          onDone()
        }}
      />
    </label>
  )
  const xAxis = (y) => (
    <>
      <line className="axis" x1={L} x2={W - R} y1={y} y2={y} />
      {ticks(ax.min, ax.max, W > 400 ? 8 : 4).map((v) => (
        <g key={v} className="tick">
          <line x1={px(v)} x2={px(v)} y1={y} y2={y + 5} />
          <text x={px(v)} y={y + 18}>
            {v}
          </text>
        </g>
      ))}
    </>
  )

  return (
    <>
      {demo.sets.length > 1 && (
        <div className="tabs">
          {demo.sets.map((s, i) => (
            <button
              key={i}
              className={'tab' + (pick === i ? ' on' : '')}
              onClick={() => {
                restart(i)
                onDone()
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      <svg ref={svg} className="plot" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={`Scatterplot of ${ay.label} against ${ax.label}`}>
        <clipPath id={clip}>
          <rect x={L} y={T} width={W - L - R} height={H - T - B} />
        </clipPath>
        <text className="ch2-start" x={4} y={14}>
          {ay.label}
        </text>
        <line className="axis" x1={L} x2={L} y1={T} y2={H - B} />
        {ticks(ay.min, ay.max, 6).map((v) => (
          <g key={v} className="tick">
            <line x1={L - 5} x2={L} y1={py(v)} y2={py(v)} />
            <text className="ch2-end" x={L - 8} y={py(v) + 4}>
              {v}
            </text>
          </g>
        ))}
        {xAxis(H - B)}
        <text className="mute" x={(L + W - R) / 2} y={H - 6}>
          {ax.label}
        </text>
        {show('resid') &&
          b1 != null &&
          points.map(([x, y], i) => <line key={i} className="ch2-resid" x1={px(x)} x2={px(x)} y1={py(y)} y2={py(b0 + b1 * x)} clipPath={`url(#${clip})`} />)}
        {guess && line(ownB0, own.b1, 'ch2-mine')}
        {show('line') && best && f.b1 != null && line(f.b0, f.b1, 'ch2-line')}
        {demo.predict && f.b1 != null && (
          <g className="ch2-predict">
            <path d={`M${px(x0)} ${H - B} V${py(f.b0 + f.b1 * x0)} H${L}`} clipPath={`url(#${clip})`} />
          </g>
        )}
        {points.map(([x, y], i) => (
          <circle
            key={i}
            className="pt"
            cx={px(x)}
            cy={py(y)}
            r={5.5}
            tabIndex={0}
            role="button"
            aria-label={`Point ${i + 1}: ${ax.label} ${fmt(x)}, ${ay.label} ${fmt(y)}. Arrow keys move it.`}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId)
              setDrag(i)
            }}
            onPointerMove={(e) => drag === i && drop(e, i)}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            onKeyDown={(e) => {
              const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]
              if (d) {
                e.preventDefault()
                // A held Shift moves ten steps at a time.
                const k = e.shiftKey ? 10 : 1
                move(i, x + d[0] * ax.step * k, y + d[1] * ay.step * k)
              }
            }}
          />
        ))}
      </svg>
      {show('resplot') && b1 != null && (
        <svg className="plot" viewBox={`0 0 ${W} 170`} role="img" aria-label="Residual plot">
          <text className="ch2-start" x={4} y={14}>
            Residual (y − ŷ)
          </text>
          <line className="axis" x1={L} x2={L} y1={22} y2={132} />
          {[far / 1.15, 0, -far / 1.15].map((v, i) => (
            <g key={i} className="tick">
              <text className="ch2-end" x={L - 8} y={81 - (v / far) * 55}>
                {Number(v.toPrecision(2))}
              </text>
            </g>
          ))}
          <line className="ch2-line" x1={L} x2={W - R} y1={77} y2={77} />
          {resid.map(([x, e], i) => (
            <circle key={i} className="ch2-dot" cx={px(x)} cy={77 - (e / far) * 55} r={4.5} />
          ))}
          {xAxis(132)}
        </svg>
      )}
      <div className="vars" aria-live="polite">
        <span className="var">
          <b>n</b> = {points.length}
        </span>
        {show('r') && (
          <>
            <span className="var">
              <b>r</b> = {two(f.r)}
            </span>
            <span className="var">
              <b>r²</b> = {two(f.r == null ? null : f.r * f.r)}
            </span>
          </>
        )}
        {show('line') && best && <span className="var">{f.b1 == null ? 'no line: all x are equal' : equation(f.b0, f.b1)}</span>}
        {guess && (
          <>
            <span className="var">your line: {equation(ownB0, own.b1)}</span>
            <span className="var">
              <b>your sum of squares</b> = {fmt(squares(points, ownB0, own.b1))}
            </span>
            {reveal && (
              <span className="var">
                <b>smallest possible</b> = {fmt(squares(points, f.b0, f.b1))}
              </span>
            )}
          </>
        )}
      </div>
      {guess && (
        <>
          <div className="sliders">
            {slider(`Slope = ${fmt(own.b1)}`, own.b1, -slopeMax, slopeMax, slopeMax / 200, (v) => setMine({ ...own, b1: v }))}
            {slider('Move the line up or down', own.mid, ay.min, ay.max, (ay.max - ay.min) / 200, (v) => setMine({ ...own, mid: v }))}
          </div>
          <button className="btn" onClick={() => setReveal(!reveal)}>
            {reveal ? 'Hide' : 'Show'} the least-squares line
          </button>
        </>
      )}
      {demo.predict && f.b1 != null && (
        <>
          <div className="sliders">{slider(`Predict at x = ${fmt(x0)}`, x0, ax.min, ax.max, ax.step, setAt)}</div>
          <div className={'result ' + (x0 < lo || x0 > hi ? 'bad' : 'good')} aria-live="polite">
            ŷ = {fmt(f.b0 + f.b1 * x0)}.{' '}
            {x0 < lo || x0 > hi ? `Extrapolation: the data only cover x from ${fmt(lo)} to ${fmt(hi)}.` : 'Inside the range of the data.'}
          </div>
        </>
      )}
      <div className="note">
        <Rich text={set.note} />
      </div>
      <button className="link" onClick={() => restart(pick)}>
        Reset
      </button>
    </>
  )
}

const VIEW_NAMES = { count: 'Counts', total: '% of all', row: '% of row', col: '% of column' }

function Table({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [view, setView] = useState(demo.views[0])
  const [[i, j], setCell] = useState([0, 0])
  const set = demo.sets[pick]
  const full = margins(set.counts)
  const rows = [...demo.rows, 'Total']
  const cols = [...demo.cols, 'Total']
  const pct = (a, b) => `${((a / full[b[0]][b[1]]) * 100).toFixed(1)}%`
  // Where the denominator of a cell sits in the table with margins.
  const below = (r, c) => (view === 'row' ? [r, demo.cols.length] : view === 'col' ? [demo.rows.length, c] : [demo.rows.length, demo.cols.length])
  const value = (r, c) => (view === 'count' ? full[r][c] : pct(full[r][c], below(r, c)))
  const tabs = (items, on, choose) => (
    <div className="tabs">
      {items.map(([k, text]) => (
        <button
          key={k}
          className={'tab' + (on === k ? ' on' : '')}
          onClick={() => {
            choose(k)
            onDone()
          }}
        >
          {text}
        </button>
      ))}
    </div>
  )
  // The distribution that runs through the chosen cell: down a column of row percents, or along a row of column percents.
  const c = Math.min(j, demo.cols.length - 1)
  const r = Math.min(i, demo.rows.length - 1)
  const bars =
    view === 'row'
      ? { title: `Percent “${demo.cols[c]}” within each row`, items: demo.rows.map((label, k) => [label, (full[k][c] / full[k][demo.cols.length]) * 100]) }
      : view === 'col'
        ? { title: `Distribution within “${demo.cols[c]}”`, items: demo.rows.map((label, k) => [label, (full[k][c] / full[demo.rows.length][c]) * 100]) }
        : view === 'total'
          ? { title: `Joint percents in row “${demo.rows[r]}”`, items: demo.cols.map((label, k) => [label, (full[r][k] / full[demo.rows.length][demo.cols.length]) * 100]) }
          : null
  const den = view === 'count' ? null : base(full, view, i, j)
  const denName = view === 'row' ? `total of row “${rows[i]}”` : view === 'col' ? `total of column “${cols[j]}”` : 'total of the whole table'

  return (
    <>
      {demo.sets.length > 1 &&
        tabs(
          demo.sets.map((s, k) => [k, s.label]),
          pick,
          setPick,
        )}
      {demo.views.length > 1 &&
        tabs(
          demo.views.map((v) => [v, VIEW_NAMES[v]]),
          view,
          setView,
        )}
      <div className="ch2-scroll">
        <table className="ch2-table">
          <thead>
            <tr>
              <td />
              {cols.map((name, k) => (
                <th key={k} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((name, a) => (
              <tr key={a}>
                <th scope="row">{name}</th>
                {cols.map((_, b) => (
                  <td key={b} className={a === demo.rows.length || b === demo.cols.length ? 'ch2-margin' : ''}>
                    <button
                      className={a === i && b === j ? 'on' : ''}
                      aria-pressed={a === i && b === j}
                      onClick={() => {
                        setCell([a, b])
                        onDone()
                      }}
                    >
                      {value(a, b)}
                    </button>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="vars" aria-live="polite">
        <span className="var">
          {den == null ? `${full[i][j]} of ${full[demo.rows.length][demo.cols.length]} cases` : `${full[i][j]} ÷ ${den} (${denName}) = ${value(i, j)}`}
        </span>
      </div>
      {bars && (
        <>
          <p className="hint">{bars.title}</p>
          <div className="barlist">
            {bars.items.map(([label, v]) => (
              <div key={label} className="barrow">
                <span>{label}</span>
                <span className="track">
                  <i style={{ width: `${v}%`, background: 'var(--brand)' }} />
                </span>
                <b>{v.toFixed(1)}%</b>
              </div>
            ))}
          </div>
        </>
      )}
      <div className="note">
        <Rich text={set.note} />
      </div>
    </>
  )
}

export default { ch2_scatter: Scatter, ch2_table: Table }
