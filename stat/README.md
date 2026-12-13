# Statistics course

A separate catalog for the Statistics course (chapters 1.1–1.3, 1.4, 2, 4, 5, 6, 9) and its mock exams.

Address to enter in the app (📥 button): `https://fasm11.github.io/studylab/stat/catalog.json`

- Lessons follow the lecture slides. The 132 questions are the tutorial questions, with the choices in their printed order.
- Figures are cut from the slides. The IQ histogram data is rebuilt to match the class counts on the slide, and the skew shapes are made-up examples.
- Demo types used here: `points`, `histogram`, `stemplot`, `bars` (see `src/components/StatDemo.jsx`). Later chapters add their own in `src/components/demos/`, with field checks in `src/engine/demos/`.
- The Statistics course starts with three "Final revision" cards: the lessons on the STAT 238 final blueprint. The three final practice papers are listed first in the Exam tab. Paper 1 is tutorial questions; papers 2 and 3 are new questions written for the blueprint, not from the slides (`tools/stat/final.mjs`).
- Check one chapter alone with `node tools/check-chapter.mjs <14|2|4|5|6|9>`.
- Two answers differ from the slides on purpose, because the slide key does not fit the maths (the explanation says so): 5.3-7 (slides 0.057, course 0.058) and 6.2-6 (slides μ > 65, course μ < 65).
- Do not edit the JSON by hand: the exam repeats the questions. Change the chapter file in `tools/stat/` and run `node tools/build-stat.mjs`.
- To add a chapter, add a file there, keep existing question ids, and raise `version`.
- Check with `npm run verify`. Try locally with `npm run packs`, then enter `http://localhost:5174/stat/catalog.json`.
