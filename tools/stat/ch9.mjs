// Chapter 9: two-way tables and goodness of fit. Lessons from the lecture slides, questions from the tutorial.
import { concept, img, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const grades = img('ch9-grades', 'Final grade (A, B, C, D, F) by weekly study hours. Under 5 hours: 2, 3, 7, 4, 5, total 21. 5 to 10 hours: 3, 5, 5, 4, 6, total 23. Over 10 hours: 6, 5, 3, 4, 2, total 20. Column totals 11, 13, 15, 12, 13. Table total 64.')
const airline = img('ch9-airline', 'Satisfaction by service level. High: snacks 2, snacks and meals 15, snacks, meals and entertainment 17. Moderate: 16, 11, 10. Low: 21, 15, 5.')
const likes = img('ch9-likes', 'Table with gender across the top (male, female) and five rows: like very much 16 and 14, like somewhat 13 and 18, neutral 17 and 16, dislike somewhat 3 and 2, dislike very much 1 and 0.')
const dropout = img('ch9-dropout', 'Dropouts and completers by site. Atlanta: 16 dropouts, 134 completers. Denver: 21 dropouts, 379 completers.')
const die = img('ch9-die', 'Counts for die faces 1 to 6 in 60 tosses: 8, 12, 13, 9, 11, 7.')
const region = img('ch9-region', 'Orders by region: Northeast 68, Midwest 104, the row labelled Southwest 155, West 73, total 400.')

const airlineStory = 'An airline asked 112 passengers for their level of satisfaction and the level of on-board service they received, to see whether the two are related.'
const dieStory = 'A die is tossed 60 times. An investigator wants to know if there is enough evidence that the die is not fair.'
const ownerStory = 'A business owner compares a random sample of 400 orders with where the population lives: 21% northeast, 24% midwest, 35% south and 20% west.'

const Q = {
  '9.1-1': q('9.1-1', 'A table has four rows and five columns. The degrees of freedom for a test are',
    ['10.', '12.', '20.'], 1,
    'df = (r − 1)(c − 1) = 3 × 4 = 12. The number 20 is how many cells the table has.'),
  '9.1-2': q('9.1-2', 'The table relates final grade to the reported hours per week each student studied. The size of this table is',
    ['4 × 6.', '5 × 3.', '3 × 5.'], 2,
    'Size is rows × columns, not counting the totals: 3 study-time rows and 5 grade columns.', grades),
  '9.1-3': q('9.1-3', 'A study compared two infant formulas at two sites, Atlanta and Denver. Each subject was a dropout or a completer. A chi-square test gave χ² = 5.101 with P-value = 0.024. The correct conclusion is',
    ['there is an association between city and dropout rate.', 'Denver had a greater dropout rate.', 'any differences can be explained by sampling variability.'], 0,
    'P = 0.024 is below the usual 0.05, so we reject H₀ of no association. The dropout rate was in fact higher in Atlanta (16/150 = 10.7%) than in Denver (21/400 = 5.3%). At a 1% level we would not reject.', dropout),
  '9.1-4': q('9.1-4', 'In the grade and study-time table, the expected count of students who studied 5 to 10 hours per week **and** earned a B is',
    ['4.672.', '4.266.', '8.265.'], 0,
    'Row total × column total / table total = 23 × 13 / 64 = 4.672.', grades),
  '9.1-5': q('9.1-5', 'When examining the independence of two-way tables with the chi-square test, the null hypothesis is that',
    ['the row and column variables are dependent.', 'the row and column variables are independent.', 'the row and column variables are equal.'], 1,
    'H₀ is always the "nothing is going on" statement: knowing one variable tells you nothing about the other.'),
  '9.1-6': q('9.1-6', `${airlineStory} What is the null hypothesis being tested?`,
    ['Level of service and satisfaction are not related.', 'Level of service and satisfaction are related.', 'Greater level of service leads to greater satisfaction.'], 0,
    'The null hypothesis states no relationship. "Related" is the alternative, and the chi-square test does not test a direction or a cause.', airline),
  '9.1-7': q('9.1-7', `${airlineStory} What is the expected count of **high** satisfaction for passengers with **snacks + meals**?`,
    ['15', '11.84', '12.45'], 2,
    'The High row totals 34, the snacks + meals column totals 41 and the table totals 112, so 34 × 41 / 112 = 12.45. (15 is the observed count.)', airline),
  '9.1-8': q('9.1-8', `${airlineStory} What are the degrees of freedom of the test statistic?`,
    ['4', '6', '9'], 0,
    'The table has 3 rows and 3 columns: (3 − 1)(3 − 1) = 4.', airline),
  '9.1-9': q('9.1-9', 'In a test of no association between final grade and study hours, we are really studying a model of',
    ['independence.', 'comparing several populations.', 'neither (a) nor (b).'], 0,
    'There is one group of students, and two variables are recorded for each of them, so the question is whether the variables are independent. Note that the average expected count here is 64/15 = 4.27, below the lecture guideline of 5, so a real test would need some grade columns combined.', grades),
  '9.1-10': q('9.1-10', 'The table below is referred to as a',
    ['3 × 6 table.', '3 × 5 table.', '2 × 5 table.', '5 × 2 table.', '5 × 3 table.'], 3,
    'A table is r × c, rows first: 5 opinion rows and 2 gender columns.', likes),

  '9.2-1': q('9.2-1', `${dieStory} What is the most appropriate test?`,
    ['chi-square: independence test', 'chi-square: comparing several proportions test', 'chi-square: goodness-of-fit test'], 2,
    'There is one categorical variable (the face) and a claimed distribution to compare it with: 1/6 for each face.', die),
  '9.2-2': q('9.2-2', `${dieStory} What is the **expected** number of 3’s if the die is fair?`,
    ['6', '7', '10', '11'], 2,
    'Expected count = n × p = 60 × 1/6 = 10. It is the same for every face, whatever was observed.', die),
  '9.2-3': q('9.2-3', `${dieStory} What are the degrees of freedom for the chi-square test?`,
    ['5', '6', '10', '12'], 0,
    'For goodness of fit, df = number of categories − 1 = 6 − 1 = 5.', die),
  '9.2-4': q('9.2-4', `${dieStory} The chi-square statistic is 2.8. Is there sufficient evidence to conclude that the die is not fair? Use α = 0.05.`,
    ['yes', 'no'], 1,
    'With df = 5 the 5% critical value is 11.07. Since 2.8 is far below it (P ≈ 0.73), we do not reject H₀. This does not prove the die is fair.', die),
  '9.2-5': q('9.2-5', `${ownerStory} What is the **expected** number of sales from the south?`,
    ['155', '38.8', '140'], 2,
    'Expected count = n × p = 400 × 0.35 = 140. (155 is the observed count. The slide’s table labels that row "Southwest", but it is the south region of the question.)', region),
  '9.2-6': q('9.2-6', `${ownerStory} The degrees of freedom of the test statistic are`,
    ['5.', '3.', '4.'], 1,
    'There are 4 regions, so df = k − 1 = 3.', region),
}
const qs = picker(Q)

// ---------- interactive lessons ----------
const music = {
  label: 'Music and chocolate', rows: ['French', 'Italian', 'Other'], cols: ['None', 'French music', 'Italian music'],
  counts: [[30, 39, 30], [11, 1, 19], [43, 35, 35]],
  note: 'The rows are the kind of chocolate bought. **Column %** gives the distribution of purchases under each kind of music: Italian chocolate is 13.1%, 1.3% and 22.6%.',
}
const smoking = {
  label: 'Student and parent smoking', rows: ['Both parents', 'One parent', 'Neither'], cols: ['Smokes', 'Does not'],
  counts: [[400, 1380], [416, 1823], [188, 1168]],
  note: '**Row %** shows that 22.5%, 18.6% and 13.9% of students smoke. The test says these differ by more than chance would explain: χ² = 37.57, df = 2.',
}
const air = {
  label: 'Airline service', rows: ['High', 'Moderate', 'Low'], cols: ['Snacks', '+ Meals', '+ Meals + Ent.'],
  counts: [[2, 15, 17], [16, 11, 10], [21, 15, 5]],
  note: 'The tutorial’s airline table. Choose **(O − E)² / E** to see which cells push χ² up the most.',
}

const mms = {
  label: 'M&M’S colors', cats: ['Blue', 'Orange', 'Green', 'Yellow', 'Red', 'Brown'],
  counts: [9, 8, 12, 15, 10, 6], probs: [0.24, 0.2, 0.16, 0.14, 0.13, 0.13],
  note: 'Draw many samples from the company’s claim. The proportion with χ² at least as large as the real bag’s should settle near the P-value of about 0.07.',
}
const dice = {
  label: 'Die, 60 tosses', cats: ['1', '2', '3', '4', '5', '6'],
  counts: [8, 12, 13, 9, 11, 7], probs: Array(6).fill(1 / 6),
  note: 'The tutorial’s die. Even a perfectly fair die rarely gives exactly 10 of each face.',
}

const L = {
  question: {
    id: 'ch9_question', title: 'Two-way tables and hypotheses',
    steps: [
      concept('Are two categorical variables related?', [
        'A **two-way table** sorts counts by two categorical variables: the **row** variable and the **column** variable.',
        'Its size is **r × c**: the number of rows, then the number of columns. Totals do not count.',
        'We now test formally whether the two variables are **associated**.',
      ]),
      concept('Association arises in two forms', [
        '**Compare populations:** do two or more groups have the same distribution of a categorical variable?',
        '**Independence:** in one population, are two categorical variables independent?',
        'The arithmetic of the test is the same for both.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Several populations', 'H₀: the distribution is the same in every group', 'The music example compares purchases under three treatments: no music, French music and Italian music.', 'Samples: no music (84) | French music (75) | Italian music (84)\nRecord: which chocolate was bought'],
            ['One population', 'H₀: the two variables are independent', 'One group of students, with two things recorded about each: their own smoking and their parents’ smoking.', 'Sample: 5375 students\nRecord: student smokes? and how many parents smoke?'],
          ].map(([label, result, note, t]) => ({ label, result, note, code: text(t) })),
        },
      }),
      concept('The hypotheses', [
        '**H₀:** there is **no** association between the row and column variables.',
        '**Hₐ:** there **is** an association.',
        'Why not compare proportions two at a time? Many separate tests cause the problem of **multiple comparisons**. The chi-square test looks at the whole table at once.',
      ]),
      ...qs('9.1-2', '9.1-10', '9.1-5', '9.1-6', '9.1-9'),
    ],
  },

  expected: {
    id: 'ch9_expected', title: 'Expected cell counts',
    steps: [
      concept('Describe the data first', [
        'Compare **conditional distributions**, usually as row or column percents.',
        'Here 243 purchases were recorded while no music, French music or Italian music played. Switch the view.',
      ], { demo: { type: 'ch9_table', sets: [music] } }),
      concept('What would we expect if H₀ were true?', [
        '**Expected count = row total × column total / table total.**',
        'French chocolate with no music: 99 × 84 / 243 = 34.22.',
        'Expected counts usually have decimals, and they have the same row and column totals as the observed counts. The farther apart the two tables are, the more evidence against H₀.',
      ], {
        demo: {
          type: 'trace',
          code: text('row total (French chocolate) = 99\ncolumn total (no music)      = 84\ntable total                  = 243\nshare of all who bought French = 99 / 243 = 0.407\nexpected = 0.407 x 84 = 34.22'),
          frames: [
            { line: 1, note: 'French chocolate was bought 99 times in all.' },
            { line: 2, note: '84 purchases happened with no music.' },
            { line: 3, note: 'There were 243 purchases altogether.' },
            { line: 4, note: 'If music does not matter, this share is the same under every kind of music.' },
            { line: 5, note: 'So we expect that share of the 84 purchases. Same as 99 × 84 / 243.' },
          ],
        },
      }),
      ...qs('9.1-4', '9.1-7'),
    ],
  },

  statistic: {
    id: 'ch9_statistic', title: 'The chi-square statistic',
    steps: [
      concept('One number for the whole table', [
        '**χ² = Σ (observed − expected)² / expected**, added over all r × c cells.',
        'Close agreement gives a small χ². Large differences give a large χ², which is evidence against H₀.',
        'For the music data: χ² = 0.52 + 2.33 + … + 0.42 = 18.28. Change a count and watch χ² respond.',
      ], { demo: { type: 'ch9_table', sets: [{ ...music, note: 'Choose **(O − E)² / E**. The Italian chocolate cells contribute most. Then move counts toward the expected ones and see χ² shrink.' }] } }),
      concept('The chi-square distributions', [
        'A family of curves that take only positive values and are **skewed to the right**. Each is named by its **degrees of freedom**.',
        'For an r × c table, **df = (r − 1)(c − 1)**.',
        'The **P-value** is the area to the **right** of the observed χ².',
      ], {
        demo: {
          type: 'ch9_chisq',
          examples: [{ label: 'Music', df: 4, x: 18.28 }, { label: 'Die', df: 5, x: 2.8 }, { label: 'One df', df: 1, x: 3.84 }],
          note: 'Table F gives only a range: for the music data, P is between 0.001 and 0.0025. Raise the degrees of freedom and the curve moves right and flattens.',
        },
      }),
      ...qs('9.1-1', '9.1-8'),
    ],
  },

  test: {
    id: 'ch9_test', title: 'Running the chi-square test',
    steps: [
      concept('The procedure', [
        '1. Describe the table with row or column percents.',
        '2. Find the expected counts and compute χ².',
        '3. Compare χ² with the critical values in Table F to find the approximate P-value.',
        '4. State a conclusion about the association, in the words of the problem.',
      ]),
      concept('Smoking habits of students and parents', [
        '**H₀:** there is no association between student smoking and parents’ smoking. **Hₐ:** there is an association.',
        'Here χ² = 37.57 with df = (3 − 1)(2 − 1) = 2, so P < 0.0005. We reject H₀.',
        'This shows an association. It does not by itself show that parents’ smoking **causes** students to smoke.',
      ], { demo: { type: 'ch9_table', sets: [smoking, air] } }),
      concept('Conditions for the test', [
        'The **average** of the expected counts is 5 or more, and **every** expected count is 1 or more.',
        'For a **2 × 2** table, all four expected counts should be 5 or more.',
        'If the conditions fail, combine rows or columns into a smaller table.',
      ], {
        demo: {
          type: 'ch9_table',
          sets: [{
            label: 'A small 2 × 2 table', rows: ['Group 1', 'Group 2'], cols: ['Yes', 'No'], counts: [[4, 6], [2, 8]],
            note: 'Here two expected counts are 3, so the test cannot be trusted. Add observations until every expected count reaches 5.',
          }],
        },
      }),
      ...qs('9.1-3'),
    ],
  },

  fit: {
    id: 'ch9_fit_idea', title: 'Testing a claimed distribution',
    steps: [
      concept('One variable, one claim', [
        'Mars says M&M’S milk chocolate candies are 24% blue, 20% orange, 16% green, 14% yellow, 13% red and 13% brown.',
        'A sample bag of 60 had 9 blue, 8 orange, 12 green, 15 yellow, 10 red and 6 brown. This is a **one-way table**.',
        'Six separate z tests would be inefficient and would not judge all the colors at once. We need **one** test: **chi-square goodness of fit**.',
      ]),
      concept('Hypotheses and expected counts', [
        '**H₀:** p_blue = 0.24, p_orange = 0.20, …, p_brown = 0.13. **Hₐ:** at least one of these is incorrect.',
        '**Expected count = n × p.** For blue: 60 × 0.24 = 14.40.',
        'Change the counts, or draw samples from a world where the claim is true.',
      ], { demo: { type: 'ch9_fit', sets: [mms, dice] } }),
      ...qs('9.2-1', '9.2-2', '9.2-5'),
    ],
  },

  fitTest: {
    id: 'ch9_fit_test', title: 'The goodness-of-fit test',
    steps: [
      concept('The same statistic', [
        'For a variable with **k** categories and claimed probabilities p₁, …, pₖ:',
        '**χ² = Σ (observed − expected)² / expected**, with **df = k − 1**.',
        'The P-value is the area to the right of χ². All expected counts should be at least 5.',
      ], {
        demo: {
          type: 'trace',
          code: text('blue    (9 - 14.40)^2 / 14.40 = 2.025\norange  (8 - 12.00)^2 / 12.00 = 1.333\ngreen   (12 - 9.60)^2 / 9.60  = 0.600\nyellow  (15 - 8.40)^2 / 8.40  = 5.186\nred     (10 - 7.80)^2 / 7.80  = 0.621\nbrown   (6 - 7.80)^2 / 7.80   = 0.415\nchi-square = 10.180,  df = 6 - 1 = 5'),
          frames: [
            { line: 1, note: 'Fewer blue candies than expected.' },
            { line: 2, note: 'Fewer orange too.' },
            { line: 3, note: 'A few more green.' },
            { line: 4, note: 'Yellow is the biggest surprise and the biggest part.' },
            { line: 5, note: 'Red is slightly high.' },
            { line: 6, note: 'Brown is slightly low.' },
            { line: 7, note: 'Add the six parts.' },
          ],
        },
      }),
      concept('The conclusion', [
        'With df = 5, χ² = 10.18 falls between the table values 9.24 (p = 0.10) and 11.07 (p = 0.05).',
        'So 0.05 < P < 0.10. We **fail to reject H₀** at α = 0.05: there is not enough evidence that the claimed color distribution is wrong.',
        'Failing to reject does not prove the claim is true.',
      ], {
        demo: {
          type: 'ch9_chisq',
          examples: [{ label: 'M&M’S', df: 5, x: 10.18 }, { label: 'Die', df: 5, x: 2.8 }],
          note: 'Slide χ² to the 5% cut and watch the decision change.',
        },
      }),
      ...qs('9.2-3', '9.2-6', '9.2-4'),
    ],
  },
}

export default [
  { key: 'ch9_1', title: '9.1 Two-way tables', subtitle: 'Expected counts and the chi-square test', icon: '🔢', color: '#9c36b5', lessons: [L.question, L.expected, L.statistic, L.test] },
  { key: 'ch9_2', title: '9.2 Goodness of fit', subtitle: 'Does the data match a claimed distribution?', icon: '🎲', color: '#0c8599', lessons: [L.fit, L.fitTest] },
]
