// Field checks and maths for this chapter's demo types (names start with "ch6_").

// Area under the standard Normal curve to the left of x (power series, accurate to about 1e-12).
export function normCdf(x) {
  if (Math.abs(x) > 8) return x > 0 ? 1 : 0
  let term = x
  let sum = x
  for (let k = 3; Math.abs(term) > 1e-15; k += 2) {
    term *= (x * x) / k
    sum += term
  }
  return 0.5 + (sum * Math.exp((-x * x) / 2)) / Math.sqrt(2 * Math.PI)
}

// z* with central area c, to three decimals like the bottom row of Table D.
export function zStar(c) {
  let lo = 0
  let hi = 8
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (2 * normCdf(mid) - 1 < c) lo = mid
    else hi = mid
  }
  return Math.round(lo * 1000) / 1000
}

// z and P as worked by hand with Table A: z to two decimals, one tail area to four.
export function zTest({ mu0, sigma, n }, xbar, alt) {
  const z = Math.round(((xbar - mu0) / (sigma / Math.sqrt(n))) * 100) / 100 || 0
  const left = (v) => Math.round(normCdf(v) * 1e4) / 1e4
  const p = alt === '<' ? left(z) : alt === '>' ? left(-z) : Math.min(1, 2 * left(-Math.abs(z)))
  return { z, p: Math.round(p * 1e4) / 1e4 }
}

const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const size = (n) => Number.isInteger(n) && n >= 1 && n <= 1e6
const list = (a, ok) => Array.isArray(a) && a.length > 0 && a.length <= 8 && a.every(ok)

export default {
  ch6_ci: (d) =>
    num(d.mu) && num(d.sigma) && d.sigma > 0 && list(d.levels, (c) => num(c) && c >= 0.5 && c <= 0.999) && list(d.ns, size) && typeof d.note === 'string',
  ch6_test: (d) => {
    if (!(num(d.mu0) && num(d.sigma) && d.sigma > 0 && size(d.n) && ['<', '>', '!='].includes(d.alt) && typeof d.note === 'string')) return false
    if (!(Array.isArray(d.xbar) && d.xbar.length === 4 && d.xbar.every(num))) return false
    const [lo, hi, step, start] = d.xbar
    return step > 0 && hi > lo && (hi - lo) / step <= 1000 && start >= lo && start <= hi
  },
}
