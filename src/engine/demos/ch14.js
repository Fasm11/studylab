// Chapter 1.4: Normal-curve maths and the field checks for the "ch14_" demo types.

export const density = (z) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)

// Area to the left of z under the standard Normal curve (Simpson's rule from 0).
export function phi(z) {
  const x = Math.max(-8, Math.min(8, z))
  const h = x / 200
  let s = density(0) + density(x)
  for (let i = 1; i < 200; i++) s += (i % 2 ? 4 : 2) * density(i * h)
  return 0.5 + (s * h) / 3
}

export function invPhi(p) {
  let lo = -8
  let hi = 8
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2
    if (phi(mid) < p) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

// Table A rounds z to 2 decimals and the area to 4, so hand answers and demos agree.
export const round2 = (z) => Math.round(z * 100) / 100 || 0
export const tableA = (z) => Math.round(phi(round2(z)) * 1e4) / 1e4

console.assert(tableA(0.81) === 0.791 && tableA(-1.25) === 0.1056 && round2(invPhi(0.1)) === -1.28, 'ch14: Normal table maths is wrong')

const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const isStr = (x) => typeof x === 'string'
const AREA_MODES = ['below', 'above', 'between']

export default {
  ch14_normal: (d) => {
    if (!num(d.mu) || !num(d.sd) || d.sd < 0.001 || d.sd > 1e5 || !isStr(d.note)) return false
    if (d.view === 'shape' || d.view === 'rule') return true
    if (d.view === 'inverse') return Number.isInteger(d.p) && d.p >= 1 && d.p <= 99
    const inside = (v) => num(v) && Math.abs(v - d.mu) <= 4 * d.sd
    return (
      d.view === 'area' && Array.isArray(d.modes) && d.modes.length > 0 && d.modes.every((m) => AREA_MODES.includes(m)) &&
      num(d.step) && d.step > 0 && (8 * d.sd) / d.step <= 5000 && inside(d.a) && inside(d.b) && d.a < d.b
    )
  },
  ch14_balance: (d) => isStr(d.note),
  ch14_quantile: (d) =>
    Array.isArray(d.sets) && d.sets.length >= 2 && d.sets.length <= 6 &&
    d.sets.every(
      (s) => s && isStr(s.label) && isStr(s.note) && Array.isArray(s.data) && s.data.length >= 5 && s.data.length <= 200 && s.data.every(num) && new Set(s.data).size > 1,
    ),
}
