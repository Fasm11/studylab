// Chapter 4: Probability. Lessons from the lecture slides, questions from the tutorial.
import { concept, img, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const judge = 'A district court judge hears many cases each day. Let X be the number of cases on a randomly selected day in which she declares the defendant guilty. For X = 0, 1, 2, 3, 4, 5 the probabilities are 0.05, 0.10, 0.20, 0.25, 0.25, 0.15.'
const orange = 'The weight of a medium-sized orange picked at random from a large bin has mean μ = 12 ounces and standard deviation σ = 1.2 ounces.'
const psych = 'A psychology instructor asked the 100 females in her class to rate their intelligence from 1 to 10. Ratings 5, 6, 7, 8, 9 and 10 were given by 24, 18, 38, 12, 4 and 4 students.'
const voters = img('ch4-voters', 'Table of 1000 voters. Favor: Democrat 260, Republican 120, Other 240, total 620. Oppose: Democrat 40, Republican 240, Other 100, printed total 480. Column totals: 300, 360, 340, 1000.')
const events = 'Let D = {voter is a Democrat}, R = {voter is a Republican}, F = {voter favors the school choice program}.'

const Q = {
  '4.1-1': q('4.1-1', 'You toss a thumbtack 60 times and it lands point up on 35 of the tosses. The approximate probability of landing point up is',
    ['35.', '0.35.', '0.58.'], 2,
    'Probability is estimated by the proportion: 35 / 60 ≈ 0.58. A probability can never be 35, and 0.35 confuses the count with a percent.'),
  '4.1-2': q('4.1-2', 'Two trials in an experiment are **independent** if:',
    ['an outcome occurs on the first trial, then that particular outcome cannot occur on the second trial.',
      'an outcome occurs on the first trial, then that particular outcome has no effect on what outcome occurs on the second trial.',
      'outcomes in the first trial are mutually exclusive of the outcomes in the second trial.'], 1,
    'Independence means that knowing the first result tells you nothing about the second.'),
  '4.1-3': q('4.1-3', 'You toss a die two times and define event A as at least one “4”. What is P(A)?',
    ['11/36', '8/36', '6/36'], 0,
    'No 4 on either toss has probability (5/6)(5/6) = 25/36, so P(A) = 1 − 25/36 = 11/36. Counting 6 + 6 would count (4, 4) twice.'),

  '4.2-1': q('4.2-1', 'A fair coin is tossed and a fair six-sided die is rolled, independently. The probability of getting a head and rolling a six is:',
    ['1/12.', '2/3.', '1/3.'], 0,
    'For independent events, multiply: (1/2)(1/6) = 1/12.'),
  '4.2-2': q('4.2-2', 'Event A occurs with probability 0.3 and event B with probability 0.5. If A and B are disjoint, then P(A or B) =',
    ['0.80.', '0.15.', '0.65.'], 0,
    'Disjoint events cannot happen together, so add: 0.3 + 0.5 = 0.80. (0.15 is the product, and 0.65 is P(A or B) for independent events.)'),
  '4.2-3': q('4.2-3', 'X is a continuous random variable between 0 and 1 with the density curve shown. The probability that X takes a value between 0 and 3/4 is:',
    ['0.875.', '0.75.', '3/8.'], 0,
    'Add the two areas: from 0 to 0.5 it is 0.5 × 1.5 = 0.75, and from 0.5 to 0.75 it is 0.25 × 0.5 = 0.125. The total is 0.875.',
    img('ch4-density', 'Density curve with height 1.5 from 0 to 0.5 and height 0.5 from 0.5 to 1.')),
  '4.2-4': q('4.2-4', 'A gas station’s scratch coupons give discounts of $1, $2, $3, $4 and $5 with probabilities 0.41, 0.26, 3k, 0.13 and k. What is the probability of a discount of **at least** $4?',
    ['0.18', '0.20', '0.23', '0.26'], 0,
    'The probabilities add to 1: 0.80 + 4k = 1, so k = 0.05. Then P($4 or $5) = 0.13 + 0.05 = 0.18.'),
  '4.2-6': q('4.2-6', 'The table shows blood types in the general population. What is the probability that a randomly selected person has type **O** blood?',
    ['0.24', '0.34', '0.44'], 2,
    'Type O includes both Rh groups, which are disjoint: 0.38 + 0.06 = 0.44.',
    img('ch4-blood', 'Blood types. Rh positive: A 34%, B 9%, AB 4%, O 38%. Rh negative: A 6%, B 2%, AB 1%, O 6%.')),

  '4.3-1': q('4.3-1', 'Let X be the profit on a randomly selected day at a small clothing store. X is Normal with mean $360 and standard deviation $50. What is P(X > $400)?',
    ['0.2119', '0.2881', '0.7881', '0.8450'], 0,
    'z = (400 − 360) / 50 = 0.8. Table A gives 0.7881 below 0.8, so the area above is 1 − 0.7881 = 0.2119.'),
  '4.3-2': q('4.3-2', 'The probability histogram shows a discrete random variable X. What is P(X < 3)?',
    ['0.10', '0.25', '0.35', '0.65'], 2,
    'X < 3 means X = 1 or 2: 0.10 + 0.25 = 0.35. The value 3 itself is not included.',
    img('ch4-probhist', 'Probability histogram in percent: X = 1 is 10, 2 is 25, 3 is 30, 4 is 20, 5 is 15.')),
  '4.3-4': q('4.3-4', 'Downhill skiers’ finishing times are Normal with mean 59 seconds and standard deviation 1.45 seconds. What proportion of skiers finish in **exactly** one minute?',
    ['0.6897', '0.2451', '0.7549', '0.0000'], 3,
    'Time is continuous, so any single exact value has no area under the curve: the probability is 0.'),
  '4.3-5': q('4.3-5', 'A discrete random variable X has P(X = x) = (2x + 1) / c for x = 0, 1, 2, 3, 4. What is the value of the constant c?',
    ['25', '24', '20', '10'], 0,
    'The probabilities are 1/c, 3/c, 5/c, 7/c and 9/c. They must add to 1, so c = 1 + 3 + 5 + 7 + 9 = 25.'),
  '4.3-6': q('4.3-6', `${judge} If we select two days at random, the probability that the judge declares **exactly nine** defendants guilty is:`,
    ['0.0375', '0.0750', '0.0225', '0.0975'], 1,
    'Nine is 4 then 5, or 5 then 4. Treating the days as independent: (0.25)(0.15) + (0.15)(0.25) = 0.0750.'),
  '4.3-7': q('4.3-7', `${judge} If we select two days at random, the probability that the judge declares **at least nine** defendants guilty is:`,
    ['0.0375', '0.0750', '0.0225', '0.0975'], 3,
    'At least nine means a total of 9 or 10. P(9) = 0.0750 and P(10) = (0.15)(0.15) = 0.0225, which add to 0.0975.'),

  '4.4-1': q('4.4-1', `${orange} Two oranges are picked independently. The expected value of the **sum** of their weights, in **pounds** (1 pound = 16 ounces), is:`,
    ['24.', '1.5.', '0.75.'], 1,
    'Means add: 12 + 12 = 24 ounces, and 24 / 16 = 1.5 pounds.'),
  '4.4-2': q('4.4-2', 'Homework times: mathematics has mean 10 minutes and standard deviation 3 minutes, language arts has mean 12 and standard deviation 4. The two times have correlation r = −0.375. The standard deviation of the total homework time is:',
    ['25 minutes.', '7 minutes.', '4 minutes.'], 2,
    'σ² = 3² + 4² + 2(−0.375)(3)(4) = 9 + 16 − 9 = 16, so σ = 4 minutes. Standard deviations themselves never just add.'),
  '4.4-3': q('4.4-3', `${orange} Two oranges are picked independently. The difference (first minus second) has standard deviation approximately:`,
    ['0.00 ounces.', '1.70 ounces.', '2.88 ounces.'], 1,
    'For independent variables the variances add even for a difference: 1.2² + 1.2² = 2.88, and √2.88 ≈ 1.70. (2.88 is the variance.)'),
  '4.4-4': q('4.4-4', `${orange} The weight in **pounds** (1 pound = 16 ounces) is a random variable with standard deviation:`,
    ['0.075 pounds.', '0.005625 pounds.', '19.2 pounds.'], 0,
    'Changing units multiplies X by b = 1/16, so σ becomes 1.2 / 16 = 0.075. (0.005625 is the variance.)'),
  '4.4-5': q('4.4-5', `${psych} What was the mean rating?`,
    ['7.5', '6.66', '612'], 1,
    'Weight each rating by its count: (5×24 + 6×18 + 7×38 + 8×12 + 9×4 + 10×4) / 100 = 666 / 100 = 6.66.'),
  '4.4-6': q('4.4-6', `${psych} The variance of the ratings is:`,
    ['1.29.', '1.66.', '1.71.'], 1,
    'Using the proportions as probabilities: Σx²p = 46.02 and 46.02 − 6.66² ≈ 1.66. (1.29 is the standard deviation. Dividing by n − 1 as for a sample would give 1.68, which is not offered.)'),
  '4.4-7': q('4.4-7', 'X is the number of merits on a person’s driver’s licence. For x = 0, 1, 2, 3, 4, 5 the probabilities are 0.15, 0.05, 0.05, 0.15, 0.25, 0.35. What is the mean of X?',
    ['3.01', '3.35', '3.55'], 1,
    'μ = 0(0.15) + 1(0.05) + 2(0.05) + 3(0.15) + 4(0.25) + 5(0.35) = 3.35.'),

  '4.5-1': q('4.5-1', 'At University X every student is a Freshman, Sophomore, Junior or Senior. 35% are Freshmen and 30% are Sophomores. The probability that a randomly selected student is a Junior or a Senior is:',
    ['35%.', '65%.', '70%.'], 0,
    'It is the complement of Freshman or Sophomore: 1 − (0.35 + 0.30) = 0.35.'),
  '4.5-2': q('4.5-2', 'Two dice are rolled. Let A = the sum is greater than 8, and B = the first number is 4. What is the conditional probability of A given B?',
    ['12/36', '3/36', '10/36'], 0,
    'P(A | B) = P(A and B) / P(B) = (2/36) / (6/36) = 1/3, which equals 12/36. Only (4, 5) and (4, 6) work out of the six rolls starting with 4.'),
  '4.5-3': q('4.5-3', `The table shows 1000 randomly selected voters. ${events} What is the probability that a randomly selected **Republican** favors the program?`,
    ['0.12', '0.19', '0.33', '0.36'], 2,
    'Look only at the 360 Republicans: P(F | R) = 120 / 360 ≈ 0.33. (The table’s “Oppose” total is misprinted: 40 + 240 + 100 = 380, not 480.)',
    voters),
  '4.5-4': q('4.5-4', `The table shows 1000 randomly selected voters. ${events} What is the probability that a randomly selected voter is a Republican **and** favors the program?`,
    ['0.12', '0.19', '0.33', '0.62'], 0,
    'Out of all 1000 voters, 120 are both: 120 / 1000 = 0.12. (The table’s “Oppose” total should read 380, not 480.)',
    voters),
}
const qs = picker(Q)

// ---------- interactive lessons ----------
const coin3 = { values: [0, 1, 2, 3], probs: [0.125, 0.375, 0.375, 0.125] }
const grades = { values: [0, 1, 2, 3, 4], probs: [0.05, 0.04, 0.2, 0.4, 0.31] }
const apgar = { values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], probs: [0.001, 0.006, 0.007, 0.008, 0.012, 0.02, 0.038, 0.099, 0.319, 0.437, 0.053] }

const L = {
  random: {
    id: 'ch4_random', title: 'Randomness and probability',
    steps: [
      concept('Short run, long run', [
        'A phenomenon is **random** if single outcomes are uncertain but there is a regular pattern over many repetitions.',
        'The **probability** of an outcome is the proportion of times it would occur in a very long series of repetitions.',
        'Toss a coin yourself. Start with a few tosses, then add many. Press **New run** and compare the two lines.',
      ], { demo: { type: 'ch4_longrun', values: [0, 1], probs: [0.5, 0.5], name: 'proportion of heads', max: 5000, note: 'Early on the line jumps around. Over thousands of tosses it settles near **0.5**, whatever happened at the start. (1 = heads, 0 = tails.)' } }),
      concept('Probability from a record', [
        'To estimate a probability, repeat many times and divide the number of successes by the number of tries.',
        'A basketball player has made 4 out of 5 free throws in the past. A good estimate for the next one is **0.80**.',
        '“He makes it or he misses, so 50-50” is wrong: two outcomes need not be equally likely.',
      ]),
      concept('Independent trials', [
        'Trials are **independent** if the outcome of one does not influence the outcome of another.',
        'A coin has no memory: after five heads in a row, the chance of heads is still 0.5.',
      ]),
      ...qs('4.1-1', '4.1-2'),
    ],
  },

  sample: {
    id: 'ch4_sample', title: 'Sample spaces and events',
    steps: [
      concept('A probability model', [
        'The **sample space** S is the set of all possible outcomes.',
        'An **event** is an outcome or a set of outcomes: a subset of S.',
        'A **probability model** is a sample space together with a probability for each outcome.',
      ], { code: text('Coin:  S = {Head, Tail}          each 1/2\nDie:   S = {1, 2, 3, 4, 5, 6}     each 1/6') }),
      concept('Two dice', [
        'Rolling a red die and a green die gives **36** outcomes. With fair dice each has probability 1/36.',
        'The probability of an event is the sum over its outcomes, so count the shaded cells. Try several events.',
      ], { demo: { type: 'ch4_dice', a: 'seven', note: 'Each cell is written as (first die, second die). Counting cells is the same as adding 1/36 for each.' } }),
      ...qs('4.1-3'),
    ],
  },

  rules: {
    id: 'ch4_rules', title: 'The probability rules',
    steps: [
      concept('Four rules', [
        '**1.** Every probability is between 0 and 1: 0 ≤ P(A) ≤ 1.',
        '**2.** All outcomes together have probability 1: P(S) = 1.',
        '**3.** If A and B are **disjoint** (no outcome in common): P(A or B) = P(A) + P(B).',
        '**4.** The **complement** Aᶜ is “A does not happen”: P(Aᶜ) = 1 − P(A).',
      ], {
        demo: {
          type: 'trace',
          code: text('color:   Brown  Red  Yellow  Green  Orange  Blue\nP:        0.3   0.3     ?     0.1    0.1    0.1\nP(Yellow) = 1 - (0.3+0.3+0.1+0.1+0.1) = 0.1\nP(not Red) = 1 - 0.3 = 0.7\nP(neither Brown nor Green) = 1 - (0.3+0.1) = 0.6'),
          frames: [
            { line: [1, 2], note: 'An M&M drawn at random has one of six colors. The yellow probability is missing.' },
            { line: 3, note: 'Rule 2: the six probabilities must add to 1.' },
            { line: 4, note: 'Rule 4, the complement.' },
            { line: 5, note: '“Brown or green” are disjoint, so add them (rule 3), then take the complement.' },
          ],
        },
      }),
      concept('Finite models', [
        'With a **finite** sample space, list the probability of every outcome. Each is between 0 and 1 and they add to exactly 1.',
        'The probability of an event is the sum of the probabilities of its outcomes.',
        'Ages of distance-learning students: the model is legitimate, and P(not 18 to 23) = 1 − 0.57 = 0.43.',
      ], { code: text('Age:          18-23   24-29   30-39   40+\nProbability:  0.57    0.17    0.14    0.12    total 1') }),
      concept('Venn diagrams', [
        'A **Venn diagram** draws the sample space S as a rectangle and events as areas inside it.',
        'Left: disjoint events. Right: events that share outcomes, the region “A and B”.',
      ], { img: img('ch4-venn', 'Two Venn diagrams: two separate regions A and B, and two overlapping regions with the overlap labeled A and B.') }),
      ...qs('4.2-2', '4.2-4', '4.2-6'),
    ],
  },

  indep: {
    id: 'ch4_indep', title: 'Independence and multiplication',
    steps: [
      concept('Multiplication rule', [
        'A and B are **independent** if knowing that one occurs does not change the probability of the other.',
        '**5.** For independent events: P(A and B) = P(A) × P(B).',
        'Two heads in two tosses of a fair coin: (1/2)(1/2) = 1/4.',
      ]),
      concept('Disjoint is not independent', [
        'These two ideas are often mixed up. Compare them.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Disjoint', 'P(A and B) = 0', 'If A happens, B cannot. Knowing A changes the chance of B to 0, so they are **not** independent.', 'One roll of a die\nA = {1, 2}      P(A) = 1/3\nB = {5, 6}      P(B) = 1/3\nP(A or B) = 1/3 + 1/3 = 2/3'],
            ['Independent', 'P(A and B) = P(A) × P(B)', 'The coin says nothing about the die. Both can happen together.', 'A coin and a die\nA = head        P(A) = 1/2\nB = six         P(B) = 1/6\nP(A and B) = 1/2 × 1/6 = 1/12'],
          ].map(([label, result, note, t]) => ({ label, result, note, code: text(t) })),
        },
      }),
      ...qs('4.2-1'),
    ],
  },

  discrete: {
    id: 'ch4_discrete', title: 'Discrete random variables',
    steps: [
      concept('Random variables', [
        'A **random variable** takes numerical values that describe the outcomes of a chance process.',
        'Its **probability distribution** gives the possible values and their probabilities.',
        'A **discrete** random variable has a list of separate values. Every probability is between 0 and 1 and they add to 1.',
      ], { code: text('Toss a fair coin 3 times. X = number of heads\nX = 0:  TTT              1/8\nX = 1:  HTT THT TTH      3/8\nX = 2:  HHT HTH THH      3/8\nX = 3:  HHH              1/8') }),
      concept('Add the values in the event', [
        'To find the probability of an event, add the probabilities of the values in it.',
        'Choose bars to find P(X ≥ 2), then P(X < 3).',
      ], { demo: { type: 'ch4_dist', ...coin3, note: 'P(X ≥ 2) = 3/8 + 1/8 = 1/2. P(X < 3) = 7/8, or more quickly 1 − P(X = 3).' } }),
      concept('A real distribution', [
        'Grades in one university English section, with A = 4 and F = 0.',
        'Find the chance of a B or better, then of a D or F.',
      ], { demo: { type: 'ch4_dist', ...grades, note: 'P(X ≥ 3) = 0.40 + 0.31 = 0.71. P(X ≤ 1) = 0.05 + 0.04 = 0.09.' } }),
      ...qs('4.3-2', '4.3-5', '4.3-6', '4.3-7'),
    ],
  },

  continuous: {
    id: 'ch4_continuous', title: 'Continuous and Normal variables',
    steps: [
      concept('Probability is area', [
        'A **continuous** random variable takes all values in an interval, such as a measurement.',
        'Its distribution is a **density curve** with total area 1. The probability of an event is the area above those values.',
        'Every single exact value has probability 0. Only intervals have positive probability.',
        'Here is a random number between 0 and 1. Move the ends. Make the two ends equal and see what happens.',
      ], { demo: { type: 'ch4_density', shape: 'uniform', from: 0.3, to: 0.7, note: 'This is the **uniform** distribution: height 1, so the area is just the width. P(0.3 ≤ X ≤ 0.7) = 0.4.' } }),
      concept('Normal probability models', [
        'Often the density curve is a **Normal** curve N(μ, σ).',
        'Standardize with z = (x − μ) / σ, then use the standard Normal table (Table A).',
        'Heights of women are N(64.5, 2.5) inches. What is P(68 ≤ X ≤ 70)?',
      ], { demo: { type: 'ch4_density', shape: 'normal', mean: 64.5, sd: 2.5, from: 68, to: 70, note: 'z = 1.4 and z = 2.2, so the area is 0.9861 − 0.9192 = 0.0669. Now try μ ± σ, μ ± 2σ and μ ± 3σ to see the 68–95–99.7 rule.' } }),
      ...qs('4.2-3', '4.3-1', '4.3-4'),
    ],
  },

  mean: {
    id: 'ch4_mean', title: 'Mean and the law of large numbers',
    steps: [
      concept('The mean of a random variable', [
        'The **mean** or **expected value** weights each value by its probability: μ = Σ xᵢpᵢ.',
        'Apgar scores rate a newborn’s health from 0 to 10. The mean is where the histogram would balance.',
      ], { demo: { type: 'ch4_dist', ...apgar, note: 'μ = 8.128. It need not be a possible value: it is the long-run average over many babies. Choose 7 to 10 to find P(X ≥ 7) = 0.908.' } }),
      concept('A continuous mean', [
        'For a continuous variable with density f(x), the sum becomes an integral: μ = ∫ x f(x) dx.',
      ], { code: text('f(x) = x²/9   for 0 < x < 3\n\nμ = ∫₀³ x · x²/9 dx = x⁴/36 from 0 to 3 = 81/36 = 2.25') }),
      concept('The law of large numbers', [
        'As the number of observations grows, the sample mean x̄ gets closer and closer to the population mean μ.',
        'Roll a die and follow the average of all your rolls.',
      ], { demo: { type: 'ch4_longrun', values: [1, 2, 3, 4, 5, 6], probs: [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6], name: 'average roll', max: 5000, note: 'No single roll can be 3.5, yet the average heads there.' } }),
      ...qs('4.4-5', '4.4-7'),
    ],
  },

  variance: {
    id: 'ch4_variance', title: 'Variance of a random variable',
    steps: [
      concept('Spread around μ', [
        'The **variance** is the weighted average of squared distances from the mean: σ² = Σ (xᵢ − μ)² pᵢ.',
        'The **standard deviation** σ is its square root.',
      ], {
        demo: {
          type: 'trace',
          code: text('x:            0      1      2      3\np:           1/8    3/8    3/8    1/8\nμ = 1.5\n(x - μ)²:    2.25   0.25   0.25   2.25\nσ² = 2.25/8 + 0.75/8 + 0.75/8 + 2.25/8 = 0.75\nσ = √0.75 = 0.866'),
          frames: [
            { line: [1, 2], note: 'Number of heads in three tosses.' },
            { line: 3, note: 'The mean, (0×1 + 1×3 + 2×3 + 3×1) / 8.' },
            { line: 4, note: 'Square each distance from the mean.' },
            { line: 5, note: 'Weight each square by its probability and add.' },
            { line: 6, note: 'Back to the original units.' },
          ],
        },
      }),
      concept('A shortcut', [
        'σ² = E(X²) − (E(X))². It works for discrete and continuous variables.',
        'For Apgar scores, σ² = 2.066 and σ = 1.437: scores typically differ from 8.128 by about 1.4.',
      ], { code: text('f(x) = x²/9 on (0, 3),  μ = 2.25\n\nE(X²) = ∫₀³ x² · x²/9 dx = 3⁵/45 = 5.4\nσ² = 5.4 - 2.25² = 0.3375') }),
      ...qs('4.4-6'),
    ],
  },

  combine: {
    id: 'ch4_combine', title: 'Rules for means and variances',
    steps: [
      concept('Means', [
        'Changing units: μ of (a + bX) = a + bμ.',
        'Sums and differences: the mean of X + Y is μX + μY, and of X − Y is μX − μY. This holds **always**.',
        'Crickets average 1.2 inches long, so in centimetres the mean is 2.54 × 1.2 = 3.05 cm.',
      ]),
      concept('Variances', [
        'Changing units: σ² of (a + bX) = b²σ². Adding a does nothing to the spread.',
        'If X and Y are **independent**, the variance of X + Y and of X − Y are both σ²X + σ²Y.',
        'With correlation ρ: σ² of (X ± Y) = σ²X + σ²Y ± 2ρσXσY.',
        'Add variances, never standard deviations.',
      ]),
      concept('An investment mix', [
        'Put 20% into Treasury bills (X) and 80% into a stock index fund (Y). The return is R = 0.2X + 0.8Y.',
      ], {
        demo: {
          type: 'trace',
          code: text('bills:   μX = 5.0%    σX = 2.9%\nstocks:  μY = 13.2%   σY = 17.6%    ρ = -0.11\nμR = 0.2×5.0 + 0.8×13.2 = 11.56%\nσ²R = (0.2×2.9)² + (0.8×17.6)² + 2(-0.11)(0.2×2.9)(0.8×17.6)\nσ²R = 196.786\nσR = √196.786 = 14.03%'),
          frames: [
            { line: [1, 2], note: 'The two investments are slightly negatively correlated.' },
            { line: 3, note: 'Means combine directly.' },
            { line: 4, note: 'Scale each standard deviation by its weight, square, and include the correlation term.' },
            { line: 5, note: 'This is a variance.' },
            { line: 6, note: 'The mix is less variable than stocks alone (17.6%).' },
          ],
        },
      }),
      ...qs('4.4-1', '4.4-2', '4.4-3', '4.4-4'),
    ],
  },

  general: {
    id: 'ch4_general', title: 'General addition and conditional probability',
    steps: [
      concept('Events that overlap', [
        'For **any** two events: P(A or B) = P(A) + P(B) − P(A and B). Without the last term the overlap is counted twice.',
        'The **conditional probability** of A given B is P(A | B) = P(A and B) / P(B): only the outcomes in B still count.',
      ], { demo: { type: 'ch4_dice', a: 'seven', b: 'double', note: 'Choose pairs of events. Find a pair that is disjoint, and one that is independent (try “sum is 7” with “first die is 4”).' } }),
      concept('Reading a two-way table', [
        'The same table answers three different questions. The difference is what you divide by.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Marginal', 'P(employed) = 600/900 ≈ 0.667', 'One variable alone: use a total and divide by everyone.'],
            ['And', 'P(female and employed) = 140/900 ≈ 0.156', 'Both at once: one cell divided by everyone.'],
            ['Given', 'P(employed | female) = 140/400 = 0.35', 'Given female: divide by the 400 women only.'],
          ].map(([label, result, note]) => ({ label, result, note, code: text('          Employed  Unemployed  Total\nMale           460          40    500\nFemale         140         260    400\nTotal          600         300    900') })),
        },
      }),
      ...qs('4.5-1', '4.5-2', '4.5-3', '4.5-4'),
    ],
  },

  trees: {
    id: 'ch4_trees', title: 'Tree diagrams and Bayes’s rule',
    steps: [
      concept('General multiplication rule', [
        'For any two events: P(A and B) = P(A) × P(B | A).',
        '29% of Internet users download music and 67% of downloaders don’t care about copyright, so 0.29 × 0.67 ≈ 19% do both.',
        'A and B are independent exactly when P(B | A) = P(B).',
      ]),
      concept('Tree diagrams', [
        'Multiply **along** a path. Then **add** the paths that lead to the event.',
      ], {
        demo: {
          type: 'trace',
          code: text('age      P(age)   P(chat | age)   product\n18-29     0.29        0.47         0.1363\n30-49     0.47        0.21         0.0987\n50+       0.24        0.07         0.0168\nP(chat) = 0.1363 + 0.0987 + 0.0168 = 0.2518'),
          frames: [
            { line: 2, note: 'Follow one path: aged 18 to 29, then chats. Multiply the two numbers.' },
            { line: 3, note: 'The second path.' },
            { line: 4, note: 'The third path.' },
            { line: 5, note: 'The paths are disjoint, so add: about 25% of adult Internet users use chat rooms.' },
          ],
        },
      }),
      concept('Bayes’s rule', [
        'Bayes’s rule turns P(C | A) around into P(A | C): the path through A divided by the sum of all paths that give C.',
        'A woman in her 20s has a positive mammogram. How likely is it that she has breast cancer?',
      ], { demo: { type: 'ch4_tree', priors: [0.0004, 0.001, 0.01, 0.05, 0.1, 0.3, 0.5], sens: 0.8, fp: 0.1, names: ['Cancer', 'No cancer', 'Positive', 'Negative'], note: 'Only about **0.3%**: the disease is so rare that false positives far outnumber true ones. Raise P(Cancer) and watch the answer change.' } }),
    ],
  },
}

export default [
  { key: 'ch4_1', title: '4.1 Randomness', subtitle: 'Long-run proportions and independence', icon: '🎲', color: '#9c36b5', lessons: [L.random] },
  { key: 'ch4_2', title: '4.2 Probability models', subtitle: 'Sample spaces, rules and independent events', icon: '🧩', color: '#1971c2', lessons: [L.sample, L.rules, L.indep] },
  { key: 'ch4_3', title: '4.3 Random variables', subtitle: 'Discrete, continuous and Normal', icon: '📈', color: '#e8590c', lessons: [L.discrete, L.continuous] },
  { key: 'ch4_4', title: '4.4 Mean and variance', subtitle: 'Expected value, spread and how they combine', icon: '⚖️', color: '#2f9e44', lessons: [L.mean, L.variance, L.combine] },
  { key: 'ch4_5', title: '4.5 General rules', subtitle: 'Conditional probability, trees and Bayes', icon: '🌳', color: '#c2255c', lessons: [L.general, L.trees] },
]
