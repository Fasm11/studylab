// Chapter 6: introduction to inference. Lessons from the lecture slides, questions from the tutorial.
import { concept, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const Q = {
  '6.1-1': q('6.1-1', 'A researcher wants to know if the average time in jail for robbery has increased from what it was when the average sentence was 7 years. He obtains data on 400 more-recent robberies and finds an average time served of 7.5 years. A 95% confidence interval for the average time served is (assume jail time follows a Normal distribution with standard deviation 3 years)',
    ['(7.25, 7.75).', '(7.21, 7.79).', '(7.11, 7.89).'], 1,
    'x̄ ± z*σ/√n = 7.5 ± 1.96 × 3/√400 = 7.5 ± 0.294, which gives (7.21, 7.79).'),
  '6.1-2': q('6.1-2', 'The manager at a movie theater would like to estimate the true mean amount of money spent by customers on popcorn only. He selects a simple random sample of 26 receipts and calculates a 92% confidence interval for true mean to be ($12.45, $23.32). The confidence interval can be interpreted to mean that, in the long run,',
    ['92% of similarly constructed intervals would contain the population mean.', '92% of similarly constructed intervals would contain the sample mean.', '92% of all customers who buy popcorn spend between $12.45 and $23.22.'], 0,
    'The confidence level describes the method: in the long run, 92% of the intervals it builds capture the population mean μ. Every interval contains its own sample mean, and the interval says nothing about what individual customers spend.'),
  '6.1-3': q('6.1-3', 'Lumber intended for building houses and other structures must be monitored for strength. A random sample of 25 specimens of Southern Pine is selected, and the mean strength is calculated to be 3700 pounds per square inch. Strengths are known to follow a Normal distribution with standard deviation 500 pounds per square inch. A 90% confidence interval for the true mean strength of Southern Pine is',
    ['(3200, 3647).', '(3402, 3794).', '(3536, 3865).'], 2,
    'For 90%, z* = 1.645. The margin is 1.645 × 500/√25 = 164.5, so the interval is 3700 ± 164.5, about (3536, 3865). Only this choice is centred at 3700.'),
  '6.1-4': q('6.1-4', 'You want to rent an unfurnished one-bedroom apartment in Boston next year. A 95% confidence interval for the true mean monthly rent of all one-bedroom apartments in Boston is (1263.64, 1536.36). What is the margin of error for this interval?',
    ['126.43', '136.36', '143.46'], 1,
    'The interval is estimate ± m, so m is half its length: (1536.36 − 1263.64) / 2 = 136.36.'),
  '6.1-5': q('6.1-5', 'A student curious about the average number of chocolate chips in a commercial brand of cookie estimated the standard deviation to be 8. If he wants to be 99% confident in his results, how many chocolate chip cookies will he need to sample to estimate the mean to within 2?',
    ['11', '107', '62'], 1,
    'n = (z*σ/m)² = (2.576 × 8 / 2)² = 106.2. Always round up, so he needs 107 cookies.'),
  '6.1-6': q('6.1-6', 'Lumber intended for building houses and other structures must be monitored for strength. Good lumber is known to have a standard deviation of 500 lb per square inch. At 80% confidence, what is the required sample size for the margin of error to be +/-250 lb?',
    ['6', '7', '8'], 1,
    'For 80%, z* = 1.282. n = (1.282 × 500 / 250)² = 6.57, which rounds up to 7.'),
  '6.1-9': q('6.1-9', 'To construct a 92% confidence interval, the correct z* to use is',
    ['1.75.', '1.41.', '1.645.'], 0,
    'The middle area is 0.92, so each tail holds 0.04. The z with area 0.96 to its left is about 1.75. (1.41 has area 0.92 to its left, and 1.645 belongs to 90%.)'),
  '6.1-14': q('6.1-14', 'We would like to construct a confidence interval to estimate the mean μ of some variable X. Which of the following combinations of confidence level and sample size will produce the shortest interval?',
    ['90% confidence, n = 10', '95% confidence, n = 10', '99% confidence, n = 10'], 0,
    'All three have the same n and σ, so only z* differs. The lowest confidence level has the smallest z* and the shortest interval.'),

  '6.2-1': q('6.2-1', 'A researcher reports that a test is “significant at 5%.” This test will be',
    ['significant at 1%.', 'not significant at 1%.', 'significant at 10%.'], 2,
    'Significant at 5% means P ≤ 0.05, so P ≤ 0.10 is certainly true. Whether P ≤ 0.01 cannot be told from this report.'),
  '6.2-2': q('6.2-2', 'The response times of technicians of a large heating company follow a Normal distribution with a standard deviation of 10 minutes. A supervisor suspects that the mean response time has increased from the target of 30 minutes. He takes a random sample of 25 response times and calculates the sample mean response time to be 33.8 minutes. What is the value of the test statistic for the appropriate hypothesis test?',
    ['Z = 1.65', 'Z = 2.09', 'Z = 0.77', 'Z = 1.90', 'Z = 1.83'], 3,
    'z = (x̄ − μ₀) / (σ/√n) = (33.8 − 30) / (10/√25) = 3.8 / 2 = 1.90.'),
  '6.2-3': q('6.2-3', 'A researcher wants to know if the average time in jail for robbery has increased from what it was several years ago when the average sentence was 7 years. He obtains data on 400 more-recent robberies and finds an average time served of 7.5 years. If we assume the standard deviation is 3 years, what is the P-value of the test?',
    ['0.0004', '0.0008', '0.9996'], 0,
    'z = (7.5 − 7) / (3/√400) = 3.33. “Increased” makes Ha: μ > 7, so P = P(Z ≥ 3.33) = 1 − 0.9996 = 0.0004.'),
  '6.2-5': q('6.2-5', 'What is the P-value for a test of the hypotheses H₀: μ = 10 against Ha: μ ≠ 10 if the calculated statistic is z = 2.56?',
    ['0.0052', '0.0104', '0.9948'], 1,
    'The alternative is two-sided, so double the tail: 2 × (1 − 0.9948) = 2 × 0.0052 = 0.0104.'),
  '6.2-6': q('6.2-6', 'The times for untrained rats to run a standard maze has an N(65, 15) distribution where the times are measured in seconds. The researchers hope to show that training improves the times. The **alternative** hypothesis is',
    ['Ha: μ > 65.', 'Ha: x̄ > 65.', 'Ha: μ < 65.', 'Ha: x̄ < 65.'], 2,
    'For running a maze, a better time is a **shorter** time, so the researchers hope to show **μ < 65**. The tutorial slide marks μ > 65, which would be right only if “improves” meant larger times. Hypotheses are about μ, never about x̄.'),
  '6.2-7': q('6.2-7', 'Suppose we are testing the null hypotheses H₀: μ = 50 against Ha: μ ≠ 50 for a Normal population with σ = 6. The 95% confidence interval is (51.3, 54.7). Then the P-value for the test',
    ['is greater than 0.05.', 'is less than 0.05.', 'could be greater or less than 0.05. It cannot be determined without knowing the sample size.'], 1,
    '50 is outside the 95% interval, so the two-sided test rejects H₀ at α = 0.05: the P-value is below 0.05. The interval already accounts for the sample size.'),
  '6.2-8': q('6.2-8', 'Suppose we are testing that the true mean of some variable is equal to 40 against a two-tailed alternative. It is known that the standard deviation of the population is 10. A random sample of 16 observations is drawn from the population and a sample mean is calculated to be 43. What is the P-value of the test?',
    ['0.7642', '0.3821', '0.2302', '0.1179', '0.1151'], 2,
    'z = (43 − 40) / (10/√16) = 1.20. The tail area is 0.1151, and a two-sided test doubles it: 0.2302.'),
}
const qs = picker(Q)

// A step-through where line i of the code goes with note i.
const trace = (lines, notes) => ({ type: 'trace', code: text(lines.join('\n')), frames: notes.map((note, i) => ({ line: i + 1, note })) })

// ---------- interactive lessons ----------
const L = {
  infer: {
    id: 'ch6_infer', title: 'What does “95% confident” mean?',
    steps: [
      concept('Statistical inference', [
        '**Statistical inference** draws conclusions about a population from sample data.',
        'A **confidence interval** estimates the value of a parameter.',
        'A **test of significance** weighs the evidence for a claim about a parameter.',
        'Both rest on the sampling distribution: they ask what would happen if we used the method many times.',
      ]),
      concept('How close is x̄ to μ?', [
        'A population is N(μ, σ = 20) with μ unknown. A simple random sample of n = 16 gives x̄ = 240.79.',
        'In repeated samples x̄ is Normal with mean μ and standard deviation σ/√n.',
      ], {
        demo: trace(
          ['sigma / sqrt(n) = 20 / sqrt(16) = 5', '95% of samples: x̄ is within 2 x 5 = 10 of μ', 'so μ is within 10 of x̄', '240.79 - 10 = 230.79', '240.79 + 10 = 250.79'],
          ['This is the standard deviation of x̄.', 'The 68–95–99.7 rule: two standard deviations.', 'The same distance, read the other way round.', 'The lower end of the interval.', 'We are 95% confident that μ lies between 230.79 and 250.79.'],
        ),
      }),
      concept('Estimate ± margin of error', [
        'Confidence intervals here have the form **estimate ± margin of error**.',
        'The **confidence level C** is the percent of samples whose interval captures μ. It describes the method, not one interval.',
        'Draw samples below. Here we know μ = 240, so we can see which intervals miss it. Change C and n too.',
      ], {
        demo: {
          type: 'ch6_ci', mu: 240, sigma: 20, levels: [0.8, 0.9, 0.95, 0.99], ns: [16, 64, 256],
          note: 'Green intervals capture μ, red ones miss. A higher C gives longer intervals that miss less often. A larger n gives shorter intervals but captures μ just as often.',
        },
      }),
      ...qs('6.1-2'),
    ],
  },

  interval: {
    id: 'ch6_interval', title: 'A confidence interval for μ',
    steps: [
      concept('The formula', [
        'For a simple random sample of size n from a population with **known σ**, a level C interval for μ is **x̄ ± z* σ/√n**.',
        '**z*** is the point with area C between −z* and z* under the standard Normal curve.',
        'It is exact for a Normal population, and approximately right for large n by the central limit theorem.',
        'Common values: 90% → 1.645, 95% → 1.960, 99% → 2.576. The bottom row of Table D lists more.',
      ], { code: text('C     50%    60%    70%    80%    90%    95%    96%    98%    99%\nz*   0.674  0.841  1.036  1.282  1.645  1.960  2.054  2.326  2.576') }),
      concept('A worked example', [
        '1200 students who applied for loans had a mean credit card balance of $3173. The population standard deviation is $3500.',
        'Find a 95% confidence interval for the mean balance, then see what a sample of only 300 would give.',
      ], {
        demo: trace(
          ['z* = 1.960', 'm = 1.960 x 3500 / sqrt(1200) = 198', '3173 ± 198 = (2975, 3371)', 'n = 300: m = 1.960 x 3500 / sqrt(300) = 396', '3173 ± 396 = (2777, 3569)'],
          ['Look up z* for 95%.', 'The margin of error.', 'The 95% confidence interval.', 'A quarter of the sample size doubles the margin.', 'The same estimate, much less precise.'],
        ),
      }),
      ...qs('6.1-9', '6.1-1', '6.1-3', '6.1-4'),
    ],
  },

  size: {
    id: 'ch6_size', title: 'Margin of error and sample size',
    steps: [
      concept('Making the margin smaller', [
        'We want **high confidence** and a **small margin of error** m = z* σ/√n.',
        'To shrink m: use a lower confidence level C (smaller z*), take a larger sample, or reduce σ.',
        'The spread shrinks like 1/√n, so **4 times** the sample size only **halves** the margin.',
      ]),
      concept('Choosing the sample size', [
        'Solve m = z* σ/√n for n: **n = (z* σ / m)²**, and always **round up**.',
      ], {
        demo: trace(
          ['credit cards: n = (1.96 x 3500 / 150)^2 = 2091.54 → 2092', 'margin 100:   n = (1.96 x 3500 / 100)^2 = 4705.96 → 4706', 'bacteria:     n = (1.96 x 1 / 0.5)^2 = 15.37 → 16', 'N(μ, 0.01):   n = (1.96 x 0.01 / 0.0001)^2 = 38416'],
          ['For a $150 margin with 95% confidence.', 'A third less margin needs more than twice the sample.', 'Measurements with σ = 1 million bacteria/ml and a margin of 0.5 million. 15 would not be enough.', 'A very small margin needs a very large sample.'],
        ),
      }),
      concept('Working backwards', [
        'SAT Math scores have σ = 100. A sample of 100 students gives the interval 512 ± 25.76. Which confidence level was used?',
      ], { code: text('25.76 = z* x 100 / sqrt(100)\nz* = 25.76 / 10 = 2.576\nC = 99%') }),
      ...qs('6.1-14', '6.1-5', '6.1-6'),
    ],
  },

  hypotheses: {
    id: 'ch6_hypotheses', title: 'Claims and hypotheses',
    steps: [
      concept('The reasoning of a test', [
        'A **test of significance** compares data with a claim about a parameter, such as μ or p.',
        'Natural milk freezes at temperatures that are Normal with μ = −0.545 °C and σ = 0.008 °C. Added water raises the freezing point.',
        'Five lots from one producer have x̄ = −0.538 °C. Is that good evidence of added water, or could it easily happen by chance?',
      ]),
      concept('H₀ and Ha', [
        'The **null hypothesis H₀** is the statement of no effect or no change. We look for evidence **against** it.',
        'The **alternative hypothesis Ha** is the claim we suspect or hope to show.',
        'Both are about the **population** parameter, never about the sample statistic. Choose them from the question, before looking at the data.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Cheese company', 'H0: μ = -0.545\nHa: μ > -0.545', 'One-sided', 'Is the producer adding water? Only a higher freezing point points that way.'],
            ['Free throws', 'H0: p = 0.80\nHa: p < 0.80', 'One-sided', 'A player claims 80% but makes 32 of 50. We suspect his true proportion is lower.'],
            ['Generic drug', 'H0: μ generic = μ brand\nHa: μ generic ≠ μ brand', 'Two-sided', 'A concentration that is too high or too low would both be a problem.'],
            ['Job satisfaction', 'H0: μ = 0\nHa: μ ≠ 0', 'Two-sided', 'μ is the mean difference, self-paced minus machine-paced. The question asks only whether it differs.'],
          ].map(([label, t, result, note]) => ({ label, result, note, code: text(t) })),
        },
      }),
      ...qs('6.2-6'),
    ],
  },

  pvalue: {
    id: 'ch6_pvalue', title: 'Test statistic and P-value',
    steps: [
      concept('The z statistic', [
        'A **test statistic** measures how far the data are from what H₀ says.',
        'To test H₀: μ = μ₀ with known σ, use **z = (x̄ − μ₀) / (σ/√n)**.',
        'A z far from 0, in the direction of Ha, is evidence against H₀.',
      ]),
      concept('The P-value', [
        'The **P-value** is the probability, computed as if H₀ were true, of a result at least as extreme as the one observed.',
        'For Ha: μ > μ₀ it is P(Z ≥ z), and for Ha: μ < μ₀ it is P(Z ≤ z). For Ha: μ ≠ μ₀ it is 2 × P(Z ≥ |z|).',
        'Start with the cheese company: z = 1.96 and P = 0.0250. Then move x̄ and watch the shaded area.',
      ], {
        demo: {
          type: 'ch6_test', mu0: -0.545, sigma: 0.008, n: 5, alt: '>', xbar: [-0.557, -0.533, 0.0005, -0.538],
          note: 'The smaller the P-value, the stronger the evidence against H₀.',
        },
      }),
      concept('How small is small?', [
        'P above 0.10: very weak or no evidence against H₀. From 0.05 to 0.10: weak.',
        'From 0.01 to 0.05: strong. Below 0.01: very strong.',
        'The four steps of every test: **state** H₀ and Ha, **calculate** the test statistic, **find** the P-value, **conclude** in context.',
      ]),
      ...qs('6.2-2', '6.2-3', '6.2-5', '6.2-8'),
    ],
  },

  significance: {
    id: 'ch6_significance', title: 'Significance and confidence intervals',
    steps: [
      concept('The significance level α', [
        'Choose **α** before the test, usually 0.05 or smaller.',
        'If **P ≤ α**, reject H₀: the result is **statistically significant** at level α.',
        'If **P > α**, fail to reject H₀. That does **not** show H₀ is true, so never “accept” it.',
      ]),
      concept('Two-sided tests and intervals', [
        'A level α two-sided test rejects H₀: μ = μ₀ exactly when μ₀ falls **outside** the level 1 − α confidence interval.',
        'Cherry tomato packs are labeled 227 g and σ = 5 g. Four packs average 222 g, so z = −2 and P = 0.0456.',
        'Switch α between 0.05 and 0.01 and compare the decision with the interval.',
      ], {
        demo: {
          type: 'ch6_test', mu0: 227, sigma: 5, n: 4, alt: '!=', xbar: [217, 237, 0.5, 222],
          note: 'At α = 0.05 the machine needs recalibration. At α = 0.01 the same data are not significant.',
        },
      }),
      concept('Reading one from the other', [
        'A two-sided test of μ = 30 has P = 0.032. So 30 is **outside** the 95% and 90% intervals (P ≤ 0.05 and 0.10), but **inside** the 99% interval (P > 0.01).',
        'A 90% interval is (25, 32). At the 10% level, we reject μ = 24 (outside) and fail to reject μ = 30 (inside).',
      ]),
      ...qs('6.2-1', '6.2-7'),
    ],
  },
}

export default [
  { key: 'ch6_1', title: '6.1 Confidence', subtitle: 'Confidence intervals, margin of error, sample size', icon: '🎯', color: '#1971c2', lessons: [L.infer, L.interval, L.size] },
  { key: 'ch6_2', title: '6.2 Tests', subtitle: 'Hypotheses, P-values and significance', icon: '⚖️', color: '#e8590c', lessons: [L.hypotheses, L.pvalue, L.significance] },
]
