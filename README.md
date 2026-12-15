# English Studio

Static HTML/CSS/JS review app. Open `index.html` directly; no build or backend is required.

## Included material

- Lessons 1–29: five entries each, 145 lesson entries in total. Some phrases repeat across lessons.
- Lessons 1–24: index phrases only; explanations and exercises were not available.
- Lessons 25–27: source explanations, examples, Mini Drills, readings and answer keys. Exercises use answer disclosure for self-checking.
- Lesson 28: explanations, examples and the interactive three-question Mini Drill. Its original reading passage is not included.
- Lesson 29: Evaluating Evidence, with an original fictional library case, interactive drill and reading tasks.
- Article Dissector (3 guides): the original library essay (reading-library.html) and two close-reading guides for *The Guardian* editorial on extending human embryo research (`reading-embryo-research.html`) and Eduardo Porter's Guardian article on AI and income inequality (`reading-ai-inequality.html`), indexed on `reading.html` and linked from the home page and main navigation. Original Guardian articles are linked from each reading page.

Lesson 25's recovered source differs from the earlier index. Its recovered phrases take precedence; saved “known” marks for that lesson reset once.

## Interface

Search lessons and phrases, flip cards, mark known entries, browse collocations, reveal source answers, and switch light/dark mode. Lesson cards cycle through five colours by lesson number and retain their colour in filtered results. Progress counts lesson entries. Known marks, theme choice and article answer drafts are saved in this browser's local storage. The app includes an original learner illustration and a mobile layout. Google Fonts are optional; system fallbacks are defined.

## Files

`index.html` is the home page with entries to article reading and lessons (`home.js` redirects legacy lesson hashes to `lessons.html`). `lessons.html`, `styles.css`, `tokens.css`, `base.css`, `script.js` and `learner-character.png` form the 28-lesson review page. The reading section uses `reading.html`, `reading-embryo-research.html`, `reading-ai-inequality.html`, `reading.css` and `reading.js` (draft answers are saved per article in local storage). `theme.js` shares light/dark mode across all pages.
