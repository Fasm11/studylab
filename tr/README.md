# Technical Reports course

A separate catalog for the Technical Reports exam: a course of concept cards and quizzes, and an exam with mock papers. It follows the instructor's study guide (high-priority items only; excluded items are left out).

Address to enter in the app (📥 button): `https://fasm11.github.io/studylab/tr/catalog.json`

- The first part is a fast study plan with memory tricks for the look-alike lists.
- Content comes from the slides and the study guide. Pages that the guide excludes (APA/IEEE syntax, constraints, cultural issues, blogs, text messaging) are not taught.
- Stars, highlights and red asterisks on the slides are collected in a "From your stars and highlights" lesson per part, with an exam paper for these extra details. Content that comes only from pages crossed out with a yellow X is left out.
- The exam repeats the course questions and adds new scenario questions. Three mock papers, a look-alike round, a scenario paper, a reading paper, a writing paper, and a quick test per part.
- Do not edit the JSON by hand. Change the files in `tools/tr/` and run `node tools/build-tr.mjs`. Keep question ids and raise the version when the course changes.
- Check with `node tools/check-tr.mjs`.
