// Field checks for the Chapter 4 demo types. Limits keep a bad pack from freezing the page.
const isStr = (x) => typeof x === 'string'
const num = (x) => Number.isFinite(x) && Math.abs(x) <= 1e6
const list = (a, least, most) => Array.isArray(a) && a.length >= least && a.length <= most && a.every(num)
const prob = (p) => num(p) && p >= 0 && p <= 1

// values with their probabilities, which must add to 1
const model = (d) => list(d.values, 2, 31) && list(d.probs, 2, 31) && d.values.length === d.probs.length && d.probs.every(prob) && Math.abs(d.probs.reduce((s, p) => s + p, 0) - 1) < 0.005

export const DICE_EVENTS = {
  four: ['at least one 4', (a, b) => a === 4 || b === 4],
  first4: ['first die is 4', (a) => a === 4],
  over8: ['sum is greater than 8', (a, b) => a + b > 8],
  seven: ['sum is 7', (a, b) => a + b === 7],
  double: ['both dice match', (a, b) => a === b],
  low: ['sum is at most 4', (a, b) => a + b <= 4],
}
const event = (k) => Object.hasOwn(DICE_EVENTS, k)

export default {
  ch4_longrun: (d) => model(d) && Number.isInteger(d.max) && d.max >= 100 && d.max <= 10000 && isStr(d.name) && isStr(d.note),
  ch4_dist: (d) =>
    model(d) && d.values.every((v, i) => Number.isInteger(v) && (!i || v > d.values[i - 1])) && d.values[d.values.length - 1] - d.values[0] <= 30 && isStr(d.note),
  ch4_density: (d) => {
    const normal = d.shape === 'normal'
    if (!normal && d.shape !== 'uniform') return false
    if (normal && !(num(d.mean) && num(d.sd) && d.sd >= 0.001 && d.sd <= 1e5)) return false
    const [lo, hi] = normal ? [d.mean - 4 * d.sd, d.mean + 4 * d.sd] : [0, 1]
    return [d.from, d.to].every((x) => num(x) && x >= lo && x <= hi) && isStr(d.note)
  },
  ch4_dice: (d) => event(d.a) && (d.b === undefined || event(d.b)) && isStr(d.note),
  ch4_tree: (d) =>
    list(d.priors, 2, 20) && d.priors.every((p) => p > 0 && p < 1) && num(d.sens) && d.sens >= 0.5 && d.sens <= 1 && num(d.fp) && d.fp >= 0 && d.fp <= 0.5 &&
    Array.isArray(d.names) && d.names.length === 4 && d.names.every(isStr) && isStr(d.note),
}
