# Course packs

The app contains no course material. Courses are JSON files that the app downloads from a web address and keeps in the browser, so they also work offline afterwards.

## Layout

```
packs/
  catalog.json            the address people enter in the app
  java-oop/course.json
  net-transport/course.json
  net-transport/img/s16.png   pictures sit next to the course, in any sub folder
  java-exam/course.json
```

`catalog.json` lists the courses. `url` is relative to the catalog, or a full address:

```json
{ "name": "studylab courses",
  "courses": [
    { "id": "java-oop", "version": 1, "title": "Java OOP", "subtitle": "…", "icon": "☕", "color": "#7048e8", "url": "java-oop/course.json" }
  ] }
```

`course.json` has `id` (same as the catalog and the folder name), `version`, `title`, `subtitle`, `icon`, `color`, then either `lessons` or `parts` (each part has its own `lessons`). A course can also have `papers: [{ "name": "Model A", "ids": ["question ids"] }]` and `"exam": true` to appear in the Exam tab, and `"runnable": false` for courses with no Java code to compile. Look at an existing `course.json` for the step shapes (`concept`, `mcq`, `output`, `fill_blank`, `find_error`).

Packs are data only. The app rejects anything with unknown fields it would render, and picture paths that leave the pack folder.

## Updating a course

Change the course, raise its `version` in **both** `course.json` and `catalog.json`. People see an **Update** button.
Saved progress is kept by course id and question id, so keep ids stable.

## Check before publishing

```
npm run verify
```

It checks the format, then compiles and runs every Java answer with your JDK.

## Try it locally

```
npm run packs      # serves this folder on http://localhost:5174
npm run dev        # the app on http://localhost:5173
```

In the app, press the 📥 button and enter `http://localhost:5174/catalog.json`.
A link like `http://localhost:5173/?catalog=http://localhost:5174/catalog.json` fills the address in for you.

## Publish on GitHub Pages

1. Make a GitHub repository and upload the contents of this `packs` folder to it (without the README if you like).
2. Repository **Settings → Pages**: choose the main branch and the root folder, then save.
3. After a minute the catalog is at `https://<your-name>.github.io/<repository>/catalog.json`.
4. Give people that address. Any host works if it serves the files over `https` with the header `Access-Control-Allow-Origin: *` (GitHub Pages and Netlify do).

If the app itself runs on `https`, the catalog must be `https` too. The browser blocks `http` addresses there, except `localhost`.
