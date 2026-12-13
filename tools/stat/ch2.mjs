// Chapter 2: lessons from the lecture slides, questions from the tutorial.
import { concept, img, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const gradeTable = [
  'Hours     A    B    C    D    E  Total',
  '< 5       2    3    7    4    5     21',
  '5 – 10    3    5    5    4    6     23',
  '> 10      6    5    3    4    2     20',
  'Total    11   13   15   12   13     64',
].join('\n')
const ratingTable = [
  'Rating    Sec 1  Sec 2  Sec 3  Sec 4  Total',
  'Positive     17     24      9     12     62',
  'Negative      8      5      7     10     30',
  'Neutral       9      6     16     16     47',
  'Total        34     35     32     38    139',
].join('\n')
const goalTable = ['        Good grades  Popular  Good at sports', 'Boys             96       32              94', 'Girls           295       45              40'].join('\n')

const houses =
  'For x = the prevailing mortgage interest rate and y = the number of new houses built per month in a Midwestern city, the least-squares line is **number of new houses = 672.89 − 30.65 × interest rate**, and r = 0.7. Assume a linear model is appropriate. '
const sections = 'A department head compares course evaluations for four sections of an introductory course, each taught by a different instructor. '
const table = (question, t) => ({ ...question, code: text(t) })

const Q = {
  '2.4-1': q('2.4-1', 'A chemist measured how many ml of a substance dissolve in water at different temperatures. The correlation was 0.87. Which interpretation is **true**?',
    ['87% of the variation in the amount of dissolved substance is explained by temperature.', 'Correlation cannot be computed because temperature is not a continuous variable.', '76% of the variation in the amount of dissolved substance is explained by temperature.'], 2,
    'The share of variation explained is r², not r: 0.87² = 0.757, or about 76%. Temperature is quantitative, so r can be computed.'),
  '2.4-3': q('2.4-3', 'The regression line to predict the average exam grade from hours of study is **ŷ = 15 + 5.6x**. The **slope** indicates:',
    ['for any student, an extra hour of study is predicted to increase the grade 5.6 points.', 'on average, an extra hour of study is predicted to increase the grade 5.6 points.', 'an extra hour of study will increase the grade 15 points.'], 1,
    'The slope is the change in the predicted (average) y for one more unit of x. It does not promise that change to any particular student. 15 is the intercept.'),
  '2.4-7': q('2.4-7', houses + 'Which description best represents the value of the **slope**?',
    ['When no new houses are being built, the interest rate equals 30.65%.', 'When the number of new houses being built increases by 1, the interest rate is expected to drop by 0.3065.', 'When the interest rate increases by 1%, the number of new houses being built is expected to drop by 30.65.', 'We cannot interpret the slope because we cannot build a negative number of new houses.'], 2,
    'The slope −30.65 is the change in predicted y (houses) when x (the rate) goes up by one unit, here one percentage point.'),
  '2.4-8': q('2.4-8', houses + 'Which interpretation is **most correct**?',
    ['There is no association between x and y.', 'Negative, fairly strong linear relationship. 70% of the variation in the number of new houses is explained by the interest rates.', 'Positive, fairly strong linear relationship. 70% of the variation in the number of new houses is explained by the interest rates.', 'Negative, fairly strong linear relationship. 49% of the variation in the number of new houses is explained by the interest rates.', 'Positive, fairly strong linear relationship. 49% of the variation in the number of new houses is explained by the interest rates.'], 3,
    'r² = 0.7² = 0.49, so 49% is explained. The slope is negative, so the relationship is negative. Note that the question as printed is inconsistent: r always has the same sign as the slope, so it should read r = −0.7.'),
  '2.4-9': q('2.4-9', 'Which statements about the least-squares regression line are **true**? (I) Its slope always has the same sign as the correlation. (II) It minimizes the sum of the squares of the residuals. (III) It maximizes the sum of the squares of the residuals.',
    ['I only', 'II only', 'I and II only', 'I and III only', 'I, II, and III'], 2,
    'b₁ = r·s_y / s_x and the standard deviations are positive, so b₁ and r share a sign (I). “Least squares” means the sum of squared residuals is as small as possible (II), so III is false.'),

  '2.5-4': q('2.5-4', 'In the graph, the **circled** point is',
    ['an influential point. Deleting it should reduce the correlation and improve the fit.', 'not an influential point because its y value is not unusually large or small.', 'an influential point. Deleting it should increase the estimate of the slope.'], 2,
    'The point is far out in the x direction and well below the pattern of the others, so it pulls the line down and flattens it. Without it the line is steeper, and the correlation goes up, not down.',
    img('ch2-influential', 'Scatterplot with x from 10 to 20. About twenty points rise together from (10.5, 16) to (16, 42). One circled point sits far to the right and low, at about (19.5, 22).')),

  '2.6-2': table(q('2.6-2', 'Children in grades 4 to 6 were asked what they would most like to do at school. The proportion of **girls** who chose “Be good in sports” is',
    ['40/380.', '40/134.', '40/602.'], 0,
    'Condition on girls: the denominator is the girls’ row total, 295 + 45 + 40 = 380. 40/134 is the share of sports choosers who are girls.'), goalTable),
  '2.6-4': table(q('2.6-4', 'The table shows final grade against reported study hours per week. The probability that a random student **both** earned a C **and** studied between 5 and 10 hours per week is',
    ['15/64.', '5/64.', '23/64.'], 1,
    '“Both … and” is a joint proportion: the single cell (5) over the grand total (64).'), gradeTable),
  '2.6-5': table(q('2.6-5', sections + 'What proportion of **all** students are in Section 1 **and** feel neutral about the professor?',
    ['0.0647', '0.1667', '0.4460'], 0,
    'A joint proportion: cell over grand total, 9 / 139 = 0.0647.'), ratingTable),
  '2.6-6': table(q('2.6-6', sections + 'What is the **marginal** proportion of positive ratings?',
    ['0.0647', '0.1667', '0.4460'], 2,
    'A marginal proportion uses a margin total: 62 / 139 = 0.4460.'), ratingTable),
  '2.6-7': table(q('2.6-7', sections + 'What is the **conditional** probability of a positive rating, given Section 3?',
    ['0.0047', '0.1667', '0.2813'], 2,
    'Given Section 3, only that column counts: 9 / 32 = 0.2813.'), ratingTable),
}
const qs = picker(Q)

// ---------- data for the demos ----------
const zip = (x, y) => x.map((v, i) => [v, y[i]])
const axis = (label, min, max, step = 1) => ({ label, min, max, step })

const body = [120, 187, 109, 103, 131, 165, 158, 116]
const pack = [26, 30, 26, 24, 29, 35, 31, 28]
const hikers = { x: axis('Body weight (lb)', 90, 200), y: axis('Backpack weight (lb)', 20, 40) }

// Point clouds with a chosen correlation: noise made uncorrelated with x, then mixed in.
function cloud(r) {
  let seed = 7
  const rand = () => (seed = (seed * 48271) % 2147483647) / 2147483647
  const gauss = () => Math.sqrt(-2 * Math.log(rand())) * Math.cos(2 * Math.PI * rand())
  const standard = (a) => {
    const m = a.reduce((s, v) => s + v, 0) / a.length
    const d = Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length)
    return a.map((v) => (v - m) / d)
  }
  const x = standard(Array.from({ length: 40 }, gauss))
  const e = standard(Array.from({ length: 40 }, gauss))
  const along = x.reduce((s, v, i) => s + v * e[i], 0) / 40
  const free = standard(e.map((v, i) => v - along * x[i]))
  return x.map((v, i) => [v, r * v + Math.sqrt(1 - r * r) * free[i]].map((z) => Math.round(Math.max(0, Math.min(10, 5 + 1.5 * z)) * 100) / 100))
}
const unit = { x: axis('x', 0, 10, 0.1), y: axis('y', 0, 10, 0.1) }
const rSets = [
  ...[0, -0.3, 0.5, -0.7, 0.9, -0.99].map((r) => ({ label: `r = ${String(r).replace('-', '−')}`, points: cloud(r), ...unit, note: 'The closer r is to −1 or 1, the closer the points lie to a straight line.' })),
  { label: 'Curve', points: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((v) => [v, 1 + (v - 5) ** 2 / 2]), ...unit, note: 'A perfect curved pattern, yet r = 0. Correlation only measures **linear** association.' },
  { label: 'One outlier', points: [[1, 1.2], [1.5, 2], [2, 1.6], [2.5, 2.8], [3, 2.6], [3.5, 3.9], [4, 3.6], [9.5, 0.5]], ...unit, note: 'Drag the far point back into the line of the others and watch r jump. r is **not resistant**.' },
]

const nea = [-94, -57, -29, 135, 143, 151, 245, 355, 392, 473, 486, 535, 571, 580, 620, 690]
const fat = [4.2, 3.0, 3.7, 2.7, 3.2, 3.6, 2.4, 1.3, 3.8, 1.7, 1.6, 2.2, 1.0, 0.4, 2.3, 1.1]
const neaAxis = axis('Nonexercise activity (calories)', -200, 800, 5)
const fatAxis = axis('Fat gain (kg)', -1, 5, 0.1)

const returning = [74, 66, 81, 52, 73, 62, 52, 45, 62, 46, 60, 46, 38]
const newBirds = [5, 6, 8, 11, 12, 15, 16, 17, 18, 18, 19, 20, 20]
const boats = [447, 460, 481, 498, 513, 512, 526, 559, 585, 614, 645, 675, 711, 719]
const manatees = [13, 21, 24, 16, 24, 20, 15, 34, 33, 33, 39, 43, 50, 47]

// Gesell Adaptive Score against age at first word, 21 children. The 18th is (42, 57), the 19th (17, 121).
const gesell = zip(
  [15, 26, 10, 9, 15, 20, 18, 11, 8, 20, 7, 9, 10, 11, 11, 10, 12, 42, 17, 11, 10],
  [95, 71, 83, 91, 102, 87, 93, 100, 104, 94, 113, 96, 83, 84, 102, 100, 105, 57, 121, 86, 100],
)
const words = { x: axis('Age at first word (months)', 0, 50), y: axis('Gesell score', 40, 140) }

const ten = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const bend = (label, ys, note) => ({ label, points: zip(ten, ys), x: axis('x', 0, 11, 0.1), y: axis('y', 0, 30, 0.1), note })

const smoking = {
  rows: ['Both parents smoke', 'One parent smokes', 'Neither smokes'],
  cols: ['Student smokes', 'Does not smoke'],
}

// ---------- interactive lessons ----------
const L = {
  variables: {
    id: 'ch2_variables', title: 'Explanatory and response variables',
    steps: [
      concept('Association', [
        'Many questions are about **pairs** of variables measured on the same cases.',
        'Two variables are **associated** if knowing the value of one tells you something about the other that you would not know otherwise.',
      ]),
      concept('Which variable explains which?', [
        'A **response** (dependent) variable measures an outcome of a study.',
        'An **explanatory** (independent) variable explains or causes changes in the response.',
        'Tap each study.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Hikers', 'body weight   →   backpack weight', 'Explanatory: body weight', 'We ask whether heavier hikers carry heavier packs, so pack weight is the response.'],
            ['Exams', 'hours of study   →   exam grade', 'Explanatory: hours of study', 'The grade is the outcome we want to explain or predict.'],
            ['Just exploring', 'maths score   ↔   verbal score', 'No clear direction', 'Sometimes you only want to see how two variables move together. Then neither one has to be called explanatory.'],
          ].map(([label, t, result, note]) => ({ label, result, note, code: text(t) })),
        },
      }),
    ],
  },

  scatter: {
    id: 'ch2_scatterplot', title: 'Scatterplots',
    steps: [
      concept('Making a scatterplot', [
        'A **scatterplot** shows two quantitative variables measured on the same individuals. Each individual is one point.',
        'Put the explanatory variable on the x-axis and the response on the y-axis, label and scale the axes, then plot.',
        'These are eight hikers. Drag a point, or focus it and use the arrow keys.',
      ], { demo: { type: 'ch2_scatter', show: [], sets: [{ label: 'Hikers', points: zip(body, pack), ...hikers, note: 'One hiker weighs 187 lb but carries only 30 lb. Which way does the rest of the group lean?' }] } }),
      concept('How to examine it', [
        'Look for the **overall pattern** and for striking **deviations** from it.',
        'Describe the pattern by its **direction** (positive or negative), **form** (linear or curved) and **strength** (how closely the points follow the form).',
        'An **outlier** falls outside the overall pattern.',
        'Positive association: above-average values of one variable tend to go with above-average values of the other. Negative: above-average goes with below-average.',
        'The hikers show a moderately strong, positive, linear relationship, with one possible outlier at 187 lb.',
      ]),
      concept('Adding a categorical variable', [
        'Use a different color or symbol for each category.',
        'Here each point is a US state, and the Southern states are highlighted. Notice also the curved form with two clusters.',
      ], { img: img('ch2-sat', 'Scatterplot of mean SAT verbal score against percent of high school graduates taking the SAT. Scores fall as the percent rises, in two clusters. Southern states are in orange and tend to lie slightly lower.') }),
      concept('When x is categorical', [
        'You cannot make a scatterplot, so compare the categories with **side-by-side boxplots**.',
        'Income rises with education level here, but do **not** call it a positive association: education is not a quantitative variable.',
      ], { img: img('ch2-income', 'Side-by-side boxplots of total income for five education levels, from not a high school graduate to advanced degree. The boxes move up and spread out as the level rises.') }),
    ],
  },

  correlation: {
    id: 'ch2_correlation', title: 'Correlation r',
    steps: [
      concept('A number for strength', [
        'Our eyes are poor judges of strength. The **correlation r** measures the direction and strength of a **linear** relationship between two quantitative variables.',
        'r = 1/(n − 1) × Σ ((xᵢ − x̄)/s_x) × ((yᵢ − ȳ)/s_y)',
        'r is always between −1 and 1. Its sign gives the direction. Near 0 means a very weak linear relationship, and ±1 only for points exactly on a line.',
        'Flip through these clouds.',
      ], { demo: { type: 'ch2_scatter', show: ['r'], sets: rSets } }),
      concept('Properties and cautions', [
        'r makes **no distinction** between explanatory and response variables.',
        'r has **no units** and does not change when you change the units of x or y.',
        'r needs both variables to be **quantitative**, and does not describe **curved** relationships.',
        'r is **not resistant**, and is not a complete summary: also report the means and standard deviations, and plot the data.',
      ]),
    ],
  },

  line: {
    id: 'ch2_line', title: 'Regression lines and prediction',
    steps: [
      concept('A line that predicts', [
        'A **regression line** describes how the response y changes as the explanatory variable x changes.',
        'It is written **ŷ = b₀ + b₁x**: b₁ is the **slope**, b₀ the **intercept**, and ŷ the **predicted** value of y.',
        'Example: the number of new adult birds joining a colony, predicted from the percent of adults that returned from the year before. Slide to 60%.',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['line'], predict: true,
          sets: [{ label: 'Birds', points: zip(returning, newBirds), x: axis('Percent of adults returning', 0, 100), y: axis('New adult birds', 0, 30), note: 'At x = 60 the line predicts about 14 new birds.' }],
        },
      }),
      concept('Reading the equation', [
        'Take the line y = 10 + 5x.',
        'At x = 5 it gives y = 10 + 5 × 5 = **35**.',
        'When x goes up by one unit, y goes up by **5**, the slope.',
        'The intercept, the value of y at x = 0, is **10**.',
      ]),
      ...qs('2.4-3', '2.4-7'),
    ],
  },

  leastsquares: {
    id: 'ch2_leastsquares', title: 'The least-squares line',
    steps: [
      concept('Smallest sum of squares', [
        'The **least-squares regression line** makes the sum of the squared **vertical** distances from the points to the line as small as possible.',
        'Try to beat it. Change your line’s slope and height, watch the red distances, then show the real one.',
      ], { demo: { type: 'ch2_scatter', show: ['line', 'resid'], guess: true, sets: [{ label: 'Hikers', points: zip(body, pack), ...hikers, note: 'No other straight line has a smaller sum of squares than the least-squares line.' }] } }),
      concept('Computing it from summaries', [
        'Slope: **b₁ = r · s_y / s_x**. Intercept: **b₀ = ȳ − b₁x̄**.',
        'Example: predict resting heart rate (beats per minute) from hours of exercise per week.',
      ], {
        demo: {
          type: 'trace',
          code: text('x (hours):       mean 8.9    s_x = 4.8\ny (heart rate):  mean 74.3   s_y = 7.2\nr = -0.88\nb1 = -0.88 × 7.2 / 4.8 = -1.32\nb0 = 74.3 - (-1.32) × 8.9 = 86.05\nŷ = 86.05 - 1.32x'),
          frames: [
            { line: 1, note: 'Summaries of the explanatory variable.' },
            { line: 2, note: 'Summaries of the response.' },
            { line: 3, note: 'A strong negative linear relationship.' },
            { line: 4, note: 'The slope has the same sign as r.' },
            { line: 5, note: 'This forces the line through the point (x̄, ȳ).' },
            { line: 6, note: 'Each extra hour of exercise goes with a predicted heart rate about 1.32 beats per minute lower.' },
          ],
        },
      }),
      concept('Three facts', [
        'A change of one standard deviation in x goes with a change of **r** standard deviations in ŷ.',
        'The line always passes through **(x̄, ȳ)**.',
        'The roles of x and y matter. Swap them and you get a **different line**, although r stays −0.779. Switch between the two below.',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['r', 'line'],
          sets: [
            { label: 'Fat from activity', points: zip(nea, fat), x: neaAxis, y: fatAxis, note: 'Fat gain = 3.505 − 0.00344 × activity.' },
            { label: 'Activity from fat', points: zip(fat, nea), x: fatAxis, y: neaAxis, note: 'Activity = 745.3 − 176.1 × fat gain. This is not the first equation solved for activity.' },
          ],
        },
      }),
      concept('Check your calculator', [
        'Some calculators and programs write ŷ = a + bx, others ŷ = ax + b.',
        'Before answering, make sure you know which of **a** and **b** is the slope on yours.',
      ]),
      ...qs('2.4-9'),
    ],
  },

  r2: {
    id: 'ch2_r2', title: 'Extrapolation and r²',
    steps: [
      concept('Extrapolation', [
        '**Extrapolation** is predicting far outside the range of x used to fit the line. Such predictions are often badly wrong.',
        'Sarah’s height (cm) was recorded from 36 to 60 months. Slide to 42 months, then to 360 months (age 30).',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['line'], predict: true,
          sets: [{ label: 'Sarah', points: zip([36, 48, 51, 54, 57, 60], [86, 90, 91, 93, 94, 95]), x: axis('Age (months)', 30, 390), y: axis('Height (cm)', 60, 220), note: 'The line says about 88 cm at 42 months, which is sensible, and about 210 cm at age 30, which is not: children stop growing.' }],
        },
      }),
      concept('Predicting manatee deaths', [
        'Powerboat registrations (in thousands) and manatee deaths in Florida: **ŷ = 0.125x − 41.4**.',
        'At 500,000 boats: 0.125 × 500 − 41.4 = **21.1**, roughly 21 manatees. What about 200,000 boats?',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['line'], predict: true,
          sets: [{ label: 'Manatees', points: zip(boats, manatees), x: axis('Powerboats (thousands)', 200, 750), y: axis('Manatee deaths', -20, 60), note: 'At 200 the line predicts a negative number of deaths. That is extrapolation.' }],
        },
      }),
      concept('The coefficient of determination', [
        '**r²** is the fraction of the variation in y that is explained by the least-squares regression of y on x.',
        'r = ±1 gives r² = 1: the line explains everything. r = −0.7 gives 0.49, about half. r = −0.3 gives only 0.09.',
        'For blood alcohol against number of beers, r = 0.87 and r² = 0.76: beers explain 76% of the variation, and the rest comes from something else.',
      ]),
      ...qs('2.4-1', '2.4-8'),
    ],
  },

  residuals: {
    id: 'ch2_residuals', title: 'Residuals and residual plots',
    steps: [
      concept('Residuals', [
        '**residual = observed y − predicted ŷ**',
        'Points above the line have positive residuals and points below have negative ones. For the least-squares line they always add to 0.',
        'A **residual plot** graphs the residuals against x. It works like a magnifying glass on the fit: compare these three.',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['line', 'resid', 'resplot'],
          sets: [
            bend('Good fit', [4, 8, 8, 13, 12, 17, 18, 19, 23, 24], 'The residuals scatter randomly around zero. A line is a good description.'),
            bend('Curved', [3, 8, 13, 16, 19, 20, 20, 18, 15, 11], 'The residuals arch: negative, positive, negative. The relationship is **not linear**.'),
            bend('Fanning out', [3, 5, 6, 9, 9, 15, 11, 21, 14, 27], 'The spread grows with x. Predictions are less precise where the residuals are wider.'),
          ],
        },
      }),
    ],
  },

  influential: {
    id: 'ch2_influential', title: 'Outliers, influence and lurking variables',
    steps: [
      concept('Outliers and influential points', [
        'An **outlier** lies outside the overall pattern. Outliers in the y direction have large residuals.',
        'A point is **influential** if removing it would markedly change the line. Outliers in the x direction often are.',
        'Gesell score against age at first word: compare the line with and without child 18.',
      ], {
        demo: {
          type: 'ch2_scatter', show: ['r', 'line'],
          sets: [
            { label: 'All 21 children', points: gesell, ...words, note: 'r² = 0.41. The point far to the right is child 18. The highest point, child 19, has a large residual.' },
            { label: 'Without child 18', points: gesell.filter(([x]) => x !== 42), ...words, note: 'r² falls to 0.11 and the line flattens: child 18 alone produced much of the relationship.' },
          ],
        },
      }),
      ...qs('2.5-4'),
      concept('Before you conclude', [
        'Correlation and regression describe only **linear** relationships, and both are affected by outliers. **Plot first.**',
        'Beware of **extrapolation**.',
        'A **lurking variable** is not among the variables studied but affects the relationship between them.',
        '**Association does not imply causation.** Ice cream sales and drownings rise together because of summer heat, not because one causes the other.',
      ]),
    ],
  },

  joint: {
    id: 'ch2_twoway', title: 'Two-way tables',
    steps: [
      concept('Two categorical variables', [
        'A **two-way table** counts cases by a **row variable** and a **column variable**. Each combination is a **cell**.',
        'The **margins** are the row and column totals.',
        'The **joint distribution** divides each cell by the grand total. A **marginal distribution** looks at one variable alone, using its totals.',
        'High school students in Arizona were asked whether they smoke and whether their parents do. Tap cells in each view.',
      ], {
        demo: {
          type: 'ch2_table', ...smoking, views: ['count', 'total'],
          sets: [{ label: 'Smoking', counts: [[400, 1380], [416, 1823], [188, 1168]], note: 'In **% of all**, the right column is the marginal distribution of parental smoking (33.1, 41.7, 25.2%), and the bottom row that of student smoking (18.7, 81.3%).' }],
        },
      }),
      ...qs('2.6-4', '2.6-5', '2.6-6'),
    ],
  },

  conditional: {
    id: 'ch2_conditional', title: 'Conditional distributions',
    steps: [
      concept('Within one group', [
        'A **conditional distribution** describes one variable among only those cases with a particular value of the other.',
        'Divide each count by its **row total** or **column total**, not by the grand total.',
        'Marginal distributions say nothing about the relationship. Comparing conditional distributions does.',
      ], {
        demo: {
          type: 'ch2_table', ...smoking, views: ['row', 'col'],
          sets: [{ label: 'Smoking', counts: [[400, 1380], [416, 1823], [188, 1168]], note: 'Read **% of row**: 22.5% of students smoke when both parents smoke, 18.6% when one does, and 13.9% when neither does.' }],
        },
      }),
      concept('Opinion and gender', [
        '4826 young adults rated their chance of being rich by age 30. Compare the two columns of **% of column**.',
        'Tap a cell in a row to see that answer’s percent for each gender below the table.',
      ], {
        demo: {
          type: 'ch2_table',
          rows: ['Almost no chance', 'Some, probably not', 'A 50-50 chance', 'A good chance', 'Almost certain'],
          cols: ['Female', 'Male'],
          views: ['col', 'total', 'count'],
          sets: [{ label: 'Opinion', counts: [[96, 98], [426, 286], [696, 720], [663, 758], [486, 597]], note: 'Men are somewhat more optimistic: 24.3% of men against 20.5% of women say “almost certain”.' }],
        },
      }),
      ...qs('2.6-2', '2.6-7'),
    ],
  },

  simpson: {
    id: 'ch2_simpson', title: 'Simpson’s paradox',
    steps: [
      concept('A reversal', [
        '**Simpson’s paradox**: an association that holds in every one of several groups can **reverse** when the groups are combined.',
        'The cause is a lurking variable that splits the data into those groups.',
        'College admissions: look at both schools together, then one at a time.',
      ], {
        demo: {
          type: 'ch2_table', rows: ['Men', 'Women'], cols: ['Accepted', 'Not accepted'], views: ['row', 'count'],
          sets: [
            { label: 'Combined', counts: [[198, 162], [88, 112]], note: 'Men 55%, women 44%. It looks as if men are favored.' },
            { label: 'Business school', counts: [[18, 102], [24, 96]], note: 'Men 15%, women 20%: women do better.' },
            { label: 'Art school', counts: [[180, 60], [64, 16]], note: 'Men 75%, women 80%: women do better here too.' },
          ],
        },
      }),
      concept('What happened?', [
        'The lurking variable is the **school applied to**.',
        'Art accepts most applicants and Business few. Most men applied to Art (240 of 360), while most women applied to Business (120 of 200).',
        'So the combined table does not show discrimination against women. Within each school, women were accepted at a higher rate.',
      ]),
    ],
  },
}

export default [
  { key: 'ch2_1', title: '2.1–2.3 Relationships', subtitle: 'Scatterplots and correlation', icon: '🔗', color: '#9c36b5', lessons: [L.variables, L.scatter, L.correlation] },
  { key: 'ch2_4', title: '2.4 Regression', subtitle: 'The least-squares line, prediction and r²', icon: '📈', color: '#1971c2', lessons: [L.line, L.leastsquares, L.r2] },
  { key: 'ch2_5', title: '2.5 Cautions', subtitle: 'Residuals, influential points, lurking variables', icon: '⚠️', color: '#e8590c', lessons: [L.residuals, L.influential] },
  { key: 'ch2_6', title: '2.6 Two-way tables', subtitle: 'Joint and conditional distributions, Simpson’s paradox', icon: '🧾', color: '#2f9e44', lessons: [L.joint, L.conditional, L.simpson] },
]
