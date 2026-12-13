// Chi-square maths and field checks for this chapter's demo types (names start with "ch9_").

// Complementary error function (Numerical Recipes, relative error about 1e-7).
function erfc(x) {
  const t = 1 / (1 + 0.5 * x)
  const poly = [-1.26551223, 1.00002368, 0.37409196, 0.09678418, -0.18628806, 0.27886807, -1.13520398, 1.48851587, -0.82215223, 0.17087277]
  return t * Math.exp(-x * x + poly.reduceRight((s, c) => s * t + c, 0))
}

// P(chi-square with df degrees of freedom >= x), exact series for a whole number df.
export function chiTail(x, df) {
  if (x <= 0) return 1
  const h = x / 2
  const odd = df % 2
  let term = odd ? Math.exp(-h) * Math.sqrt(h) * (2 / Math.sqrt(Math.PI)) : Math.exp(-h)
  let sum = odd ? erfc(Math.sqrt(h)) : 0
  for (let k = odd ? 1.5 : 1; k <= df / 2; k++) {
    sum += term
    term *= h / k
  }
  return Math.min(1, sum)
}

export function chiCritical(df, alpha = 0.05) {
  let lo = 0
  let hi = 200
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (chiTail(mid, df) > alpha) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export function chiDensity(x, df) {
  let gamma = df % 2 ? Math.sqrt(Math.PI) : 1
  for (let a = df % 2 ? 0.5 : 1; a < df / 2; a++) gamma *= a
  return (x ** (df / 2 - 1) * Math.exp(-x / 2)) / (2 ** (df / 2) * gamma)
}

const sum = (a) => a.reduce((s, v) => s + v, 0)

// Expected counts, contributions and the test for an r x c table of counts.
export function tableTest(counts) {
  const rows = counts.map(sum)
  const cols = counts[0].map((_, j) => sum(counts.map((r) => r[j])))
  const n = sum(rows)
  const expected = rows.map((r) => cols.map((c) => (r * c) / n))
  const parts = counts.map((r, i) => r.map((o, j) => (o - expected[i][j]) ** 2 / expected[i][j]))
  const chi = sum(parts.map(sum))
  const df = (rows.length - 1) * (cols.length - 1)
  const all = expected.flat()
  const smallest = Math.min(...all)
  const average = n / all.length
  const ok = rows.length === 2 && cols.length === 2 ? smallest >= 5 : average >= 5 && smallest >= 1
  return { rows, cols, n, expected, parts, chi, df, p: chiTail(chi, df), smallest, average, ok }
}

export function fitTest(counts, probs) {
  const n = sum(counts)
  const expected = probs.map((p) => p * n)
  const parts = counts.map((o, i) => (o - expected[i]) ** 2 / expected[i])
  const chi = sum(parts)
  const df = counts.length - 1
  return { n, expected, parts, chi, df, p: chiTail(chi, df), smallest: Math.min(...expected) }
}

// One random sample of size n from the claimed proportions.
export function drawSample(n, probs, random = Math.random) {
  const counts = probs.map(() => 0)
  for (let i = 0; i < n; i++) {
    let u = random()
    let k = 0
    while (k < probs.length - 1 && u >= probs[k]) u -= probs[k++]
    counts[k]++
  }
  return counts
}

const isStr = (x) => typeof x === 'string'
const list = (a, min, max, ok) => Array.isArray(a) && a.length >= min && a.length <= max && a.every(ok)
const count = (x) => Number.isInteger(x) && x >= 0 && x <= 10000

export default {
  ch9_table: (d) =>
    list(
      d.sets,
      1,
      6,
      (s) =>
        s && isStr(s.label) && isStr(s.note) && list(s.rows, 2, 6, isStr) && list(s.cols, 2, 5, isStr) &&
        list(s.counts, s.rows.length, s.rows.length, (r) => list(r, s.cols.length, s.cols.length, count)) &&
        // An empty row or column would give an expected count of 0.
        s.counts.every((r) => sum(r) > 0) && s.cols.every((_, j) => s.counts.some((r) => r[j] > 0)),
    ),
  ch9_fit: (d) =>
    list(
      d.sets,
      1,
      6,
      (s) =>
        s && isStr(s.label) && isStr(s.note) && list(s.cats, 2, 12, isStr) &&
        list(s.counts, s.cats.length, s.cats.length, count) && sum(s.counts) > 0 && sum(s.counts) <= 10000 &&
        list(s.probs, s.cats.length, s.cats.length, (p) => Number.isFinite(p) && p > 0) && Math.abs(sum(s.probs) - 1) < 1e-6,
    ),
  ch9_chisq: (d) =>
    isStr(d.note) &&
    list(d.examples, 1, 6, (e) => e && isStr(e.label) && Number.isInteger(e.df) && e.df >= 1 && e.df <= 20 && Number.isFinite(e.x) && e.x >= 0 && e.x <= 40),
}
