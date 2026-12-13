import { useEffect, useRef, useState } from 'react'
import Rich from './Rich'
import { bins, boxStats, mean, median, sd, stems } from '../engine/stats'

// Live statistics demos, drawn as SVG.
//   points:    drag dots on a number line and watch mean, median, standard deviation, boxplot
//   histogram: change the class width, or switch between data sets
//   stemplot:  build the plot one value at a time
//   bars:      the same counts as a bar graph or a pie chart, in counts or percents

// A phone gets a narrower drawing, so text and dots are not scaled down to nothing.
const plotWidth = () => (window.matchMedia('(max-width: 500px)').matches ? 340 : 600)
const fmt = (x) => String(Math.round(x * 100) / 100)
const Note = ({ text }) => (
  <div className="note">
    <Rich text={text} />
  </div>
)

function Points({ demo, onDone }) {
  const [data, setData] = useState(demo.data)
  const [a, setA] = useState(0)
  const [b, setB] = useState(1)
  const [drag, setDrag] = useState(null)
  const svg = useRef(null)
  const W = plotWidth()
  const show = (k) => demo.show.includes(k)
  const { min, max } = demo

  const x = (v) => 24 + ((v - min) / (max - min)) * (W - 48)
  const shown = data.map((v) => a + b * v)
  const stack = shown.map((v, i) => shown.slice(0, i).filter((u) => u === v).length)
  const boxH = show('box') ? 56 : 0
  const top = 26 + Math.max(4, ...stack.map((s) => s + 1)) * 16
  const axis = top + boxH
  const m = mean(shown)
  const md = median(shown)
  const s = sd(shown)
  const box = boxStats(shown)

  const move = (i, v) => {
    const clamped = Math.min(max, Math.max(min, Math.round(v)))
    if (clamped === data[i]) return
    setData((d) => d.map((u, j) => (j === i ? clamped : u)))
    onDone()
  }
  const atPointer = (e) => {
    const r = svg.current.getBoundingClientRect()
    return min + ((((e.clientX - r.left) / r.width) * W - 24) / (W - 48)) * (max - min)
  }
  const step = Math.max(1, Math.round((max - min) / 10))
  const ticks = []
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) ticks.push(v)

  const marker = (v, cls, label, y) => (
    <g className={cls}>
      <line x1={x(v)} x2={x(v)} y1={y} y2={top} />
      <text x={x(v)} y={y - 3}>
        {label}
      </text>
    </g>
  )

  return (
    <>
      <svg ref={svg} className="plot" viewBox={`0 0 ${W} ${axis + 24}`} role="group" aria-label="Dot plot">
        {show('sd') && <rect className="band" x={x(Math.max(min, m - s))} width={x(Math.min(max, m + s)) - x(Math.max(min, m - s))} y={20} height={top - 20} />}
        <line className="axis" x1={12} x2={W - 12} y1={axis} y2={axis} />
        {ticks.map((v) => (
          <g key={v} className="tick">
            <line x1={x(v)} x2={x(v)} y1={axis} y2={axis + 5} />
            <text x={x(v)} y={axis + 18}>
              {v}
            </text>
          </g>
        ))}
        {show('median') && marker(md, 'med', 'median', 26)}
        {show('mean') && marker(m, 'avg', 'mean', 12)}
        {show('box') && (
          <g className="boxplot" transform={`translate(0 ${top + 26})`}>
            <line x1={x(box.whiskers[0])} x2={x(box.q1)} y1={0} y2={0} />
            <line x1={x(box.q3)} x2={x(box.whiskers[1])} y1={0} y2={0} />
            {box.whiskers.map((v, i) => (
              <line key={i} x1={x(v)} x2={x(v)} y1={-10} y2={10} />
            ))}
            <rect x={x(box.q1)} width={x(box.q3) - x(box.q1)} y={-16} height={32} />
            <line className="mid" x1={x(box.median)} x2={x(box.median)} y1={-16} y2={16} />
            {box.outliers.map((v, i) => (
              <circle key={i} className="out" cx={x(v)} cy={0} r={5} />
            ))}
          </g>
        )}
        {shown.map((v, i) => (
          <circle
            key={i}
            className={'pt' + (show('box') && (v < box.low || v > box.high) ? ' out' : '')}
            cx={x(v)}
            cy={top - 9 - stack[i] * 16}
            r={6.5}
            tabIndex={demo.transform ? undefined : 0}
            role={demo.transform ? undefined : 'slider'}
            aria-label={`Value ${i + 1}`}
            aria-valuenow={v}
            aria-valuemin={min}
            aria-valuemax={max}
            onPointerDown={
              demo.transform
                ? undefined
                : (e) => {
                    e.currentTarget.setPointerCapture(e.pointerId)
                    setDrag(i)
                  }
            }
            onPointerMove={(e) => drag === i && move(i, atPointer(e))}
            onPointerUp={() => setDrag(null)}
            onPointerCancel={() => setDrag(null)}
            onKeyDown={(e) => {
              const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]
              if (d && !demo.transform) {
                e.preventDefault()
                move(i, data[i] + d)
              }
            }}
          />
        ))}
      </svg>
      <div className="vars" aria-live="polite">
        <span className="var">
          <b>n</b> = {shown.length}
        </span>
        {show('mean') && (
          <span className="var">
            <b>mean</b> = {fmt(m)}
          </span>
        )}
        {show('median') && (
          <span className="var">
            <b>median</b> = {fmt(md)}
          </span>
        )}
        {show('sd') && (
          <span className="var">
            <b>s</b> = {fmt(s)}
          </span>
        )}
        {show('box') &&
          [
            ['min', box.min],
            ['Q₁', box.q1],
            ['Q₃', box.q3],
            ['max', box.max],
            ['IQR', box.iqr],
          ].map(([k, v]) => (
            <span key={k} className="var">
              <b>{k}</b> = {fmt(v)}
            </span>
          ))}
      </div>
      {show('box') && (
        <p className="hint">
          Outlier fences: below {fmt(box.low)} or above {fmt(box.high)}. Outliers now: {box.outliers.length ? box.outliers.map(fmt).join(', ') : 'none'}.
        </p>
      )}
      {demo.transform && (
        <div className="sliders">
          <label>
            Add a = {a}
            <input
              type="range"
              min={demo.transform.a[0]}
              max={demo.transform.a[1]}
              value={a}
              onChange={(e) => {
                setA(Number(e.target.value))
                onDone()
              }}
            />
          </label>
          <label>
            Multiply by b = {b}
            <input
              type="range"
              min={1}
              max={demo.transform.b}
              value={b}
              onChange={(e) => {
                setB(Number(e.target.value))
                onDone()
              }}
            />
          </label>
        </div>
      )}
      <Note text={demo.note} />
      <button
        className="link"
        onClick={() => {
          setData(demo.data)
          setA(0)
          setB(1)
        }}
      >
        Reset
      </button>
    </>
  )
}

function Histogram({ demo, onDone }) {
  const [pick, setPick] = useState(0)
  const [w, setW] = useState(0)
  const W = plotWidth()
  const set = demo.sets[pick]
  const width = demo.widths[w]
  const bars = bins(set.data, demo.start, width)
  const tallest = Math.max(...bars.map((r) => r.count))
  const step = (W - 40) / bars.length
  const H = 200
  return (
    <>
      {demo.sets.length > 1 && (
        <div className="tabs">
          {demo.sets.map((s, i) => (
            <button
              key={i}
              className={'tab' + (pick === i ? ' on' : '')}
              onClick={() => {
                setPick(i)
                onDone()
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
      <svg className="plot" viewBox={`0 0 ${W} ${H + 30}`} role="img" aria-label={`Histogram: ${bars.map((r) => `${r.count} from ${r.from}`).join(', ')}`}>
        {bars.map((r, i) => {
          const h = (r.count / tallest) * (H - 24)
          return (
            <g key={i}>
              <rect className="bar-fill" x={20 + i * step} width={step} y={H - h} height={h} />
              <text x={20 + (i + 0.5) * step} y={H - h - 5}>
                {r.count}
              </text>
              {i % Math.ceil(30 / step) === 0 && (
                <text className="mute" x={20 + i * step} y={H + 18}>
                  {r.from}
                </text>
              )}
            </g>
          )
        })}
        <text className="mute" x={20 + bars.length * step} y={H + 18}>
          {demo.start + bars.length * width}
        </text>
        <line className="axis" x1={20} x2={W - 20} y1={H} y2={H} />
      </svg>
      {demo.widths.length > 1 && (
        <div className="sliders">
          <label>
            Class width = {width}
            <input
              type="range"
              min={0}
              max={demo.widths.length - 1}
              value={w}
              onChange={(e) => {
                setW(Number(e.target.value))
                onDone()
              }}
            />
          </label>
        </div>
      )}
      <div className="vars">
        <span className="var">
          <b>mean</b> = {fmt(mean(set.data))}
        </span>
        <span className="var">
          <b>median</b> = {fmt(median(set.data))}
        </span>
      </div>
      <Note text={set.note} />
    </>
  )
}

function Stemplot({ demo, onDone }) {
  const [n, setN] = useState(0)
  const [sort, setSort] = useState(false)
  const all = demo.data.length
  const last = n ? demo.data[n - 1] : null
  useEffect(() => {
    if (n === all) onDone()
  }, [n])
  return (
    <>
      <p className="data">
        {demo.data.map((v, i) => (
          <span key={i} className={i === n - 1 ? 'now' : i < n ? 'used' : ''}>
            {v}
          </span>
        ))}
      </p>
      <table className="stemplot">
        <tbody>
          {stems(demo.data, demo.data.slice(0, n), sort).map((r) => (
            <tr key={r.stem} className={last != null && Math.floor(last / 10) === r.stem ? 'now' : ''}>
              <th>{r.stem}</th>
              <td>{r.leaves.join(' ')}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="note">{last == null ? <Rich text={demo.note} /> : `${last} → stem ${Math.floor(last / 10)}, leaf ${last % 10}`}</div>
      <div className="stepper">
        <button className="btn" disabled={n === 0} onClick={() => setN(n - 1)}>
          Back
        </button>
        <button className="btn" onClick={() => setN(all)}>
          Place all
        </button>
        <label>
          <input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} /> Order leaves
        </label>
        <button className="btn primary" disabled={n === all} onClick={() => setN(n + 1)}>
          Next value
        </button>
      </div>
    </>
  )
}

const HUES = ['#1971c2', '#e8590c', '#2f9e44', '#9c36b5', '#f08c00', '#0c8599']

function Bars({ demo, onDone }) {
  const [kind, setKind] = useState('bar')
  const [percent, setPercent] = useState(false)
  const total = demo.items.reduce((s, i) => s + i.count, 0)
  const top = Math.max(...demo.items.map((i) => i.count))
  const value = (i) => (percent ? `${fmt((i.count / total) * 100)}%` : String(i.count))
  const tab = (on, text, click) => (
    <button
      className={'tab' + (on ? ' on' : '')}
      onClick={() => {
        click()
        onDone()
      }}
    >
      {text}
    </button>
  )
  let turn = 0
  const point = (t) => `${110 + 100 * Math.sin(t * 2 * Math.PI)} ${110 - 100 * Math.cos(t * 2 * Math.PI)}`
  return (
    <>
      <div className="tabs">
        {tab(kind === 'bar', 'Bar graph', () => setKind('bar'))}
        {tab(kind === 'pie', 'Pie chart', () => setKind('pie'))}
        {tab(percent, percent ? 'Showing percents' : 'Showing counts', () => setPercent(!percent))}
      </div>
      {kind === 'pie' && (
        <svg className="plot pie" viewBox="0 0 220 220" role="img" aria-label="Pie chart">
          {demo.items.map((it, i) => {
            const from = turn
            turn += it.count / total
            return <path key={i} fill={HUES[i % HUES.length]} d={`M110 110 L${point(from)} A100 100 0 ${it.count / total > 0.5 ? 1 : 0} 1 ${point(turn)} Z`} />
          })}
        </svg>
      )}
      <div className="barlist">
        {demo.items.map((it, i) => (
          <div key={i} className="barrow">
            <span>
              <i style={{ background: HUES[i % HUES.length] }} />
              {it.label}
            </span>
            <span className="track">{kind === 'bar' && <i style={{ width: `${(it.count / top) * 100}%`, background: HUES[i % HUES.length] }} />}</span>
            <b>{value(it)}</b>
          </div>
        ))}
      </div>
      <p className="hint">Total: {total}</p>
      <Note text={demo.note} />
    </>
  )
}

export const STAT_DEMOS = { points: Points, histogram: Histogram, stemplot: Stemplot, bars: Bars }
