// Chapter 5: sampling distributions. Lessons from the lecture slides, questions from the tutorial.
import { concept, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const penny = 'When a particular penny is held on its edge and spun, the probability that heads are face up when the coin comes to rest is 4/9. If the coin is spun four times,'
const incomes = 'Incomes in a certain town are strongly right-skewed with mean $36,000 and standard deviation $7000. A random sample of 75 households is taken.'
const juice = 'The contents of bottles of juice are Normally distributed with a mean of 300 ml and a standard deviation of 5 ml.'
const crackers = 'As part of a promotion for a new type of cracker, free samples are offered to shoppers in a local supermarket. The probability that a shopper will buy a packet of crackers after tasting the free sample is 0.200. Different shoppers can be regarded as independent trials.'
const crackers30 = `${crackers} If p̂ is the proportion of the next 100 shoppers who buy a packet of the crackers after tasting a free sample, then the probability that **fewer than 30%** buy a packet after tasting a free sample is approximately (do not use the continuity correction)`
const spam = 'A communication monitoring company claims that 45% of email messages are spam.'
const act = 'The scores of individual students on the American College Testing (ACT) Program composite college entrance examination have a Normal distribution with'

const Q = {
  '5.1-1': q('5.1-1', 'Suppose a population can be described with a Normal distribution with μ = 20 and σ = 1.1. In this example, μ is a',
    ['statistic.', 'parameter.', 'distribution.'], 1,
    'μ describes the whole population, so it is a **parameter**.'),
  '5.1-2': q('5.1-2', 'A survey is conducted of 300 likely voters. The proportion, p̂ = .52, for a particular candidate is an example of a',
    ['statistic.', 'parameter.', 'distribution.'], 0,
    'p̂ is computed from the 300 voters who were asked, which is a sample, so it is a **statistic**.'),
  '5.1-3': q('5.1-3', 'If the sampling distribution of a statistic is centered near the true parameter being estimated, we would say it has small',
    ['bias.', 'variability.', 'margin of error.'], 0,
    '**Bias** is about the center of the sampling distribution. Variability and margin of error are about its spread.'),
  '5.1-4': q('5.1-4', 'Interest is in estimating a population mean. Which of the following sample sizes would have the lowest variability in the sampling distribution?',
    ['10', '100', '1000'], 2,
    'The standard deviation of x̄ is σ/√n, so the largest n gives the smallest spread.'),
  '5.1-5': q('5.1-5', 'A population distribution has a mean of 100 and variance of 16. The **mean** of the sampling distribution with sample of size 25 would be',
    ['4.', '100.', '0.8.'], 1,
    'The mean of x̄ equals the population mean, whatever the sample size: 100.'),
  '5.2-1': q('5.2-1', 'A population distribution has a mean of 100 and variance of 16. The **standard deviation** of the sampling distribution with a sample of size 25 would be',
    ['0.64.', '4.', '0.8.'], 2,
    'The variance is 16, so σ = 4. Then σ/√n = 4/√25 = 0.8.'),
  '5.2-3': q('5.2-3', `${act} mean 18.6 and standard deviation 6.0. At Northside High, 36 seniors take the test. If the scores at this school have the same distribution as national scores, the sampling distribution of the average (sample mean) score for the 36 students is`,
    ['approximately Normal, but the approximation is poor.', 'approximately Normal, and the approximation is good.', 'exactly normal.'], 2,
    'The population itself is Normal, so x̄ is exactly N(18.6, 6/√36 = 1) for any n. The central limit theorem is only needed when the population is not Normal.'),
  '5.2-4a': q('5.2-4a', `${incomes} What is the **standard deviation** of the sample mean?`,
    ['$808.29', '$93.33', '$7000'], 0,
    'σ/√n = 7000/√75 = 808.29. Skewness changes nothing in this formula.'),
  '5.2-5': q('5.2-5', `${incomes} What is the probability that the sample mean is **greater than $37,000**?`,
    ['0.4432', '0.1080', '0'], 1,
    'With n = 75 the central limit theorem applies despite the skew. z = (37,000 − 36,000)/808.29 = 1.24, and P(Z > 1.24) ≈ 0.108.'),
  '5.2-9': q('5.2-9', `${juice} There is a 6.3% chance that the average contents of a six-pack will exceed how many ml?`,
    ['301.11', '302.12', '303.12'], 2,
    'For six bottles σ/√n = 5/√6 = 2.04. An area of 0.063 above means an area of 0.937 below, so z = 1.53. Then 300 + 1.53 × 2.04 = 303.12 ml.'),
  '5.2-10': q('5.2-10', `${juice} What is the probability that the contents of an **individual** bottle will be between 294 ml and 306 ml?`,
    ['0.5392', '0.8419', '0.7698'], 2,
    'This is one bottle, so use σ = 5 and not σ/√n. z = ±1.2, and the area between is 0.8849 − 0.1151 = 0.7698.'),
  '5.2-12': q('5.2-12', `${act} mean that varies slightly from year to year and standard deviation 6.0. You plan to take an SRS of size n of the students who took the ACT exam this year and compute the mean score of the students in your sample. You will use this to estimate the mean score of all students this year. In order for the standard deviation of x̄ to be no more than 0.1, how large should n be?`,
    ['at least 60', 'at least 3600', 'This cannot be determined because we do not know the true mean of the population.'], 1,
    'We need 6/√n ≤ 0.1, so √n ≥ 60 and n ≥ 3600. The mean μ does not appear in the formula.'),
  '5.3-1': q('5.3-1', 'Which of the following situations follow a binomial distribution? I. Recording the sex of 50 births at the local hospital. II. A coin is flipped until there is a “head.” III. A deck of 52 cards is flipped until we see a “heart.”',
    ['I only', 'I and II only', 'I, II, and III only'], 0,
    'A binomial count needs a number of trials fixed in advance. II and III continue until something happens. III also lacks independence, because the cards are not put back.'),
  '5.3-2': q('5.3-2', `${penny} the probability that the coin will come up heads **exactly twice** is (assume trials are independent)`,
    ['16/81.', '0.366.', '0.061.'], 1,
    'C(4, 2) × (4/9)² × (5/9)² = 6 × 400/6561 = 0.366.'),
  '5.3-3': q('5.3-3', `${penny} you would expect how many heads?`,
    ['9/16', '16/9', '2'], 1,
    'μ = np = 4 × 4/9 = 16/9. It would be 2 only if heads and tails were equally likely.'),
  '5.3-4': q('5.3-4', 'You decide to test a friend for ESP using a standard deck of 52 playing cards, with 13 cards in each of four suits. You shuffle the deck, select a card at random, and ask your friend to guess its suit. After the guess, you return the card to the deck, shuffle, and repeat. You do this a total of 100 times. Let X be the number of correct guesses in the 100 trials. The **standard deviation** of X is',
    ['0.433.', '4.33.', '18.75.'], 1,
    'Guessing gives p = 1/4. σ = √(np(1 − p)) = √(100 × 0.25 × 0.75) = √18.75 = 4.33. The value 18.75 is the variance.'),
  '5.3-5': q('5.3-5', 'Which of the following might be reasonably modeled by the binomial distribution?',
    ['the number of customers that enter a store in a 1 hour period, assuming customers enter independently', 'the number of questions you get correct on a 100-question multiple-choice exam in which each question has only four possible answers (assume you have studied extensively for the test)', 'none of the above'], 2,
    'Customers give no fixed number of trials n. On an exam you studied for, the chance of being right differs from question to question, so p is not the same on every trial.'),
  '5.3-6': q('5.3-6', 'There are 20 multiple-choice questions on an exam, each having responses a, b, c, or d. Each question is worth 5 points, and only one response per question is correct. Suppose a student guesses the answer to each question, and her guesses are independent. If the student needs at least 40 points to pass the test, the probability the student passes is closest to',
    ['0.0609.', '0.1019.', '0.9590.'], 1,
    '40 points means at least 8 correct. With X ~ B(20, 0.25), P(X ≥ 8) = 1 − P(X ≤ 7) ≈ 0.102. The value 0.0609 is only P(X = 8).'),
  '5.3-7': q('5.3-7', 'A backpacking party carries five emergency flares, each of which will light with a probability of 0.80. What is the probability that, at most, two will light?',
    ['0.058', '0.057', '0.059'], 0,
    'P(0) + P(1) + P(2) = 0.00032 + 0.0064 + 0.0512 = 0.05792, which rounds to **0.058**. The tutorial slide marks 0.057, which is what you get by cutting off the digits instead of rounding.'),
  '5.3-8': q('5.3-8', `${crackers} If p̂ is the proportion of the next 100 shoppers who buy a packet of the crackers after tasting a free sample, then it has approximately an`,
    ['N(0.2, √((.2)(.8)) = 0.4) distribution', 'N(0.2, √((.2)(.8)/100) = 0.04) distribution', 'N(0.2, √(100(.2)(.8)) = 4) distribution'], 1,
    'For a proportion the mean is p = 0.2 and the standard deviation is √(p(1 − p)/n) = 0.04. The value 4 is the standard deviation of the count.'),
  '5.3-9': q('5.3-9', crackers30, ['0.3000', '0.9938', 'none of the above'], 1,
    'z = (0.30 − 0.20)/0.04 = 2.5, and P(Z < 2.5) = 0.9938.'),
  '5.3-9c': q('5.3-9c', crackers30, ['0.3000', '0.9938', 'none of the above'], 1,
    'The Normal approximation gives P(p̂ < 0.30) = P(Z < 2.5) = 0.9938. The exact binomial value of P(X ≤ 29) is about 0.989. A calculator’s binomcdf(100, .2, 30) gives 0.9939, but it also counts exactly 30 buyers, which is not “fewer than 30%”.'),
  '5.3-10': q('5.3-10', 'In a pre-election poll, 400 of the 500 probable voters polled favored the incumbent. In this poll, the sample proportion, p̂, of those favoring the **challenger** is',
    ['0.80.', '0.20.', '0.50.'], 1,
    '500 − 400 = 100 voters favor the challenger, and 100/500 = 0.20.'),
  '5.3-12': q('5.3-12', 'It is known that 20% of a certain type of scratch-and-win tickets are winners. If you buy 10 tickets, what is the probability that at least two of them are winners?',
    ['0.107', '0.625', '0.268'], 1,
    'P(X ≥ 2) = 1 − P(0) − P(1). Table C gives 1 − (0.107 + 0.268) = 0.625. Without rounding first, the answer is 0.624.'),
  '5.3-13': q('5.3-13', 'It is known that 20% of a certain type of scratch-and-win tickets are winners. If you buy 100 tickets, what is the approximate probability that at least 25 of them are winners?',
    ['0.1056', '0.1539', '0.2061'], 0,
    'μ = 20 and σ = √(100 × 0.2 × 0.8) = 4. z = (25 − 20)/4 = 1.25, and P(Z ≥ 1.25) = 0.1056.'),
  '5.3-14': q('5.3-14', 'We want to take a sample of 100 items out of a large batch for quality-control purposes. Based on past history, the proportion of defective items is 4%. Can we use the Normal approximation to the binomial distribution to find the probability of finding more than five defective items in the sample of 100?',
    ['yes, because n is large', 'no', 'we do not have enough information'], 1,
    'np = 100 × 0.04 = 4, which is below 10. A large n is not enough when p is this small.'),
  '5.3-15': q('5.3-15', 'A national poll of 600 men announced that the proportion in the survey who claimed to help their wives at home was 85%. If we took a larger poll of 1200 men, what will be the **standard deviation** of the number of men who help at home, based on the first survey?',
    ['12.37', '17.32', '153'], 0,
    'Use p = 0.85 with the new n: √(1200 × 0.85 × 0.15) = √153 = 12.37. The value 153 is the variance.'),
  '5.3-16': q('5.3-16', 'From previous polls, it is believed that 66% of likely voters prefer the incumbent. A new poll of 500 likely voters will be conducted. In the new poll, if the proportion favoring the incumbent has not changed, what is the mean and standard deviation of the **number** preferring the incumbent?',
    ['μ = 330, σ = 10.59', 'μ = 0.66, σ = 0.021', 'μ = 330, σ = 18.17'], 0,
    'For a count, μ = np = 330 and σ = √(500 × 0.66 × 0.34) = 10.59. The second choice describes the proportion p̂.'),
  '5.3-17': q('5.3-17', `${spam} Suppose you randomly select twelve messages from your inbox. What is the probability that at least seven of them are spam?`,
    ['0.2607', '0.1489', '0.8882'], 0,
    'With X ~ B(12, 0.45), add P(X = 7) through P(X = 12) from Table C to get 0.2607. The value 0.1489 is only P(X = 7).'),
  '5.3-18': q('5.3-18', `${spam} After being on vacation you return to 250 emails in your inbox. What is the approximate probability that at least 40% are spam?`,
    ['0.9441', '0.7500', '0.6341'], 0,
    'p̂ is approximately Normal with mean 0.45 and standard deviation √(0.45 × 0.55/250) = 0.0315. z = (0.40 − 0.45)/0.0315 = −1.59, so P(p̂ ≥ 0.40) ≈ 0.944.'),
}
const qs = picker(Q)

// ---------- interactive lessons ----------
const parameters = {
  id: 'ch5_parameters', title: 'Parameters and statistics',
  steps: [
    concept('Which group does the number describe?', [
      'A **parameter** describes the **population**. Its value is usually unknown, because we cannot examine everyone.',
      'A **statistic** describes a **sample**. We compute it from the data and use it to estimate a parameter.',
      'Remember: **s**tatistics come from **s**amples, **p**arameters from **p**opulations.',
    ], { code: text('             population (parameter)   sample (statistic)\nmean         μ                        x̄\nstd. dev.    σ                        s\nproportion   p                        p̂') }),
    concept('Statistical inference', [
      '**Statistical inference** uses information from a sample to draw conclusions about a wider population.',
      'Collect data from a representative sample, compute a statistic, then make an inference about the population.',
    ]),
    ...qs('5.1-1', '5.1-2'),
  ],
}

const variability = {
  id: 'ch5_variability', title: 'Sampling variability, bias and spread',
  steps: [
    concept('Different samples, different answers', [
      'The value of a statistic varies in repeated random sampling. This is **sampling variability**.',
      'The **sampling distribution** of a statistic is the distribution of its values in all possible samples of the same size from the same population.',
      'Here 60% of a population would say yes. Take one sample at a time, then a thousand.',
    ], { demo: { type: 'ch5_sampling', pops: [{ kind: 'yesno', label: '60% say yes', p: 0.6 }], sizes: [25, 100, 400], note: 'The red line marks the parameter p. The values of p̂ pile up around it, and a larger n packs them more tightly.' } }),
    concept('Bias and variability', [
      '**Bias** is about the center: a statistic is **unbiased** when its sampling distribution is centered at the true parameter.',
      '**Variability** is the spread of the sampling distribution. Larger samples give a smaller spread.',
      'Random sampling reduces bias. A larger sample reduces variability, but does not repair bias. Compare the four cases, where `|` marks the true value.',
    ], {
      demo: {
        type: 'toggle',
        options: [
          ['Low bias, low spread', '              |\n            ●●●●●\n             ●●●', 'Centered and tight: the goal', 'Every sample gives an answer close to the truth.', false],
          ['Low bias, high spread', '              |\n ●   ●  ●   ● ● ●   ●  ●   ●\n       ●      ●      ●', 'Centered but spread out', 'Right on average, but one sample can be far off. Take a larger sample.', true],
          ['High bias, low spread', '              |\n                     ●●●●●\n                      ●●●', 'Tight but in the wrong place', 'The samples agree with each other and are all wrong. A larger sample will not help. Fix the sampling method.', true],
          ['High bias, high spread', '              |\n                ●  ●   ●  ● ●   ●\n                   ●     ●    ●', 'Spread out and off center', 'The worst case.', true],
        ].map(([label, t, result, note, bad]) => ({ label, result, note, bad, code: text(t) })),
      },
    }),
    ...qs('5.1-3', '5.1-4'),
  ],
}

const xbar = {
  id: 'ch5_xbar', title: 'Mean and standard deviation of x̄',
  steps: [
    concept('Two facts about sample means', [
      'The lengths of calls to a bank’s service center are strongly skewed, with a mean near 174 seconds. Take samples of calls and record each sample mean x̄.',
      'Sample means are **less variable** than individual observations, and **more Normal**.',
      'Draw samples with n = 1, then with n = 80. Both pictures share the same scale.',
    ], { demo: { type: 'ch5_sampling', pops: [{ kind: 'skewed', label: 'Call lengths', mean: 174, sd: 174 }], sizes: [1, 10, 80], note: 'At n = 80 the histogram of x̄ is narrow and close to symmetric, although the calls themselves are not. This is a simulated population shaped like the one in the lecture.' } }),
    concept('The formulas', [
      'For an SRS of size n from a population with mean μ and standard deviation σ:',
      'The mean of x̄ is **μ**, so x̄ is an unbiased estimator of μ.',
      'The standard deviation of x̄ is **σ/√n**. To cut it in half you need four times as many observations.',
    ], {
      demo: {
        type: 'trace',
        code: text('population: μ = 240, σ = 18\nn = 36:   mean of x̄ = 240\n          sd of x̄ = 18 / √36 = 3\nn = 144:  mean of x̄ = 240\n          sd of x̄ = 18 / √144 = 1.5'),
        frames: [
          { line: 1, note: 'The population has mean 240 and standard deviation 18.' },
          { line: 2, note: 'The sample mean is centered at the population mean.' },
          { line: 3, note: 'Its spread is smaller than σ by a factor of √36 = 6.' },
          { line: 4, note: 'A sample four times as large has the same center.' },
          { line: 5, note: 'But the standard deviation is half as big.' },
        ],
      },
    }),
    ...qs('5.1-5', '5.2-1', '5.2-4a', '5.2-12'),
  ],
}

const clt = {
  id: 'ch5_clt', title: 'The central limit theorem',
  steps: [
    concept('Normal population', [
      'If individual observations are N(μ, σ), then x̄ is exactly **N(μ, σ/√n)**, for every sample size n.',
    ]),
    concept('Any population', [
      'The **central limit theorem**: when n is large, x̄ is approximately N(μ, σ/√n), whatever the shape of the population, as long as σ is finite.',
      'Pick a population shape and raise n. The curve on the lower picture is the Normal curve that the theorem predicts.',
    ], {
      demo: {
        type: 'ch5_sampling',
        pops: [
          { kind: 'skewed', label: 'Right-skewed', mean: 50, sd: 10 },
          { kind: 'uniform', label: 'Flat', mean: 50, sd: 10 },
          { kind: 'peaks', label: 'Two peaks', mean: 50, sd: 10 },
          { kind: 'normal', label: 'Normal', mean: 50, sd: 10 },
        ],
        sizes: [1, 2, 5, 10, 30, 100],
        note: 'Flat and two-peaked populations look Normal very quickly. A skewed one needs a larger n.',
      },
    }),
    concept('Using the 68–95–99.7 rule', [
      'Take μ = 240 and σ = 18. About 95% of sample means fall within 2 standard deviations of x̄, that is 2σ/√n, of μ.',
    ], {
      demo: {
        type: 'trace',
        code: text('n = 144:   x̄ is about N(240, 18/√144 = 1.5)\n           95%: 240 ± 3   →  237 to 243\nn = 1296:  x̄ is about N(240, 18/√1296 = 0.5)\n           95%: 240 ± 1   →  239 to 241'),
        frames: [
          { line: 1, note: 'The central limit theorem gives the shape, center and spread.' },
          { line: 2, note: 'Two standard deviations on each side of 240.' },
          { line: 3, note: 'Nine times as many observations make the standard deviation 3 times smaller.' },
          { line: 4, note: 'The interval is 3 times narrower.' },
        ],
      },
    }),
    ...qs('5.2-3'),
  ],
}

const probability = {
  id: 'ch5_probability', title: 'Probabilities for a sample mean',
  steps: [
    concept('Will the time budget be enough?', [
      'Maintenance time for an air conditioner is strongly right-skewed with μ = 1 hour and σ = 1. A company will service 70 units and budgets 1.1 hours per unit.',
      'By the central limit theorem x̄ is about N(1, 1/√70 ≈ 0.12). Find z for 1.1 hours, then the area above it. Change n and the budget.',
    ], { demo: { type: 'ch5_mean', mean: 1, sd: 1, unit: 'hours', skewed: true, sizes: [70, 10, 30, 200], side: 'above', cut: { min: 0.5, max: 1.8, step: 0.01, start: 1.1 }, note: 'With n = 70 there is about a 20% chance of going over the budget. The slide gets 0.2033 because it rounds σ/√n to 0.12 first.' } }),
    concept('One item or an average?', [
      'For one item use **σ**. For the mean of n items use **σ/√n**. Read the question carefully.',
      'Juice bottles are N(300, 5) ml. Compare one bottle (dashed curve) with a six-pack average (solid curve).',
    ], { demo: { type: 'ch5_mean', mean: 300, sd: 5, unit: 'ml', sizes: [6, 1, 24], side: 'above', cut: { min: 290, max: 310, step: 0.01, start: 303.12 }, note: 'A six-pack average above 303.12 ml happens about 6.3% of the time, but a single bottle exceeds that much more often.' } }),
    concept('Sums and differences of Normal variables', [
      'If X and Y are independent Normal variables, then aX + bY is also Normal. In particular X + Y and X − Y are Normal.',
      'Means add or subtract as usual. **Variances add**, even for a difference.',
      'In golf, lower scores are better. Tom scores N(110, 10) and George N(100, 8), independently. How often does Tom score lower?',
    ], {
      demo: {
        type: 'trace',
        code: text('P(X < Y) = P(X - Y < 0)\nmean of X - Y = 110 - 100 = 10\nvariance      = 10² + 8² = 164\nsd            = √164 = 12.81\nz = (0 - 10) / 12.81 = -0.78\nP(Z < -0.78) = 0.2177'),
        frames: [
          { line: 1, note: 'Turn the comparison into one variable, the difference.' },
          { line: 2, note: 'The mean of the difference is the difference of the means.' },
          { line: 3, note: 'Add the variances, not the standard deviations.' },
          { line: 4, note: 'Take the square root.' },
          { line: 5, note: 'Standardize the value 0.' },
          { line: 6, note: 'Tom beats George in about 22% of rounds.' },
        ],
      },
    }),
    ...qs('5.2-5', '5.2-9', '5.2-10'),
  ],
}

const setting = {
  id: 'ch5_setting', title: 'The binomial setting',
  steps: [
    concept('Counting successes', [
      'A **binomial setting** has four conditions, remembered as **BINS**.',
      '**Binary**: each trial is a success or a failure. **Independent**: one trial tells nothing about another.',
      '**Number**: the number of trials n is fixed in advance. **Success**: the probability p is the same on every trial.',
      'Then the count X of successes has the binomial distribution **B(n, p)**, with values 0, 1, …, n. Tossing a fair coin 15 times gives B(15, 0.5).',
    ]),
    concept('Sampling from a population', [
      'Drawing an SRS without replacement is not exactly binomial, because each draw changes what is left.',
      'When the population is at least **20 times** the sample size, the count is still approximately B(n, p).',
      'A shipment of 10,000 CDs has 10% defective, and 10 are inspected. What is P(X = 0)?',
    ], { code: text('exact:     9000/10000 × 8999/9999 × … × 8991/9991 = 0.3485\nbinomial:  0.9 ^ 10                              = 0.3487') }),
    ...qs('5.3-1', '5.3-5'),
  ],
}

const formula = {
  id: 'ch5_binomial', title: 'Binomial probabilities',
  steps: [
    concept('The formula', [
      'The **binomial coefficient** C(n, k) = n! / (k! (n − k)!) counts the ways to place k successes among n trials. Note that 0! = 1.',
      'Then **P(X = k) = C(n, k) pᵏ (1 − p)ⁿ⁻ᵏ**.',
      'Each child of a couple has probability 0.25 of blood type O. They have five children.',
    ], {
      demo: {
        type: 'trace',
        code: text('X ~ B(5, 0.25)\nP(X = 3) = 10 × 0.25³ × 0.75² = 0.0879\nP(X = 4) =  5 × 0.25⁴ × 0.75¹ = 0.0146\nP(X = 5) =  1 × 0.25⁵ × 0.75⁰ = 0.0010\nP(X > 3) = P(X = 4) + P(X = 5) = 0.0156'),
        frames: [
          { line: 1, note: 'Five independent trials with the same p.' },
          { line: 2, note: 'There are C(5, 3) = 10 ways to choose which three children.' },
          { line: 3, note: 'Exactly four of the five.' },
          { line: 4, note: 'All five.' },
          { line: 5, note: 'Only about 1.6%, so the parents should be surprised.' },
        ],
      },
    }),
    concept('Explore the distribution', [
      'Table C in the textbook lists P(X = k). For “at most” or “at least”, add the entries, or use 1 minus the other side.',
      'The bars in color are the values that belong to the event.',
    ], { demo: { type: 'ch5_binomial', max: 25, n: 5, p: 0.25, k: 3, mode: 'eq', note: 'Try an exam of 20 questions guessed at random: n = 20, p = 0.25, at least 8 correct.' } }),
    ...qs('5.3-2', '5.3-6', '5.3-7', '5.3-12', '5.3-17'),
  ],
}

const meanSd = {
  id: 'ch5_binomialmean', title: 'Binomial mean and standard deviation',
  steps: [
    concept('Center and spread of a count', [
      'For X ~ B(n, p), the mean is **μ = np** and the standard deviation is **σ = √(np(1 − p))**.',
      'These formulas work only for binomial counts.',
      'Change n and p and watch where the bars sit and how wide they are.',
    ], { demo: { type: 'ch5_binomial', max: 100, n: 20, p: 0.5, k: 10, mode: 'eq', note: 'The mean is np. For a fixed n the spread is largest at p = 0.5.' } }),
    ...qs('5.3-3', '5.3-4', '5.3-15', '5.3-16'),
  ],
}

const proportion = {
  id: 'ch5_proportion', title: 'Sample proportions',
  steps: [
    concept('From a count to a proportion', [
      'The **sample proportion** is **p̂ = X / n**. If 840 of 2000 students say yes, p̂ = 840/2000 = 0.42.',
      'X is a count from 0 to n. p̂ is between 0 and 1, and does **not** have a binomial distribution.',
    ]),
    concept('Sampling distribution of p̂', [
      'For an SRS of size n from a population with proportion p of successes:',
      'The mean of p̂ is **p**, and its standard deviation is **√(p(1 − p)/n)**.',
      'For large n, p̂ is approximately Normal with that mean and standard deviation.',
    ], { demo: { type: 'ch5_sampling', pops: [{ kind: 'yesno', label: 'p = 0.2', p: 0.2 }, { kind: 'yesno', label: 'p = 0.5', p: 0.5 }, { kind: 'yesno', label: 'p = 0.85', p: 0.85 }], sizes: [10, 100, 400], note: 'With a small n and p near 0 or 1 the histogram is skewed. With a large n it follows the Normal curve.' } }),
    ...qs('5.3-10', '5.3-8', '5.3-9'),
  ],
}

const approximation = {
  id: 'ch5_approximation', title: 'Normal approximation',
  steps: [
    concept('When the bars look like a bell', [
      'As n grows, B(n, p) comes close to the Normal curve with mean np and standard deviation √(np(1 − p)).',
      'Rule of thumb: use it when **np ≥ 10** and **n(1 − p) ≥ 10**.',
      'Turn on the Normal curve. Then raise n, or push p toward 0.',
    ], { demo: { type: 'ch5_binomial', max: 100, n: 10, p: 0.8, k: 8, mode: 'ge', note: 'The approximation shown here has no continuity correction.' } }),
    concept('Worked example', [
      'Suppose 60% of adults would agree that shopping is frustrating. In a random sample of 2500, estimate the probability that 1520 or more agree.',
    ], {
      demo: {
        type: 'trace',
        code: text('X ~ B(2500, 0.6)\nnp = 1500, n(1 - p) = 1000   both at least 10\nμ = 1500\nσ = √(2500 × 0.6 × 0.4) = 24.49\nz = (1520 - 1500) / 24.49 = 0.82\nP(X ≥ 1520) ≈ P(Z ≥ 0.82) = 0.2061'),
        frames: [
          { line: 1, note: 'The population is huge compared with the sample, so the binomial model is fine.' },
          { line: 2, note: 'Check the rule of thumb.' },
          { line: 3, note: 'The mean of the count.' },
          { line: 4, note: 'Its standard deviation.' },
          { line: 5, note: 'Standardize 1520.' },
          { line: 6, note: 'About a 21% chance.' },
        ],
      },
    }),
    ...qs('5.3-14', '5.3-13', '5.3-18', '5.3-9c'),
  ],
}

export default [
  { key: 'ch5_1', title: '5.1 Inference', subtitle: 'Parameters, statistics, bias and variability', icon: '🎯', color: '#9c36b5', lessons: [parameters, variability] },
  { key: 'ch5_2', title: '5.2 Sample means', subtitle: 'The sampling distribution of x̄ and the central limit theorem', icon: '🔔', color: '#0c8599', lessons: [xbar, clt, probability] },
  { key: 'ch5_3', title: '5.3 Counts and proportions', subtitle: 'Binomial distributions, p̂ and the Normal approximation', icon: '🪙', color: '#c2255c', lessons: [setting, formula, meanSd, proportion, approximation] },
]
