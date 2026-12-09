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
