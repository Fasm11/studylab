// node tools/stats.test.mjs — checks the demo maths against worked examples from the textbook slides.
import assert from 'node:assert/strict'
import { bins, boxStats, mean, median, sd, stems } from '../src/engine/stats.js'

const start = [16, 4, 5, 6, 5, 7, 12, 19, 10, 2, 25, 19, 38, 5, 24, 8, 6, 5, 53, 32, 13, 49, 11, 17]
assert.equal(mean(start).toFixed(3), '16.292')
assert.equal(median(start), 11.5)
const b = boxStats(start)
assert.deepEqual([b.min, b.q1, b.q3, b.max, b.iqr], [2, 5.5, 21.5, 53, 16])
assert.deepEqual(b.outliers, [49, 53])
assert.deepEqual(b.whiskers, [2, 38])

const pets = [1, 3, 4, 4, 4, 5, 7, 8, 9]
assert.equal(sd(pets).toFixed(2), '2.55')
assert.deepEqual([boxStats(pets).q1, boxStats(pets).q3], [3.5, 7.5]) // odd n: median left out

assert.deepEqual(bins([75, 84, 85, 100], 75, 10).map((x) => x.count), [2, 1, 1])
assert.deepEqual(stems([21, 9, 25], [25, 21], true), [{ stem: 0, leaves: [] }, { stem: 1, leaves: [] }, { stem: 2, leaves: [1, 5] }])
console.log('stats ok')
