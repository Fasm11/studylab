# KMC course (Arabic)

A separate catalog with one course, **مسابقة كاوست للرياضيات**, 405 questions in 18 exams. Everything is in Arabic and the course is right-to-left.

Address to enter in the app (📥 button): `https://fasm11.github.io/studylab/kmc/catalog.json`

| Part | Exams |
| --- | --- |
| نماذج كاوست الرسمية | the 2026 sample exam (24) and practice sets 1 and 2 (11 and 10), typed in Arabic; the figures are cropped from the PDFs |
| حقيبة المشكاة: المجموعة الأولى | the booklet's 5 training exams, 24 questions each |
| اختبارات جديدة | 10 new exams, 24 questions each, same style |

Notes
- Same format as `packs/` (see `packs/README.md`). Extra course fields used here: `dir: "rtl"`, `letters` (أ ب ج د هـ printed before each choice), `labels` (the interface words in Arabic), and `options` on a question to keep the printed order of the choices.
- Practice set 2 question 6 (which shape is not in a pattern) is left out: two of its five shapes are not in the picture, so it has no single answer.
- Booklet and new questions follow a few dozen question types. The answer of every one of them was computed by code, and the 120 booklet keys were compared with the printed ones.
- The KAUST questions are typed from the PDFs and solved by hand, so a wrong key there is possible. `ks`, `kp1`, `kp2` are the ones to check against the official answers.
- Check the pack with `npm run verify`. Try it locally with `npm run packs`, then enter `http://localhost:5174/kmc/catalog.json`.
