// Chapter 2 demo types: field checks (default export) and the maths they draw (named exports).
//   ch2_scatter: drag points and watch r, the least-squares line and the residuals
//   ch2_table:   a two-way table read as counts, joint, row or column percents

// Sums, correlation and least-squares line. r and the line are null when they are not defined.
export function fit(points) {
  const n = points.length
  const mx = points.reduce((s, p) => s + p[0], 0) / n
  const my = points.reduce((s, p) => s + p[1], 0) / n
  let sxx = 0
  let syy = 0
  let sxy = 0
  for (const [x, y] of points) {
    sxx += (x - mx) ** 2
    syy += (y - my) ** 2
    sxy += (x - mx) * (y - my)
  }
  const flatX = sxx < 1e-12
  const b1 = flatX ? null : sxy / sxx
  return {
    mx,
    my,
    r: flatX || syy < 1e-12 ? null : Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy))),
    b1,
    b0: flatX ? null : my - b1 * mx,
  }
}

export const squares = (points, b0, b1) => points.reduce((s, [x, y]) => s + (y - b0 - b1 * x) ** 2, 0)

// Adds the total column and total row.
export function margins(counts) {
  const rows = counts.map((r) => [...r, r.reduce((s, v) => s + v, 0)])
  return [...rows, rows[0].map((_, j) => rows.reduce((s, r) => s + r[j], 0))]
}

// The number that cell (i, j) of the table with margins is divided by in a view.
export function base(full, view, i, j) {
  const R = full.length - 1
  const C = full[0].length - 1
  return view === 'row' ? full[i][C] : view === 'col' ? full[R][j] : full[R][C]
}

export const VIEWS = ['count', 'total', 'row', 'col']
export const SHOW = ['r', 'line', 'resid', 'resplot']

const isStr = (x) => typeof x === 'string'
const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const list = (a, least, most) => Array.isArray(a) && a.length >= least && a.length <= most
const axis = (a) => a && isStr(a.label) && num(a.min) && num(a.max) && num(a.step) && a.step > 0 && a.max - a.min >= a.step && (a.max - a.min) / a.step <= 5000
const inside = (v, a) => num(v) && v >= a.min && v <= a.max

export default {
  ch2_scatter: (d) =>
    list(d.show, 0, SHOW.length) && d.show.every((s) => SHOW.includes(s)) &&
    list(d.sets, 1, 10) &&
    d.sets.every((s) => s && isStr(s.label) && isStr(s.note) && axis(s.x) && axis(s.y) && list(s.points, 3, 100) && s.points.every((p) => list(p, 2, 2) && inside(p[0], s.x) && inside(p[1], s.y))),
  ch2_table: (d) =>
    list(d.rows, 2, 8) && d.rows.every(isStr) && list(d.cols, 2, 8) && d.cols.every(isStr) &&
    list(d.views, 1, VIEWS.length) && d.views.every((v) => VIEWS.includes(v)) &&
    list(d.sets, 1, 6) &&
    d.sets.every(
      (s) =>
        s && isStr(s.label) && isStr(s.note) && list(s.counts, d.rows.length, d.rows.length) &&
        s.counts.every((r) => list(r, d.cols.length, d.cols.length) && r.every((v) => Number.isInteger(v) && v >= 0 && v <= 1e6) && r.some((v) => v > 0)) &&
        d.cols.every((_, j) => s.counts.some((r) => r[j] > 0)), // an empty row or column would divide by zero
    ),
}
