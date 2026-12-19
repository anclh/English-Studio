# English Studio

Static HTML/CSS/JS review app. Open `index.html` directly; no build or backend is required.

## Included material

- Lessons 1–29: five entries each, 145 lesson entries in total. Some phrases repeat across lessons.
- Lessons 1–24: 120 original Cantonese glosses, usage notes, examples and contextual word-order exercises based on the original phrase index.
- Lessons 25–27: source explanations, examples, Mini Drills, readings and answer keys. Exercises use answer disclosure for self-checking.
- Lesson 28: explanations, examples and the interactive three-question Mini Drill. Its original reading passage is not included.
- Lesson 29: Evaluating Evidence, with an original fictional library case, interactive drill and reading tasks.
- Article Dissector (5 guides): Alex Shipps’s [MIT News article](https://news.mit.edu/2026/to-adapt-ai-model-to-small-device-keep-training-notes-concise-1217) on LARS (17 December 2026, `reading-lars.html`), the original chatbot essay (reading-chatbot.html), the original library essay (reading-library.html) and two close-reading guides for *The Guardian* editorial on extending human embryo research (`reading-embryo-research.html`) and Eduardo Porter's Guardian article on AI and income inequality (`reading-ai-inequality.html`), indexed on `reading.html` and linked from the home page and main navigation. Original Guardian articles are linked from each reading page.

Lesson 25's recovered source differs from the earlier index. Its recovered phrases take precedence; saved “known” marks for that lesson reset once.

## Interface

Search lessons and phrases, flip cards, mark known entries, browse collocations, reveal source answers, and switch light/dark mode. Lesson cards cycle through five colours by lesson number and retain their colour in filtered results. Progress counts lesson entries. Known marks, theme choice and article answer drafts are saved in this browser's local storage. The app includes an original learner illustration and a mobile layout. Google Fonts are optional; system fallbacks are defined.

## Files

`index.html` is the home page with entries to article reading and lessons (`home.js` redirects legacy lesson hashes to `lessons.html`). `lessons.html`, `styles.css`, `tokens.css`, `base.css`, `script.js` and `learner-character.png` form the 28-lesson review page. The reading section uses `reading.html`, `reading-lars.html`, `reading-chatbot.html`, `reading-library.html`, `reading-embryo-research.html`, `reading-ai-inequality.html`, `reading.css` and `reading.js` (draft answers are saved per article in local storage). `theme.js` shares light/dark mode across all pages.

## Daily review and maintenance

revision.js runs after script.js. Review history uses studio-review-v1 in local storage and keeps known marks separate. A round contains up to ten cards. Due cards come first, followed by unseen cards, with known cards last among unseen ones. Misses reset the interval to ten minutes. Successful recalls progress through 1, 3, 7, 14, 30 and 60 days. Keep lesson numbers and item positions stable when editing content.

The homepage shows the three latest guides. Keep the full archive on reading.html and set a unique data-reading-id per article to separate drafts. Run node tests/studio.cjs to check content and revision timing.
