// Chapter 1.1–1.3: lessons from the lecture slides, questions from the tutorial.
import { concept, expand, img, picker, q, text } from './helpers.mjs'

// ---------- tutorial questions ----------
const stemImg = img('stem', 'Stemplot. Stem 1: 6. Stem 2: 2 4 8 9. Stem 3: 0 1 1 2 3 6 7 8. Stem 4: 0 5 8. Stem 5: 0 1 8. Stem 6: 1.')
const carsImg = img('bar-cars', 'Bar graph of counts by car model: Chrysler 6, Dodge 8, Ford 45, Infinity 2, Jeep 7, Mercedes 3, Nissan 7, Toyota 22.')
const boxers = '121, 173, 157, 165, 170, 161, 142, 171, 184, 100, 145, 196'

const Q = {
  '1.1-1': q('1.1-1', 'When ordering vinyl replacement windows, these variables are specified for each window. Which one is **quantitative**?',
    ['window style: double hung, casement, or awning', 'area of the window opening in square inches', 'window style: single pane or double pane'], 1,
    'Area is a number with a unit, and adding or averaging areas makes sense. Both window styles only put each window into a group.'),
  '1.1-2': q('1.1-2', 'A survey of college students collected distance from home, age, major, gender, and class. The variable **major** is',
    ['quantitative.', 'categorical.', 'neither categorical nor numeric.'], 1,
    'A major places each student into one of several groups, so it is categorical.'),
  '1.1-3': q('1.1-3', 'A job application asks for your Social Security number, your address, and your phone number. Which of these variables are **not** categorical?',
    ['Social Security number', 'address', 'phone number', 'none, they are all categorical variables'], 3,
    'Social Security and phone numbers are made of digits, but averaging them means nothing. They identify or group people, so all three are categorical.'),
  '1.1-4': q('1.1-4', 'A statistics student studied a week of store sales and told the boss that the average UPC number was 1001264789 with a standard deviation of 45378. The boss should',
    ['make sure there are a lot of 1001264789 items on hand.', 'know that about 68% of all items had UPC codes between 1001219411 and 1001310167.', 'do nothing; the statistics reported are invalid.'], 2,
    'A UPC code is a label for a product, a categorical variable written with digits. Its mean and standard deviation have no meaning.'),

  '1.2-1': q('1.2-1', 'A sample of 160 downtown workers classified each worker by race. The bar for black workers is missing from the graph. The **proportion** of black workers in the sample must be',
    ['40%.', '25%.', '20%.'], 1,
    'The other bars are 80 + 20 + 20 = 120 workers, so 160 − 120 = 40 are missing. 40 / 160 = 25%.',
    img('bar-race', 'Bar graph of counts: white 80, black missing, asian 20, other 20.')),
  '1.2-2': q('1.2-2', 'A professor surveyed which car models her 100 students drive. What percentage drive a Ford?',
    ['40%', '45%', '50%'], 1, 'The Ford bar reaches 45, and 45 out of 100 students is 45%.', carsImg),
  '1.2-3': q('1.2-3', 'A professor surveyed which car models her students drive. What type of display is this?',
    ['bar graph', 'histogram', 'stemplot'], 0,
    'Car model is categorical. The separate bars, one per category, make a bar graph. A histogram has a number scale with touching bars.', carsImg),
  '1.2-4': q('1.2-4', 'The time plot shows the US motor vehicle death rate (deaths per million miles driven) for the 18 years 1960, 1962, …, 1994. If we drew a histogram of these 18 rates with classes 1–1.9, 2–2.9, 3–3.9, 4–4.9, and 5–5.9, we would',
    ['lose all information about trends over time.', 'be able to compute the number of years in this period for which the death rate was 5 or higher.', 'both of the above.'], 2,
    'A histogram only counts how many values fall in each class, so the order in time is gone. The 5–5.9 class still counts exactly the years with a rate of 5 or higher.',
    img('timeplot', 'Time plot of the death rate falling from about 5.5 in the mid 1960s to about 1.7 in 1994.')),
  '1.2-5': q('1.2-5', 'A random sample of 180 people had their blood glucose measured. The **shape** of the distribution of blood glucose levels is',
    ['unimodal, left-skewed.', 'bimodal.', 'unimodal, right-skewed.'], 2,
    'There is one main peak at the low end and a long tail toward high values, so it is skewed to the right. The small bump near 150 is not a second main peak.',
    img('glucose', 'Histogram of blood glucose with a tall peak near 75 and a long tail reaching past 200.')),
  '1.2-6': q('1.2-6', 'The histogram shows test scores for a class of 40 students. A score of 60 or higher passes. What percentage of students passed?',
    ['55%', '60%', '65%', '70%', '75%'], 2,
    'Add the bars from 60 upward: 5 + 9 + 7 + 5 = 26, and 26 / 40 = 65%.',
    img('scores', 'Histogram of scores in classes of width 10 from 30 to 100 with counts 3, 5, 6, 5, 9, 7, 5.')),

  '1.3-1': q('1.3-1', 'Consider this stemplot. The **mean** of the data',
    ['is 34.5.', 'is 37.', 'cannot be computed from the information.'], 1,
    'A stemplot keeps every value. The 20 values add to 740, and 740 / 20 = 37.', stemImg),
  '1.3-2': q('1.3-2', 'Consider this stemplot. The **median** of the data',
    ['is 30.5.', 'is 34.5.', 'cannot be computed from the information given.'], 1,
    'There are 20 values, so the median is the average of the 10th and 11th: (33 + 36) / 2 = 34.5.', stemImg),
  '1.3-3': q('1.3-3', 'The salaries (in thousands of dollars) of four sampled employees are 33, 31, 24, and 36. The **variance** of their salaries is',
    ['5.1.', '26.', '31.'], 1,
    'The mean is 31. Squared deviations: 4, 0, 49, 25, which add to 78. Divide by n − 1 = 3 to get 26. (5.1 is the standard deviation.)'),
  '1.3-4': q('1.3-4', 'The average GPA of 40 statistics students is 3.46. The average GPA of 32 calculus students is 3.58. Two calculus students, each with a GPA of 3.71, move to the statistics class. What are the new averages for statistics and calculus?',
    ['3.63 and 3.84', '3.59 and 3.71', '3.47 and 3.57'], 2,
    'Statistics: (40 × 3.46 + 7.42) / 42 = 3.47. Calculus: (32 × 3.58 − 7.42) / 30 = 3.57.'),
  '1.3-5': q('1.3-5', 'Scores on the SSHA survey for 150 first-year college women gave this boxplot and these statistics. The number of women with scores between 93.26 and 129.23 is',
    ['about 75.', 'about 50.', 'about 36.'], 0,
    '93.26 is Q₁ and 129.23 is Q₃. The middle half of the data lies between them: 150 × 0.50 = 75.',
    img('boxplot', 'Boxplot of SSHA scores. N 150, median 110.68, min 42.49, max 182.71, Q1 93.26, Q3 129.23.')),
  '1.3-6': q('1.3-6', 'The salaries (in thousands) of 20 employees, in order, are 28, 31, 34, 35, 37, 41, 42, 42, 42, 47, 49, 51, 52, 52, 60, 61, 67, 72, 75, 77. Every employee gets a $3000 raise. The **interquartile range** of the salaries will',
    ['be unchanged.', 'increase by $3000.', 'be multiplied by $3000.'], 0,
    'Q₁ and Q₃ both move up by 3000, so their difference stays the same. Adding a constant never changes spread.'),
  '1.3-7': q('1.3-7', 'A distribution has a mean of 100 and a median of 120. Its shape is most likely',
    ['skewed left.', 'skewed right.', 'symmetric.'], 0,
    'The mean is pulled toward the long tail. It is below the median, so the tail is on the left.'),
  '1.3-8': q('1.3-8', 'Which of these measures is **least** affected by outliers?',
    ['the mean', 'the standard deviation', 'the IQR'], 2,
    'The IQR uses only the middle half of the data. The mean and standard deviation use every value, including the extreme ones.'),
  '1.3-9': q('1.3-9', 'A couple just had sextuplets. What will be the standard deviation of the children\'s ages 10 years from now?',
    ['1.7 years', '10 years', '0 years'], 2,
    'All six will be the same age, so there is no spread and s = 0.'),
  '1.3-10': q('1.3-10', 'Does the value of the standard deviation depend on the value of the mean?',
    ['Yes. If the mean gets larger, the standard deviation will also get larger.', 'Yes. You need to know the mean to be able to calculate the standard deviation.', 'No. The center of a distribution and the spread are not related.'], 1,
    'The formula for s measures each value\'s distance from x̄, so the mean is needed. A larger mean does not by itself make s larger: adding a constant moves x̄ but leaves s unchanged.'),
  '1.3-11': q('1.3-11', 'A teacher gave a 25-question multiple-choice test. The standard deviation of the scores was 0. Based on this,',
    ['all the students had the same score.', 'she must have made a mistake.', 'about half the scores were above the mean.'], 0,
    's = 0 happens only when every value equals the mean.'),
  '1.3-12': q('1.3-12', 'The five-number summary of scores on a test is 35, 60, 65, 70, 90. Based on this,',
    ['there are no outliers.', 'there are low outliers.', 'there are both high and low outliers.'], 2,
    'IQR = 70 − 60 = 10, so 1.5 × IQR = 15. The fences are 45 and 85. The minimum 35 is below 45 and the maximum 90 is above 85.'),
  '1.3-13': q('1.3-13', `The weights of 12 boxers from various weight classes are ${boxers}. What is the **median**?`,
    ['151.5', '163', '157.1'], 1,
    'Order the values first. The 6th and 7th are 161 and 165, and their average is 163.'),
  '1.3-14': q('1.3-14', `The weights of 12 boxers from various weight classes are ${boxers}. How many values are **outliers**?`,
    ['0', '1', '2'], 1,
    'Q₁ = 143.5 and Q₃ = 172, so IQR = 28.5. The fences are 143.5 − 42.75 = 100.75 and 172 + 42.75 = 214.75. Only 100 falls outside.'),
  '1.3-16': q('1.3-16', 'A father gives each of his three children $25 for a movie and snacks. After each child buys a $9 ticket, what is the standard deviation of the money they have left?',
    ['$3', '$2.12', '$4', '$2.83', '$0'], 4,
    'Every child has $25 − $9 = $16. Equal values have a standard deviation of 0.'),
}
const qs = picker(Q)

// ---------- interactive lessons ----------
const weights = [192, 152, 135, 110, 128, 180, 260, 170, 165, 150, 110, 120, 185, 165, 212, 119, 165, 210, 186, 100, 195, 170, 120, 185, 175, 203, 185, 123, 139, 106]
const start = [16, 4, 5, 6, 5, 7, 12, 19, 10, 2, 25, 19, 38, 5, 24, 8, 6, 5, 53, 32, 13, 49, 11, 17]
const pets = [1, 3, 4, 4, 4, 5, 7, 8, 9]
// 60 IQ scores matching the class counts on the lecture slide (2, 3, 10, 16, 13, 10, 5, 1).
const iq = [2, 3, 10, 16, 13, 10, 5, 1].flatMap((n, c) => Array.from({ length: n }, (_, i) => 75 + c * 10 + Math.floor(((i + 0.5) * 10) / n)))

const L = {
  cases: {
    id: 'cases', title: 'Cases, variables, values',
    steps: [
      concept('What is in a data set?', [
        '**Cases** are the objects described by the data: customers, companies, subjects in a study.',
        'A **variable** is a characteristic of a case. Different cases can have different **values** of it.',
        'A **label** is a special variable that only tells the cases apart.',
        'Look at one small table three ways.',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['The cases', 'Each row is one case', 'Sara, Omar and Lina are the three cases. This data set has 3 cases.'],
            ['The label', 'ID is the label', 'ID only tells students apart. Nobody would average it.'],
            ['The variables', 'Major, age and height are variables', 'Sara has the value CS for major and the value 19 for age.'],
          ].map(([label, result, note]) => ({ label, result, note, code: text('ID    Name   Major   Age   Height (cm)\n101   Sara   CS      19    164\n102   Omar   Math    21    178\n103   Lina   CS      20    171') })),
        },
      }),
      concept('Ask who, what, why', [
        '**Who?** Which cases do the data describe, and how many are there?',
        '**What?** How many variables are there, how exactly are they defined, and in which units?',
        '**Why?** What are the data for, and can they answer the question?',
      ]),
      concept('Categorical or quantitative?', [
        'A **categorical** variable places each case into one of several groups.',
        'A **quantitative** variable takes numbers for which adding and averaging make sense.',
        'Digits are not enough. Test it: would the average mean anything?',
      ], {
        demo: {
          type: 'toggle',
          options: [
            ['Height', '164, 178, 171  →  average 171 cm', 'Quantitative', 'The average is a real height with a unit, so height is quantitative.', false],
            ['Major', 'CS, Math, CS  →  average ???', 'Categorical', 'You can count how many are in each major, but you cannot average majors.', false],
            ['Phone number', '0501111111, 0552222222, 0563333333', 'Categorical, even though it is digits', 'The average phone number is nobody’s number. It identifies, it does not measure.', false],
          ].map(([label, t, result, note, bad]) => ({ label, result, note, bad, code: text(t) })),
        },
      }),
      ...qs('1.1-1', '1.1-2', '1.1-3', '1.1-4'),
    ],
  },

  categorical: {
    id: 'categorical', title: 'Bar graphs and pie charts',
    steps: [
      concept('Start with a picture', [
        'Examine each variable by itself first, then the relationships between variables.',
        'Begin with a graph. Then add numerical summaries.',
        'The **distribution** of a variable tells what values it takes and how often it takes them.',
      ]),
      concept('Distribution of a categorical variable', [
        'List the categories with the **count** or **percent** in each one.',
        'A **bar graph** shows each as a bar height. A **pie chart** shows each as a slice of the whole.',
        'These 552 students named their first source for online research. Switch the graph and the units.',
      ], {
        demo: {
          type: 'bars',
          items: [['Google or Google Scholar', 406], ['Library database or website', 75], ['Wikipedia or online encyclopedia', 52], ['Other', 19]].map(([label, count]) => ({ label, count })),
          note: 'The bars make small groups easy to compare. The pie makes it clear that Google is about three quarters of the whole.',
        },
      }),
      ...qs('1.2-1', '1.2-2', '1.2-3'),
    ],
  },

  quantitative: {
    id: 'quantitative', title: 'Stemplots and histograms',
    steps: [
      concept('Stemplots', [
        'Split each value into a **stem** (all but the last digit) and a **leaf** (the last digit).',
        'Write the stems in a column, draw a line, and write each leaf beside its stem.',
        'Build one from the weights (in pounds) of a statistics class.',
      ], { demo: { type: 'stemplot', data: weights, note: 'Press **Next value**. The key is 20 | 3 = 203 pounds.' } }),
      concept('Splitting stems', [
        'If the data cover a small range, there are too few stems. **Split** each one.',
        'Leaves 0–4 go on the first copy of the stem, and leaves 5–9 on the second.',
      ], { code: text('15 | 0 2 4\n15 | 5 8 9\n16 | 1 3\n16 | 6 7\n17 | 0\n17 | 5 9') }),
      concept('Histograms', [
        'For many values, divide the range into **classes** of equal width and count the values in each.',
        'The bar height is the count (or percent) in that class. These are IQ scores of 60 fifth graders.',
        'Change the class width and watch the picture change.',
      ], {
        demo: {
          type: 'histogram', start: 75, widths: [10, 5, 20, 40],
          sets: [{ label: 'IQ scores', data: iq, note: 'Too many narrow classes look ragged. Too few wide classes hide the shape.' }],
        },
      }),
      ...qs('1.2-6'),
    ],
  },

  shape: {
    id: 'shape', title: 'Shape, outliers and time plots',
    steps: [
      concept('Read the overall pattern', [
        'Describe the pattern by its **shape**, **center** and **spread**.',
        'Then look for deviations from it. An **outlier** is a value that falls outside the pattern.',
      ], { img: img('skew', 'Three curves: symmetric, left-skewed with a long left tail, right-skewed with a long right tail.') }),
      concept('Skew and where the mean goes', [
        'A distribution is **skewed right** if the right tail is much longer than the left, and **skewed left** if the left tail is longer.',
        'Switch between the shapes and compare the mean with the median.',
      ], {
        demo: {
          type: 'histogram', start: 1, widths: [1],
          sets: [
            { label: 'Symmetric', data: expand([1, 3, 6, 9, 6, 3, 1], 1), note: 'Both sides mirror each other, so mean = median.' },
            { label: 'Right-skewed', data: expand([8, 9, 6, 4, 3, 2, 1], 1), note: 'The long right tail pulls the mean above the median.' },
            { label: 'Left-skewed', data: expand([1, 2, 3, 4, 6, 9, 8], 1), note: 'The long left tail pulls the mean below the median.' },
          ],
        },
      }),
      concept('Outliers', [
        'A large gap in a distribution is often a sign of an outlier. Always try to explain it.',
        'Alaska has unusually few residents aged 65 and over, and Florida unusually many.',
      ], { img: img('outliers', 'Histogram of percent of residents aged 65 and over by state, with Alaska far left and Florida far right.') }),
      concept('Time plots', [
        'A **time plot** puts time on the horizontal axis and the measured variable on the vertical axis.',
        'Look for a **trend** and for departures from it, and for patterns that repeat at regular intervals (**seasonal variation**).',
      ], { img: img('timeplots', 'Three time plots: freshman percentage, orange prices with a yearly pattern, and tuition rising over time.') }),
      ...qs('1.2-4', '1.2-5'),
    ],
  },

  center: {
    id: 'center', title: 'Center: mean and median',
    steps: [
      concept('The mean', [
        'Add the values and divide by how many there are: x̄ = (x₁ + x₂ + … + xₙ) / n.',
        'The mean is **not resistant**: one extreme value can drag it far.',
      ]),
      concept('The median', [
        'The **median** M is the midpoint: half the values are smaller and half are larger.',
        'Order the values. With odd n, take the middle one. With even n, average the two middle ones.',
      ], {
        demo: {
          type: 'trace',
          code: text('data:     8  3  10  5  4  9\nordered:  3  4  5  8  9  10\nmiddle:         5  8\nM = (5 + 8) / 2 = 6.5'),
          frames: [
            { line: 1, note: 'Six values, in no particular order.' },
            { line: 2, note: 'Always order them first.' },
            { line: 3, note: 'n = 6 is even, so there are two middle values: the 3rd and 4th.' },
            { line: 4, note: 'Average them.' },
          ],
        },
      }),
      concept('Feel the difference', [
        'Drag any dot (or select it and use the arrow keys). Pull the largest value far to the right.',
      ], { demo: { type: 'points', data: [3, 4, 5, 5, 6, 7, 8], min: 0, max: 30, show: ['mean', 'median'], note: 'The mean follows the dot you pull. The median barely moves: it is **resistant**.' } }),
      concept('A real example', [
        'Days needed to start a business in 24 countries. The mean is about 16.29 days but the median is 11.5.',
        'A few slow countries pull the mean up: the distribution is skewed right.',
      ], { demo: { type: 'points', data: start, min: 0, max: 60, show: ['mean', 'median'], note: 'Drag the 53-day country down and watch which number changes more.' } }),
      ...qs('1.3-1', '1.3-2', '1.3-13', '1.3-4', '1.3-7'),
    ],
  },

  quartiles: {
    id: 'quartiles', title: 'Quartiles, boxplots and outliers',
    steps: [
      concept('Quartiles', [
        '**Q₁** is the median of the values to the left of the median. **Q₃** is the median of those to the right.',
        'Minimum, Q₁, M, Q₃ and maximum make the **five-number summary**.',
      ], {
        demo: {
          type: 'trace',
          code: text('ordered:  1  3  4  4  4  5  7  8  9\nmedian:               4\nleft half:   1  3  4  4    Q1 = 3.5\nright half:  5  7  8  9    Q3 = 7.5\nsummary:  1   3.5   4   7.5   9'),
          frames: [
            { line: 1, note: 'Order the nine values.' },
            { line: 2, note: 'With n = 9, the median is the 5th value.' },
            { line: 3, note: 'Leave the median out. Q₁ is the median of the left half: (3 + 4) / 2.' },
            { line: 4, note: 'Q₃ is the median of the right half: (7 + 8) / 2.' },
            { line: 5, note: 'Smallest, Q₁, M, Q₃, largest.' },
          ],
        },
      }),
      concept('The 1.5 × IQR rule', [
        '**IQR = Q₃ − Q₁** is the spread of the middle half.',
        'A value is a suspected outlier if it is more than 1.5 × IQR below Q₁ or above Q₃.',
      ], {
        demo: {
          type: 'trace',
          code: text('Q1 = 5.5     Q3 = 21.5\nIQR = 21.5 - 5.5 = 16\n1.5 x IQR = 24\nlower fence = 5.5 - 24 = -18.5\nupper fence = 21.5 + 24 = 45.5\noutliers: 49 and 53'),
          frames: [
            { line: 1, note: 'These are the quartiles of the business start times.' },
            { line: 2, note: 'The middle half spans 16 days.' },
            { line: 3, note: 'This is how far a value may stray from the box.' },
            { line: 4, note: 'No time can be below this.' },
            { line: 5, note: 'Anything longer than this is suspicious.' },
            { line: 6, note: 'Two countries are above the upper fence.' },
          ],
        },
      }),
      concept('Boxplots', [
        'The box runs from Q₁ to Q₃ with a line at the median.',
        'The **whiskers** reach the smallest and largest values that are not outliers. Outliers are drawn one by one.',
        'Drag values and watch the box, the whiskers and the fences.',
      ], { demo: { type: 'points', data: start, min: 0, max: 60, show: ['box'], note: 'Red dots are outliers. Drag one back toward the others until it rejoins the whisker.' } }),
      ...qs('1.3-12', '1.3-14', '1.3-5', '1.3-8'),
    ],
  },

  spread: {
    id: 'spread', title: 'Spread: standard deviation',
    steps: [
      concept('Distance from the mean', [
        'A **deviation** is a value minus the mean.',
        'The **variance** s² adds the squared deviations and divides by n − 1. The **standard deviation** s is its square root.',
        'Step through it with the number of pets owned by nine children.',
      ], {
        demo: {
          type: 'trace',
          code: text('x:            1   3   4   4   4   5   7   8   9\nx - mean:    -4  -2  -1  -1  -1   0   2   3   4\n(x - mean)^2: 16  4   1   1   1   0   4   9  16\nsum of squares = 52\nvariance = 52 / (9 - 1) = 6.5\ns = square root of 6.5 = 2.55'),
          frames: [
            { line: 1, note: 'The mean is 45 / 9 = 5.' },
            { line: 2, note: 'Subtract the mean from each value. These deviations always add to 0.' },
            { line: 3, note: 'Square them so that negatives do not cancel positives.' },
            { line: 4, note: 'Add the squares.' },
            { line: 5, note: 'Divide by n − 1, not n. This is the variance.' },
            { line: 6, note: 'The square root returns to the original units: pets.' },
          ],
        },
      }),
      concept('Properties of s', [
        's measures spread about the mean, so use it only when the mean is a good center.',
        's = 0 only when all values are equal. Otherwise s > 0.',
        's is **not resistant** to outliers, and has the same units as the data.',
      ], { demo: { type: 'points', data: pets, min: 0, max: 20, show: ['mean', 'sd'], note: 'The shaded band is x̄ ± s. Stack every dot on one value to make s = 0. Then pull one far away.' } }),
      ...qs('1.3-3', '1.3-9', '1.3-10', '1.3-11'),
    ],
  },

  choosing: {
    id: 'choosing', title: 'Choosing summaries and changing units',
    steps: [
      concept('Which pair to report', [
        'Skewed, or with outliers: use the **median and IQR**.',
        'Reasonably symmetric with no outliers: use the **mean and standard deviation**.',
        'Numbers never show the whole shape. **Always plot your data.**',
      ], {
        demo: {
          type: 'histogram', start: 1, widths: [1],
          sets: [
            { label: 'Symmetric', data: expand([1, 3, 6, 9, 6, 3, 1], 1), note: 'No skew and no outliers: mean and standard deviation.' },
            { label: 'With outliers', data: [...expand([2, 6, 9, 6, 2], 1), 14, 15], note: 'The two far values drag the mean: median and IQR.' },
          ],
        },
      }),
      concept('Changing the unit of measurement', [
        'A **linear transformation** is x_new = a + bx, such as converting Celsius to Fahrenheit.',
        'It never changes the basic shape of a distribution. Move the sliders and watch the numbers.',
      ], {
        demo: {
          type: 'points', data: pets, min: 0, max: 40, show: ['mean', 'median', 'sd'],
          transform: { a: [0, 10], b: 3 },
          note: 'Adding **a** moves the center but leaves s unchanged. Multiplying by **b** multiplies both the center and s by b.',
        },
      }),
      ...qs('1.3-6', '1.3-16'),
    ],
  },
}

export default [
  { key: 's1', title: '1.1 Data', subtitle: 'Cases, variables and the two kinds of variable', icon: '🗂️', color: '#1971c2', lessons: [L.cases] },
  { key: 's2', title: '1.2 Graphs', subtitle: 'Bar, pie, stemplot, histogram, time plot', icon: '📊', color: '#e8590c', lessons: [L.categorical, L.quantitative, L.shape] },
  { key: 's3', title: '1.3 Numbers', subtitle: 'Center, spread, boxplots and outliers', icon: '🧮', color: '#2f9e44', lessons: [L.center, L.quartiles, L.spread, L.choosing] },
]
