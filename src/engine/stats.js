// The small amount of statistics the live demos need. Quartiles follow the textbook rule:
// Q1 and Q3 are the medians of the halves, leaving the overall median out when n is odd.
const sorted = (a) => [...a].sort((x, y) => x - y)

export const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length

export function median(a) {
  const s = sorted(a)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

export const sd = (a) => {
  const m = mean(a)
  return Math.sqrt(a.reduce((s, x) => s + (x - m) ** 2, 0) / (a.length - 1))
}

// Five-number summary, the 1.5 × IQR fences, the whisker ends and the suspected outliers.
export function boxStats(a) {
  const s = sorted(a)
  const half = s.length >> 1
  const q1 = median(s.slice(0, half))
  const q3 = median(s.slice(s.length - half))
  const iqr = q3 - q1
  const low = q1 - 1.5 * iqr
  const high = q3 + 1.5 * iqr
  const inside = s.filter((x) => x >= low && x <= high)
  return {
    min: s[0],
    q1,
    median: median(s),
    q3,
    max: s[s.length - 1],
    iqr,
    low,
    high,
    whiskers: [inside[0], inside[inside.length - 1]],
    outliers: s.filter((x) => x < low || x > high),
  }
}

// Counts per class [from, from + width). The first class starts at `start`.
export function bins(a, start, width) {
  const n = Math.floor((Math.max(...a) - start) / width) + 1
  const counts = Array.from({ length: n }, () => 0)
  for (const x of a) counts[Math.floor((x - start) / width)]++
  return counts.map((count, i) => ({ from: start + i * width, count }))
}

// Stem = all but the last digit, leaf = last digit. Keeps the data order unless sortLeaves.
export function stems(all, placed, sortLeaves) {
  const lo = Math.floor(Math.min(...all) / 10)
  const hi = Math.floor(Math.max(...all) / 10)
  const rows = Array.from({ length: hi - lo + 1 }, (_, i) => ({ stem: lo + i, leaves: [] }))
  for (const x of placed) rows[Math.floor(x / 10) - lo].leaves.push(x % 10)
  if (sortLeaves) for (const r of rows) r.leaves.sort((x, y) => x - y)
  return rows
}
