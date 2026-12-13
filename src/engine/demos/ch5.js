// Chapter 5 demos: the maths (also used by the components) and the checks on pack data.

// Standard Normal cumulative probability (Abramowitz and Stegun 7.1.26, error below 1e-6).
export function normalCdf(z) {
  const x = Math.abs(z) / Math.SQRT2
  const t = 1 / (1 + 0.3275911 * x)
  const erf = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)
  return z < 0 ? (1 - erf) / 2 : (1 + erf) / 2
}

export const normalPdf = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI))

// P(X = k) for k = 0..n, built in logs so that large n does not underflow.
export function binomial(n, p) {
  let log = n * Math.log(1 - p)
  const out = [Math.exp(log)]
  for (let k = 1; k <= n; k++) {
    log += Math.log(((n - k + 1) / k) * (p / (1 - p)))
    out.push(Math.exp(log))
  }
  return out
}

const isStr = (x) => typeof x === 'string'
const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const chance = (p) => Number.isFinite(p) && p >= 0.01 && p <= 0.99
const list = (a, max, ok) => Array.isArray(a) && a.length >= 1 && a.length <= max && a.every(ok)
const size = (n) => Number.isInteger(n) && n >= 1 && n <= 400 // 1000 samples of 400 is the most one tap draws
const spread = (s) => num(s) && s >= 0.001
const SHAPES = ['normal', 'uniform', 'skewed', 'peaks']

export default {
  ch5_sampling: (d) =>
    isStr(d.note) && list(d.sizes, 8, size) &&
    list(d.pops, 6, (p) => p && isStr(p.label) && (p.kind === 'yesno' ? chance(p.p) : SHAPES.includes(p.kind) && num(p.mean) && spread(p.sd))),
  ch5_binomial: (d) =>
    isStr(d.note) && Number.isInteger(d.max) && d.max >= 1 && d.max <= 500 && Number.isInteger(d.n) && d.n >= 1 && d.n <= d.max &&
    chance(d.p) && Number.isInteger(d.k) && d.k >= 0 && d.k <= d.n && ['eq', 'le', 'ge'].includes(d.mode),
  ch5_mean: (d) =>
    isStr(d.note) && isStr(d.unit) && num(d.mean) && spread(d.sd) && list(d.sizes, 8, size) && ['above', 'below'].includes(d.side) &&
    d.cut != null && [d.cut.min, d.cut.max, d.cut.step, d.cut.start].every(num) && d.cut.step > 0 && d.cut.min < d.cut.max &&
    d.cut.start >= d.cut.min && d.cut.start <= d.cut.max,
}
