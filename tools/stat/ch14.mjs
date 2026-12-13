// Section 1.4: lessons from the lecture slides, questions from the tutorial.
import { concept, img, picker, q, text } from './helpers.mjs'
import { invPhi } from '../../src/engine/demos/ch14.js'

// ---------- tutorial questions ----------
// The deck numbers these 1.3-1 … 1.3-10 (old section numbering). The "14-" keeps ids apart from chapter 1.
const n = (i) => `14-1.3-${i}`
const cholesterol = 'Cholesterol levels of young women aged 20 to 34 are approximately Normal with mean 185 mg/dl and standard deviation 39 mg/dl.'

const Q = Object.fromEntries(
  [
    [1, 'The time for college freshmen to complete a standardized placement exam has a Normal distribution with a mean of 62 minutes and a standard deviation of 8 minutes. If students are given one hour, the proportion of students who will complete the exam is about:',
      ['0.25.', '0.40.', '0.60.'], 1,
      'One hour is 60 minutes. z = (60 − 62) / 8 = −0.25, and Table A gives 0.4013 to the left of it.'],
    [2, 'Scores on a university examination are Normally distributed with a mean of 62 and a standard deviation of 11. If the top 10% of students are given an A, what is the lowest mark that still earns an A?',
      ['63.28', '70.97', '76.08'], 2,
      'Top 10% means area 0.90 to the left, so z = 1.28. Then x = 62 + 1.28 × 11 = 76.08.'],
    [3, 'The lifetime of a 2-volt non-rechargeable battery in constant use has a Normal distribution with a mean of 516 hours and a standard deviation of 20 hours. The proportion of batteries with lifetimes exceeding 520 hours is approximately:',
      ['0.2000.', '0.5793.', '0.4207.'], 2,
      'z = (520 − 516) / 20 = 0.20. Table A gives 0.5793 to the left, so the area to the right is 1 − 0.5793 = 0.4207.'],
    [4, 'John and his father Bob ran a 5K race in different age groups. John finished in 19 minutes and Bob in 20 minutes. Times in John\'s 20–40 group are Normal with mean 18 and standard deviation 0.7 minutes. Times in Bob\'s 40–60 group are Normal with mean 19 and standard deviation 2 minutes. How did they fare relative to their age groups? (In running, a lower time is better.)',
      ['John did better.', 'Bob did better.', 'They both did relatively the same.'], 1,
      'John: z = (19 − 18) / 0.7 = 1.43. Bob: z = (20 − 19) / 2 = 0.5. Both were slower than average, but Bob by far fewer standard deviations, so Bob did better.'],
    [5, 'IQ scores are Normally distributed with mean 100 and standard deviation 15. School districts often require a score in the top 5% for "gifted and talented" programs. What is the minimum qualifying score?',
      ['130', '125', '115'], 1,
      'Top 5% means area 0.95 to the left, so z ≈ 1.645. Then x = 100 + 1.645 × 15 = 124.7, about 125.'],
    [6, `${cholesterol} About what percent of these women have levels below 150 mg/dl?`,
      ['90%', '18.5%', '81.5%'], 1,
      'z = (150 − 185) / 39 = −0.90. Table A gives 0.1841, about 18.5% (software, without rounding z, gives 18.47%).'],
    [7, `${cholesterol} For middle-aged men they are Normal with mean 222 mg/dl and standard deviation 37 mg/dl. Sandy, a young woman, has a level of 220. Her father has 250. Who has **relatively** higher cholesterol?`,
      ['Sandy', 'Sandy\'s father', 'Impossible to tell because of the scaling'], 0,
      'Sandy: z = (220 − 185) / 39 = 0.90. Father: z = (250 − 222) / 37 = 0.76. Sandy is farther above her own group\'s mean.'],
    [8, 'A random variable has a flat (uniform) density curve: it has the same height everywhere from 1 to 3 and is zero elsewhere. The height of the density curve is:',
      ['1', '2', '1/2'], 2,
      'The total area must be 1. The rectangle is 2 wide, so its height is 1/2.'],
    [9, 'A random variable X has a flat (uniform) density curve of height 1 from 0 to 1. What is the chance that X is more than 0.7?',
      ['0.3', '0.7', '1'], 0,
      'The chance is the area to the right of 0.7: width 0.3 × height 1 = 0.3.'],
    [10, 'A random variable X has a triangular distribution from 3 to 6. What value of h makes this a true density curve? (Area of a triangle = 0.5 × base × height.)',
      ['2/3', '3/2', '1/2'], 0,
      'The base is 6 − 3 = 3. Set 0.5 × 3 × h = 1, so h = 2/3.',
      img('ch14-triangle', 'Triangle-shaped density curve that starts at 3, peaks at height h and ends at 6.')],
  ].map(([i, prompt, options, right, explain, figure]) => [i, q(n(i), prompt, options, right, explain, figure)]),
)
const qs = picker(Q)

// ---------- data for the quantile plots (made up to show each shape) ----------
const ranks = Array.from({ length: 50 }, (_, i) => (i + 0.5) / 50)
const round1 = (v) => Math.round(v * 10) / 10
const bell = ranks.map((p, i) => round1(70 + 2.8 * invPhi(p) + 0.4 * Math.sin(i * 7)))
const skewed = ranks.map((p) => Math.round(40 - 100 * Math.log(1 - p)))

// ---------- interactive lessons ----------
const L = [
  {
    id: 'ch14_density', title: 'Density curves',
    steps: [
      concept('From histogram to curve', [
        'Always plot your data, look for the overall pattern, then summarize center and spread. Sometimes the pattern is so regular that a smooth curve can describe it.',
        'These are vocabulary scores of 947 seventh graders. The curve is a **mathematical model** for the distribution.',
        'The shaded bars hold a proportion of 0.303 of the scores. The area under the curve to the left of 6.0 is 0.293.',
      ], { img: img('ch14-vocab', 'Histogram of vocabulary scores with a smooth bell-shaped curve over it. Bars up to 6.0 are shaded.') }),
      concept('What makes a density curve', [
        'A **density curve** is always on or above the horizontal axis and has an area of **exactly 1** under it.',
        'The area above a range of values is the **proportion** of observations that fall in that range.',
        'Move the value and read the shaded area.',
      ], {
        demo: {
          type: 'ch14_normal', view: 'area', mu: 6.84, sd: 1.55, modes: ['below', 'above', 'between'], a: 6, b: 8, step: 0.01,
          note: 'At 6.0, z rounded to −0.54 gives 0.2946 from the table, close to the 0.293 on the slide. The two areas "below" and "above" always add to 1.',
        },
      }),
      ...qs(8, 9, 10),
    ],
  },
  {
    id: 'ch14_center', title: 'Median and mean of a curve',
    steps: [
      concept('Two kinds of center', [
        'The **median** of a density curve is the **equal-areas point**: half the area is on each side.',
        'The **mean** is the **balance point**: where the curve would balance if it were made of solid material.',
        'Move the support under each curve.',
      ], { demo: { type: 'ch14_balance', note: 'Symmetric: median and mean are the same point. Skewed: the mean is pulled from the median toward the long tail.' } }),
      concept('Data or model?', [
        'Computed from actual observations: mean **x̄** and standard deviation **s**.',
        'For the distribution described by a density curve: mean **μ** ("mu") and standard deviation **σ** ("sigma").',
      ]),
    ],
  },
  {
    id: 'ch14_curves', title: 'Normal curves and 68–95–99.7',
    steps: [
      concept('Normal distributions', [
        '**Normal curves** are symmetric, single-peaked and bell-shaped. We write **N(μ, σ)**.',
        'The mean μ is the center. The standard deviation σ is the distance from the center to the points where the curve changes how it bends.',
        'Change μ and σ. The dashed lines mark μ − σ, μ and μ + σ.',
      ], { demo: { type: 'ch14_normal', view: 'shape', mu: 0, sd: 1, note: 'μ slides the curve. σ spreads it out: a wider curve must be lower, because the area stays 1.' } }),
      concept('The 68-95-99.7 rule', [
        'In any Normal distribution, about **68%** of observations fall within σ of μ, **95%** within 2σ and **99.7%** within 3σ.',
        'ITBS vocabulary scores of 7th graders in Gary, Indiana, are close to N(6.84, 1.55).',
      ], {
        demo: {
          type: 'ch14_normal', view: 'rule', mu: 6.84, sd: 1.55,
          note: 'The scores are symmetric about 6.84, so what is left outside the shading splits equally between the two tails.',
        },
      }),
      concept('Using the rule', ['Two questions about N(6.84, 1.55).'], {
        demo: {
          type: 'trace',
          code: text('Below 3.74?\n  3.74 = 6.84 - 2(1.55)\n  (100% - 95%) / 2 = 2.5%\nBetween 5.29 and 9.94?\n  5.29 = 6.84 - 1.55,  9.94 = 6.84 + 2(1.55)\n  68% + (95% - 68%) / 2 = 81.5%'),
          frames: [
            { line: 2, note: '3.74 is two standard deviations below the mean.' },
            { line: 3, note: '5% lies outside ±2σ, and half of it is in the lower tail.' },
            { line: 5, note: 'One endpoint is 1σ below the mean, the other 2σ above.' },
            { line: 6, note: 'Take the middle 68%, then add the strip between +1σ and +2σ: 13.5%.' },
          ],
        },
      }),
    ],
  },
  {
    id: 'ch14_z', title: 'z-scores and Table A',
    steps: [
      concept('Standardizing', [
        'All Normal distributions are the same if we measure in units of σ from the mean μ.',
        'The **z-score** of a value x is **z = (x − μ) / σ**: how many standard deviations x is above (positive) or below (negative) the mean.',
        'For men\'s heights N(70, 2.8), a man 74 inches tall has z = (74 − 70) / 2.8 = 1.43.',
        'z-scores let you compare values from different distributions.',
      ]),
      concept('The standard Normal table', [
        'Standardized values follow the **standard Normal distribution** N(0, 1).',
        '**Table A** gives the area **to the left** of z. For z = 0.81, find row 0.8 and column .01: 0.7910.',
        'Between −1.25 and 0.81: 0.7910 − 0.1056 = 0.6854. You get the same from 1 − (0.1056 + 0.2090).',
      ], {
        demo: {
          type: 'ch14_normal', view: 'area', mu: 0, sd: 1, modes: ['below', 'above', 'between'], a: 0.81, b: 2, step: 0.01,
          note: 'Choose **between** and set the values to −1.25 and 0.81 to reproduce 0.6854.',
        },
      }),
      ...qs(4, 7),
    ],
  },
  {
    id: 'ch14_forward', title: 'Finding proportions',
    steps: [
      concept('How to solve a Normal problem', [
        '1. State the problem in terms of the variable x.',
        '2. Draw the curve and shade the area you want.',
        '3. **Standardize** x to z.',
        '4. Use **Table A**, and the fact that the total area is 1.',
        '5. Write the conclusion in the context of the problem.',
      ]),
      concept('Practice the picture', [
        'Heights of men aged 18–24 are N(70, 2.8) inches. What proportion are taller than 74 inches?',
        'z = 1.43, the table gives 0.9236 to the left, so 1 − 0.9236 = **0.0764** are taller.',
      ], {
        demo: {
          type: 'ch14_normal', view: 'area', mu: 70, sd: 2.8, modes: ['above', 'below', 'between'], a: 74, b: 75, step: 0.1,
          note: 'The table only knows left-hand areas. For "above", subtract from 1. For "between", subtract the smaller area from the larger.',
        },
      }),
      ...qs(1, 3, 6),
    ],
  },
  {
    id: 'ch14_inverse', title: 'Working backwards',
    steps: [
      concept('From a proportion to a value', [
        'Heights are N(70, 2.8). How tall is a man who is taller than exactly 10% of men aged 18–24?',
        'Find the area closest to 0.10 **inside** Table A, read off z, then **unstandardize**: **x = μ + zσ**.',
      ], {
        demo: {
          type: 'trace',
          code: text('area to the left = 0.10\nclosest table entry: 0.1003\nz = -1.28\nx = 70 + (-1.28)(2.8)\nx = 66.42 inches'),
          frames: [
            { line: 1, note: 'We know the area and want the height.' },
            { line: 2, note: 'Search the body of Table A, not the margins.' },
            { line: 3, note: 'Row −1.2 and column .08.' },
            { line: 4, note: 'Go 1.28 standard deviations below the mean.' },
            { line: 5, note: 'A man about 66.42 inches tall or shorter is in the lowest 10%.' },
          ],
        },
      }),
      concept('Try other percentages', [
        'Table A measures area from the left. So the "top 10%" means area 0.90 to the left.',
      ], {
        demo: {
          type: 'ch14_normal', view: 'inverse', mu: 70, sd: 2.8, p: 10,
          note: 'Heights of men aged 18–24, N(70, 2.8). Switch to **top** and watch the sign of z change. z is rounded to two decimals here.',
        },
      }),
      ...qs(2, 5),
    ],
  },
  {
    id: 'ch14_quantile', title: 'Normal quantile plots',
    steps: [
      concept('Is it really Normal?', [
        'Rank the data, turn each percentile rank into a z-score, and plot the data (vertical) against the z-scores (horizontal).',
        'Points close to a **straight line** mean the distribution is close to Normal. A systematic bend means it is not. **Outliers** sit far from the overall pattern.',
        'Software draws these for you. Compare the shapes, each with its histogram.',
      ], {
        demo: {
          type: 'ch14_quantile',
          sets: [
            { label: 'Close to Normal', data: bell, note: 'The points follow the line, apart from small wiggles.' },
            { label: 'Right-skewed', data: skewed, note: 'The plot curves upward: the largest values are far above where a Normal distribution would put them.' },
            { label: 'Left-skewed', data: skewed.map((v) => 600 - v), note: 'The curve bends the other way: the smallest values are far below the line.' },
            { label: 'With outliers', data: [...bell.slice(2), 83, 85], note: 'Most points are straight, but two stand far above the pattern.' },
          ],
        },
      }),
    ],
  },
]

export default [{ key: 'ch14_1', title: '1.4 Density curves', subtitle: 'Normal distributions, z-scores and Table A', icon: '🔔', color: '#9c36b5', lessons: L }]
