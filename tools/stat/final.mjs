// Final exam (STAT 238 blueprint): which lessons it covers, and the new questions for practice papers 2 and 3.
// These 80 questions are NOT from the course slides. Every numeric answer is computed here, never typed.
import { invPhi, round2, tableA } from '../../src/engine/demos/ch14.js'
import { boxStats, mean, median, sd } from '../../src/engine/stats.js'

// The three learning outcomes of the blueprint, the parts that teach each one, and the marks.
export const CLOS = [
  { key: 'c11', title: 'CLO 1.1 · Data and sampling', marks: 18, icon: '📊', color: '#1971c2', parts: ['s1', 's2', 's3', 'ch14_1', 'ch2_4', 'ch2_6', 'ch5_1', 'ch5_2', 'ch5_3'] },
  { key: 'c21', title: 'CLO 2.1 · Probability', marks: 7, icon: '🎲', color: '#e8590c', parts: ['ch4_1', 'ch4_2', 'ch4_5'] },
  { key: 'c22', title: 'CLO 2.2 · Inference and tests', marks: 15, icon: '⚖️', color: '#2f9e44', parts: ['ch6_1', 'ch6_2', 'ch9_1', 'ch9_2'] },
]

// How many tutorial questions paper 1 takes from each part (adds to 18 / 7 / 15).
export const TUTORIAL_MIX = { s1: 1, s2: 1, s3: 3, ch14_1: 3, ch2_4: 3, ch2_6: 2, ch5_1: 1, ch5_2: 2, ch5_3: 2, ch4_1: 2, ch4_2: 3, ch4_5: 2, ch6_1: 4, ch6_2: 4, ch9_1: 4, ch9_2: 3 }

// ---------- helpers ----------
const f = (x, d = 2) => String(Number(x.toFixed(d)))
const p4 = (x) => x.toFixed(4)
const z2 = (x) => round2(x).toFixed(2)
const below = (z) => tableA(z)
const above = (z) => 1 - tableA(z)
const choose = (n, k) => (k === 0 ? 1 : (choose(n - 1, k - 1) * n) / k)
const binom = (n, p, k) => choose(n, k) * p ** k * (1 - p) ** (n - k)
const sum = (a) => a.reduce((s, x) => s + x, 0)

// [prompt, [right answer, three wrong ones], explanation]
const make = (paper, clo, list) =>
  list.map(([prompt, choices, explain], i) => {
    if (new Set(choices).size !== 4 || choices.some((c) => /NaN|Infinity|undefined/.test(c))) throw new Error(`paper ${paper} ${clo} #${i + 1}: bad choices ${choices.join(' | ')}`)
    const at = (i * 3 + paper + clo.length + i) % 4 // spreads the right answer over a–d, the same way on every build
    const options = choices.slice(1)
    options.splice(at, 0, choices[0])
    return { type: 'mcq', id: `f${paper}_${clo}_${i + 1}`, prompt, options, answer: choices[0], wrong: choices.slice(1), explain }
  })

// ---------- numbers used below ----------
const quiz = [6, 7, 7, 8, 9, 10, 16]
const times = [12, 15, 16, 18, 19, 21, 22, 40]
const box = boxStats(times)
const five = [4, 8, 6, 5, 7]
const lengths = [3, 5, 7, 9, 11]

// ---------- paper 2 ----------
const two11 = [
  ['A hospital records each patient’s blood type, weight, room number and body temperature. Which of these variables are **quantitative**?',
    ['weight and body temperature', 'weight, room number and body temperature', 'blood type and room number', 'all four'],
    'A room number is a label written with digits. Averaging it means nothing. Weight and temperature are measurements.'],
  [`Quiz scores are ${quiz.join(', ')}. What are the mean and the median?`,
    [`mean ${f(mean(quiz))}, median ${f(median(quiz))}`, `mean ${f(median(quiz))}, median ${f(mean(quiz))}`, `mean ${f(mean(quiz))}, median 7`, `mean 10, median ${f(median(quiz))}`],
    `The values add to ${sum(quiz)}, and ${sum(quiz)} / 7 = ${f(mean(quiz))}. The middle (4th) value is ${f(median(quiz))}.`],
  [`Waiting times in minutes are ${times.join(', ')}. By the 1.5 × IQR rule, which values are outliers?`,
    ['only 40', 'only 12', '12 and 40', 'none'],
    `Q1 = ${f(box.q1)}, Q3 = ${f(box.q3)}, IQR = ${f(box.iqr)}. The fences are ${f(box.low)} and ${f(box.high)}, and only 40 is outside.`],
  ['Every value in a data set is multiplied by 2 and then 5 is added. The old mean is 20 and the old standard deviation is 3. The new mean and standard deviation are',
    ['45 and 6', '45 and 11', '40 and 6', '45 and 3'],
    'The mean follows both steps: 2 × 20 + 5 = 45. Adding 5 does not change spread, so s = 2 × 3 = 6.'],
  ['A histogram of house prices has a long tail to the right. Which statement is most likely true?',
    ['The mean is greater than the median.', 'The mean is less than the median.', 'The mean equals the median.', 'The standard deviation is zero.'],
    'The mean is pulled toward the long tail.'],
  ['Heights of adult women are Normal with mean 64 inches and standard deviation 2.5 inches. About what proportion are **shorter than 69 inches**?',
    [p4(below(2)), p4(above(2)), '0.9500', p4(below(1))],
    `z = (69 − 64) / 2.5 = 2.00, and Table A gives ${p4(below(2))}.`],
  ['Exam scores are Normal with mean 70 and standard deviation 8. What proportion of scores are between 62 and 86?',
    [p4(below(2) - below(-1)), p4(below(2)), p4(below(1) - below(-1)), p4(1 - (below(2) - below(-1)))],
    `z = −1.00 and z = 2.00. ${p4(below(2))} − ${p4(below(-1))} = ${p4(below(2) - below(-1))}.`],
  ['Battery life is Normal with mean 40 hours and standard deviation 5 hours. The longest-lasting **5%** of batteries last more than about',
    [`${f(40 + 1.645 * 5, 1)} hours`, `${f(40 + 1.28 * 5, 1)} hours`, `${f(40 - 1.645 * 5, 1)} hours`, `${f(40 + 2.33 * 5, 1)} hours`],
    'The area to the left is 0.95, so z = 1.645 and x = 40 + 1.645 × 5.'],
  ['The least-squares line for predicting exam score y from hours studied x is ŷ = 52 + 6x. What is the predicted score after 5 hours?',
    ['82', '63', '58', '30'],
    'ŷ = 52 + 6 × 5 = 82.'],
  ['Using ŷ = 52 + 6x, a student who studied 4 hours scored 70. The **residual** is',
    ['−6', '6', '76', '70'],
    'Residual = observed − predicted = 70 − 76 = −6.'],
  ['Data have r = 0.8, x̄ = 10, sₓ = 2, ȳ = 50 and s_y = 5. The least-squares line is',
    ['ŷ = 30 + 2x', 'ŷ = 47 + 0.32x', 'ŷ = 10 + 4x', 'ŷ = 42 + 0.8x'],
    'b₁ = r × s_y / sₓ = 0.8 × 5 / 2 = 2, and b₀ = ȳ − b₁x̄ = 50 − 20 = 30.'],
  ['Of 80 men, 48 own a car. Of 120 women, 54 own a car. What **percent of car owners** are women?',
    [`${f((54 / 102) * 100, 1)}%`, '45%', '27%', '47.1%'],
    'There are 48 + 54 = 102 car owners, and 54 / 102 are women.'],
  ['Of 80 men, 48 own a car. Of 120 women, 54 own a car. The **joint** proportion of all 200 people who are women and own a car is',
    ['0.27', '0.45', f(54 / 102), '0.60'],
    'A joint proportion divides the cell by the grand total: 54 / 200 = 0.27.'],
  ['A population has μ = 100 and σ = 20. For random samples of size 64, the sampling distribution of x̄ has mean and standard deviation',
    ['100 and 2.5', '100 and 20', '12.5 and 2.5', '100 and 0.3125'],
    'The mean of x̄ is μ, and its standard deviation is σ/√n = 20 / 8 = 2.5.'],
  ['Weights of parcels have μ = 10 kg and σ = 4 kg. For a random sample of 100 parcels, what is the probability that x̄ is greater than 10.8 kg?',
    [p4(above(2)), p4(below(2)), p4(above(0.2)), p4(above(1))],
    `σ/√n = 0.4, so z = 0.8 / 0.4 = 2.00 and P = ${p4(above(2))}. The central limit theorem makes x̄ roughly Normal.`],
  ['A fair die is rolled 6 times. The probability of getting **exactly two** sixes is about',
    [f(binom(6, 1 / 6, 2), 3), f((1 / 6) ** 2, 3), f(binom(6, 1 / 6, 1), 3), f(2 / 6, 3)],
    'C(6, 2) (1/6)² (5/6)⁴ with C(6, 2) = 15.'],
  ['X is binomial with n = 150 and p = 0.4. Its mean and standard deviation are',
    ['60 and 6', '60 and 36', '90 and 6', '60 and 7.75'],
    'μ = np = 60 and σ = √(150 × 0.4 × 0.6) = √36 = 6.'],
  ['In a population, p = 0.5 support a plan. For a random sample of 400, what is the approximate probability that p̂ is more than 0.55?',
    [p4(above(2)), p4(below(2)), p4(above(1)), p4(above(0.05))],
    `σ = √(0.5 × 0.5 / 400) = 0.025, so z = 0.05 / 0.025 = 2.00 and P = ${p4(above(2))}.`],
]

const two21 = [
  ['A fair coin lands heads five times in a row. The probability of heads on the next toss is',
    ['0.5', 'less than 0.5', 'greater than 0.5', `${f(0.5 ** 6, 4)}`],
    'Tosses are independent. The coin has no memory.'],
  ['The probability of an outcome of a random phenomenon is best described as',
    ['the proportion of times it occurs in a very long series of repetitions', 'the number of times it occurs in 10 trials', 'whether it happened on the last trial', 'always 0.5'],
    'Probability is long-run relative frequency.'],
  ['A student’s grade is A, B, C or something else. P(A) = 0.2, P(B) = 0.35 and P(C) = 0.3. The probability of any other grade is',
    ['0.15', '0.85', '0.35', '0.05'],
    'All probabilities add to 1: 1 − 0.85 = 0.15.'],
  ['P(A) = 0.6, P(B) = 0.3, and A and B are **independent**. P(A and B) is',
    ['0.18', '0.90', '0.30', '0'],
    'For independent events multiply: 0.6 × 0.3 = 0.18.'],
  ['Each of three machines works with probability 0.9, independently. The probability that **at least one** works is',
    [f(1 - 0.1 ** 3, 3), f(0.9 ** 3, 3), f(0.1 ** 3, 3), '0.9'],
    'Use the complement: 1 − P(all fail) = 1 − 0.1³ = 0.999.'],
  ['P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. What is P(A or B)?',
    ['0.7', '0.9', '0.2', '1.1'],
    'P(A or B) = 0.5 + 0.4 − 0.2 = 0.7.'],
  ['A box holds 5 red and 3 blue balls. Two are drawn **without** replacement. The probability both are red is',
    [`${f((5 / 8) * (4 / 7), 3)}`, `${f((5 / 8) ** 2, 3)}`, `${f(5 / 8, 3)}`, `${f((5 / 8) * (4 / 8), 3)}`],
    'P = (5/8) × (4/7): after one red ball, 4 of the 7 left are red.'],
]

const two22 = [
  ['A sample of 49 has x̄ = 50 from a population with σ = 14. A 95% confidence interval for μ is',
    ['(46.08, 53.92)', '(36, 64)', '(46.71, 53.29)', '(22.56, 77.44)'],
    'x̄ ± 1.96 σ/√n = 50 ± 1.96 × 2.'],
  ['If the sample size is multiplied by 4, the margin of error of a confidence interval is',
    ['cut in half', 'cut to one quarter', 'doubled', 'unchanged'],
    'The margin contains 1/√n, and √4 = 2.'],
  ['Going from 90% to 99% confidence with the same data makes the interval',
    ['wider', 'narrower', 'the same width', 'centered somewhere else'],
    'z* grows from 1.645 to 2.576.'],
  ['With σ = 15, what sample size gives a 95% margin of error of **at most 3**?',
    [String(Math.ceil((1.96 * 15 / 3) ** 2)), String(Math.floor((1.96 * 15 / 3) ** 2)), String(Math.ceil(1.96 * 15 / 3)), String(Math.ceil((1.645 * 15 / 3) ** 2))],
    'n = (z*σ / m)² = (1.96 × 15 / 3)² = 96.04, and you always round up.'],
  ['A company claims a mean life of 800 hours. You suspect it is **less**. The hypotheses are',
    ['H₀: μ = 800, Ha: μ < 800', 'H₀: μ = 800, Ha: μ > 800', 'H₀: x̄ = 800, Ha: x̄ < 800', 'H₀: μ < 800, Ha: μ = 800'],
    'Hypotheses are about the parameter μ, and Ha states what you suspect.'],
  ['To test H₀: μ = 20 against Ha: μ > 20, a sample of 36 gives x̄ = 21 with σ = 3. The z statistic and P-value are',
    [`z = 2.00, P = ${p4(above(2))}`, `z = 2.00, P = ${p4(2 * above(2))}`, `z = 0.33, P = ${p4(above(0.33))}`, `z = 2.00, P = ${p4(below(2))}`],
    'z = (21 − 20) / (3/√36) = 2.00. One-sided, so take the upper tail.'],
  ['A two-sided test gives z = −1.50. The P-value is',
    [p4(2 * below(-1.5)), p4(below(-1.5)), p4(1 - 2 * below(-1.5)), p4(above(-1.5))],
    `Two-sided: 2 × P(Z ≤ −1.50) = 2 × ${p4(below(-1.5))}.`],
  ['A test has P-value 0.03. At which level do you **reject** H₀?',
    ['at α = 0.05 but not at α = 0.01', 'at α = 0.01 but not at α = 0.05', 'at both', 'at neither'],
    'Reject when P ≤ α.'],
  ['A two-way table has 3 rows and 4 columns. The degrees of freedom of the chi-square test are',
    ['6', '12', '7', '11'],
    'df = (r − 1)(c − 1) = 2 × 3.'],
  ['In a two-way table, a cell’s row total is 40, its column total is 30 and the grand total is 200. Its expected count is',
    ['6', '8', '35', '0.15'],
    'Expected = row total × column total / n = 40 × 30 / 200.'],
  ['A cell has observed count 18 and expected count 12. Its contribution to X² is',
    ['3', '0.5', '6', '2'],
    '(18 − 12)² / 12 = 36 / 12 = 3.'],
  ['A 2 × 3 table gives X² = 7.4. The 5% critical value for 2 degrees of freedom is 5.99. You should',
    ['reject H₀ and conclude the variables are associated', 'fail to reject H₀', 'accept that the variables are independent', 'say nothing, the test needs a z statistic'],
    'X² is larger than the critical value, so P < 0.05.'],
  ['A die is rolled 90 times to check whether it is fair. The expected count for each face is',
    ['15', '90', '6', '16.7'],
    '90 × 1/6 = 15.'],
  ['A goodness-of-fit test has 5 categories. Its degrees of freedom are',
    ['4', '5', '6', '1'],
    'df = k − 1.'],
  ['A claim says colors are 50% red, 30% blue and 20% green. In 100 items you see 40 red, 35 blue and 25 green. X² is',
    [f(100 / 50 + 25 / 30 + 25 / 20), f(100 / 40 + 25 / 35 + 25 / 25), '150', f(10 / 50 + 5 / 30 + 5 / 20)],
    'Σ(O − E)²/E = 100/50 + 25/30 + 25/20.'],
]

// ---------- paper 3 ----------
const three11 = [
  ['Which graph is the right choice for showing how 500 students travel to campus (car, bus, walk, other)?',
    ['bar graph', 'histogram', 'stemplot', 'time plot'],
    'Travel method is categorical.'],
  [`The values ${five.join(', ')} have standard deviation closest to`,
    [f(sd(five), 2), f(sd(five) ** 2, 2), f(Math.sqrt((sd(five) ** 2 * 4) / 5), 2), '4'],
    'The mean is 6, the squared deviations add to 10, and s = √(10/4).'],
  [`For the data ${lengths.join(', ')}, the five-number summary is`,
    ['3, 4, 7, 10, 11', '3, 5, 7, 9, 11', '3, 4, 6, 10, 11', '3, 6, 7, 8, 11'],
    'The median is 7. Q1 is the median of 3 and 5, and Q3 of 9 and 11.'],
  ['Which pair of summaries is best for a strongly skewed distribution?',
    ['median and IQR', 'mean and standard deviation', 'mean and IQR', 'mode and range'],
    'The median and IQR resist skew and outliers.'],
  ['In a time plot, a pattern that repeats every year is called',
    ['seasonal variation', 'a trend', 'an outlier', 'skewness'],
    'A trend is a long-term rise or fall. Regular repeats are seasonal variation.'],
  ['For a Normal distribution with mean 50 and standard deviation 4, about 95% of values lie between',
    ['42 and 58', '46 and 54', '38 and 62', '48 and 52'],
    '68–95–99.7 rule: 95% lie within 2 standard deviations.'],
  ['SAT scores are Normal with mean 1000 and standard deviation 200; ACT scores are Normal with mean 21 and standard deviation 5. Sara scored 1300 on the SAT and Lina 29 on the ACT. Who did relatively better?',
    ['Lina, with z = 1.60', 'Sara, with z = 1.50', 'Sara, because 1300 is larger', 'They did equally well'],
    'Sara: (1300 − 1000)/200 = 1.50. Lina: (29 − 21)/5 = 1.60.'],
  ['Z is standard Normal. P(Z > −0.75) is',
    [p4(above(-0.75)), p4(below(-0.75)), p4(above(0.75) * 2), '0.7500'],
    `1 − ${p4(below(-0.75))} = ${p4(above(-0.75))}.`],
  ['A least-squares line has r = −0.9. The percent of the variation in y explained by x is',
    ['81%', '90%', '−81%', '19%'],
    'r² = 0.81.'],
  ['The line ŷ = 3.5 + 1.2x predicts plant height (cm) from age (weeks). The slope means that',
    ['predicted height rises 1.2 cm for each extra week', 'a new plant is 1.2 cm tall', 'predicted height rises 3.5 cm per week', '1.2% of height is explained by age'],
    'The slope is the change in ŷ per one unit of x.'],
  ['Predicting y for an x far outside the range of the data is called',
    ['extrapolation', 'interpolation', 'correlation', 'randomization'],
    'The line may not hold there, so such predictions are unreliable.'],
  ['A table shows 30 of 50 smokers and 20 of 100 non-smokers have a cough. The conditional proportion with a cough **among smokers** is',
    ['0.60', '0.20', '0.40', '0.33'],
    'Condition on smokers: 30 / 50.'],
  ['An association that holds in every group but reverses when the groups are combined is',
    ['Simpson’s paradox', 'the central limit theorem', 'extrapolation', 'the law of large numbers'],
    'A lurking variable causes the reversal.'],
  ['The central limit theorem says that for a large random sample,',
    ['the sampling distribution of x̄ is approximately Normal', 'the population becomes Normal', 'the sample data become Normal', 'x̄ equals μ'],
    'It is about the distribution of x̄, whatever the population’s shape.'],
  ['Individual heights have σ = 8 cm. The standard deviation of the mean of 16 randomly chosen people is',
    ['2 cm', '8 cm', '0.5 cm', '4 cm'],
    'σ/√n = 8 / 4.'],
  ['Which setting is **binomial**?',
    ['the number of heads in 20 tosses of a coin', 'the number of tosses until the first head', 'the number of aces in 5 cards dealt without replacement from one deck', 'the time it takes to toss a coin 20 times'],
    'Binomial needs a fixed n, independent trials, two outcomes and the same p.'],
  ['10% of items are defective. In a random sample of 5 (from a very large batch), the probability of **no** defective item is',
    [f(binom(5, 0.1, 0), 3), f(binom(5, 0.1, 1), 3), f(1 - 0.9 ** 5, 3), '0.500'],
    '0.9⁵.'],
  ['X is binomial with n = 100 and p = 0.3. Using the Normal approximation, P(X ≥ 39) is closest to',
    [p4(above((39 - 30) / Math.sqrt(21))), p4(below((39 - 30) / Math.sqrt(21))), p4(above(9 / 21)), p4(above(9 / 10))],
    `μ = 30, σ = √21 = 4.58, z = ${z2(9 / Math.sqrt(21))}, so P = ${p4(above(9 / Math.sqrt(21)))}.`],
]

const three21 = [
  ['Which of these can be a probability model for a die that may be unfair? Probabilities are listed for faces 1 to 6.',
    ['0.1, 0.1, 0.2, 0.2, 0.2, 0.2', '0.2, 0.2, 0.2, 0.2, 0.2, 0.2', '0.5, 0.3, 0.3, −0.1, 0, 0', '0.1, 0.1, 0.1, 0.1, 0.1, 0.1'],
    'Each probability is between 0 and 1 and they add to exactly 1.'],
  ['The probability of rain is 0.35. The probability of **no** rain is',
    ['0.65', '0.35', '1.35', '0.50'],
    'Complement rule.'],
  ['A and B are **disjoint**, with P(A) = 0.25 and P(B) = 0.4. P(A or B) is',
    ['0.65', '0.10', '0.55', '0'],
    'Disjoint events add.'],
  ['P(A and B) = 0.12 and P(B) = 0.4. P(A | B) is',
    ['0.30', '0.048', '0.52', '0.28'],
    'P(A | B) = P(A and B) / P(B).'],
  ['P(A) = 0.5, P(B) = 0.6 and P(A and B) = 0.3. The events are',
    ['independent but not disjoint', 'disjoint', 'both disjoint and independent', 'neither independent nor disjoint'],
    'P(A)P(B) = 0.3 equals P(A and B), and it is not zero.'],
  ['1% of people have a condition. A test is positive for 90% of those who have it and for 5% of those who do not. The probability that a random person tests positive is',
    [f(0.01 * 0.9 + 0.99 * 0.05, 4), '0.9500', f(0.01 * 0.9, 4), f(0.99 * 0.05, 4)],
    '0.01 × 0.9 + 0.99 × 0.05.'],
  ['With the same test (1% have the condition, 90% detection, 5% false positives), a person tests positive. The probability they have the condition is about',
    [f((0.009) / (0.009 + 0.0495), 3), '0.900', '0.010', f(1 - 0.05, 3)],
    'Bayes: 0.009 / (0.009 + 0.0495) = 0.154.'],
]

const three22 = [
  ['A 95% confidence interval for μ is (12, 18). The margin of error and sample mean are',
    ['3 and 15', '6 and 15', '3 and 12', '95 and 15'],
    'The mean is the midpoint and the margin is half the width.'],
  ['“95% confidence” means that',
    ['the method captures μ in 95% of all samples', '95% of the data lie in the interval', 'there is a 95% chance x̄ is in the interval', '95% of all sample means equal μ'],
    'The confidence level describes the method over repeated sampling.'],
  ['n = 100, x̄ = 75, σ = 10. A 99% confidence interval for μ is',
    ['(72.42, 77.58)', '(73.04, 76.96)', '(73.36, 76.65)', '(49.24, 100.76)'],
    '75 ± 2.576 × 1.'],
  ['Which change makes a confidence interval **narrower**?',
    ['a larger sample', 'a higher confidence level', 'a larger σ', 'a larger x̄'],
    'The margin is z*σ/√n.'],
  ['The P-value of a test is',
    ['the probability, assuming H₀ is true, of a result at least as extreme as the one observed', 'the probability that H₀ is true', 'the probability that Ha is true', 'the significance level chosen in advance'],
    'It measures evidence against H₀, computed as if H₀ were true.'],
  ['A test of H₀: μ = 5 against Ha: μ ≠ 5 uses n = 25, x̄ = 5.5 and σ = 1. The decision at α = 0.05 is',
    ['reject H₀, since z = 2.50', 'fail to reject H₀, since z = 0.50', 'reject H₀, since z = 0.50', 'fail to reject H₀, since z = 2.50'],
    `z = 0.5 / (1/5) = 2.50 and P = ${p4(2 * above(2.5))} < 0.05.`],
  ['A 95% confidence interval for μ is (4.2, 6.8). A two-sided test of H₀: μ = 7 at α = 0.05 would',
    ['reject H₀', 'fail to reject H₀', 'need the sample size to decide', 'accept H₀'],
    '7 is outside the interval.'],
  ['A result is called statistically significant at level α when',
    ['the P-value is at most α', 'the P-value is larger than α', 'the effect is large and important', 'the sample is large'],
    'Significance says the result would be rare under H₀, not that it matters in practice.'],
  ['The null hypothesis of a chi-square test on a two-way table says that',
    ['there is no association between the two variables', 'all cell counts are equal', 'the variables are associated', 'the sample means are equal'],
    'H₀: the row and column variables are not related.'],
  ['The chi-square approximation is generally safe for a table larger than 2 × 2 when',
    ['the average expected count is at least 5 and every expected count is at least 1', 'every observed count is at least 30', 'the table has more rows than columns', 'the grand total is even'],
    'The condition is on expected counts, not observed ones.'],
  ['A table of 100 people has rows of 60 and 40 and columns of 50 and 50. Observed counts are 36 and 24 in row one, 14 and 26 in row two. X² is',
    [f((6 ** 2) / 30 + (6 ** 2) / 30 + (6 ** 2) / 20 + (6 ** 2) / 20), f((6 ** 2) / 36 + (6 ** 2) / 24 + (6 ** 2) / 14 + (6 ** 2) / 26), '1.2', '24'],
    'The expected counts are 30, 30, 20 and 20, and every difference is 6. The terms are 1.2 + 1.2 + 1.8 + 1.8 = 6.'],
  ['A larger value of the chi-square statistic means',
    ['stronger evidence against H₀', 'stronger evidence for H₀', 'a larger P-value', 'fewer degrees of freedom'],
    'X² measures how far the observed counts are from the expected ones.'],
  ['In a goodness-of-fit test, the expected count for a category is',
    ['n times the claimed proportion', 'the observed count', 'n divided by the observed count', 'always n divided by 2'],
    'E = n × p₀.'],
  ['200 customers choose among 4 flavors: 62, 48, 50, 40. To test that all flavors are equally popular, X² is',
    [f((12 ** 2 + 2 ** 2 + 0 + 10 ** 2) / 50), f((12 + 2 + 0 + 10) / 50), '248', f(12 ** 2 / 62 + 2 ** 2 / 48 + 10 ** 2 / 40)],
    'Each expected count is 50: (144 + 4 + 0 + 100) / 50 = 4.96.'],
  ['For the flavor test above, X² = 4.96 with 3 degrees of freedom, and the 5% critical value is 7.81. You should',
    ['fail to reject H₀: no clear evidence the flavors differ in popularity', 'reject H₀: the flavors differ', 'accept that exactly 25% choose each flavor', 'repeat the test with 4 degrees of freedom'],
    '4.96 is below 7.81, so P > 0.05.'],
]

export const NEW = {
  2: { c11: make(2, 'c11', two11), c21: make(2, 'c21', two21), c22: make(2, 'c22', two22) },
  3: { c11: make(3, 'c11', three11), c21: make(3, 'c21', three21), c22: make(3, 'c22', three22) },
}

console.assert(Math.abs(invPhi(0.95) - 1.645) < 0.001)
