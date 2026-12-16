# studylab

Bite-size lessons plus quizzes: fill the blank, get the output, find the error, concept check.

```
npm install
npm run dev      # app at http://localhost:5173
npm run verify   # compiles and runs every Java question with the real JDK
```

## Add a course

Courses are no longer part of the app. They are JSON packs in `packs/<id>/course.json`, listed in `packs/catalog.json`, that the app downloads from a URL (press 📥). See `packs/README.md` for the format, the checker and how to host them.
A course with `parts` shows one card per part on its page; a course without them lists its lessons.

Question types: `mcq`, `output`, `fill_blank`, `find_error`, plus `concept` cards.
Each question needs a stable `id` (progress is saved by `courseId/questionId`) and an `explain`.
Code blocks carry a `lang` (`java` is highlighted; anything else shows as plain text).
`tools/verify.mjs` is Java-specific. For other languages, add a runner there or skip it.

## Published site

Every push to `main` builds the app and publishes it with GitHub Pages (`.github/workflows/pages.yml`).
It lives at https://fasm11.github.io/studylab/ and serves the packs next to the app, so its catalog is https://fasm11.github.io/studylab/packs/catalog.json.
One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The KMC mathematics course (Arabic) has its own catalog in `kmc/`: https://fasm11.github.io/studylab/kmc/catalog.json (see `kmc/README.md`).
The Statistics course has its own catalog in `stat/`: https://fasm11.github.io/studylab/stat/catalog.json (see `stat/README.md`).
The Technical Reports course and exam have their own catalog in `tr/`: https://fasm11.github.io/studylab/tr/catalog.json (see `tr/README.md`).
