# English Studio

Static HTML/CSS/JS review app. Open `index.html` directly; no build or backend is required.

## Included material

- Lessons 1–28: five entries each, 140 lesson entries in total. Some phrases repeat across lessons.
- Lessons 1–24: index phrases only; explanations and exercises were not available.
- Lessons 25–27: source explanations, examples, Mini Drills, readings and answer keys. Exercises use answer disclosure for self-checking.
- Lesson 28: explanations, examples and the interactive three-question Mini Drill. Its original reading passage is not included.
- Article Dissector: a close reading of Eduardo Porter's Guardian article on AI and income inequality, featured first on the home page and linked from the main navigation. The original article is linked from the reading page.

Lesson 25's recovered source differs from the earlier index. Its recovered phrases take precedence; saved “known” marks for that lesson reset once.

## Interface

Search lessons and phrases, flip cards, mark known entries, browse collocations, reveal source answers, and switch light/dark mode. Lesson cards cycle through five colours by lesson number and retain their colour in filtered results. Progress counts lesson entries. Known marks, theme choice and article answer drafts are saved in this browser's local storage. The app includes an original learner illustration and a mobile layout. Google Fonts are optional; system fallbacks are defined.

## Files

`index.html` is the home page with entries to article reading and lessons (`home.js` redirects legacy lesson hashes to `lessons.html`). `lessons.html`, `styles.css`, `tokens.css`, `base.css`, `script.js` and `learner-character.png` form the 28-lesson review page. The reading page uses `reading-ai-inequality.html`, `reading.css` and `reading.js`. `theme.js` shares light/dark mode across all three pages.
