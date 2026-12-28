# Daily Ideas

A daily learning magazine with three decks: Ideas, Parenting and AI Building.
Static site for GitHub Pages. No login needed.

- `index.html` is the whole app.
- `lessons.json` holds every lesson. The morning researcher adds three per deck each day with `python3 tools/add_lessons.py <files>`, then commits and pushes.
- `s/` holds the artwork: a soft object on pale shapes, 130 objects in 7 colours, drawn in code. Each lesson's `art` field in `lessons.json` names its object; `add_lessons.py` picks one if it is missing. Objects are in `tools/art/motifs.js`; redraw with `node tools/art/render.js [names]`.
- `w/` holds the earlier watercolor paintings, no longer shown.
- Progress (saved, learned, reviews) lives in each browser's local storage. `progress-seed.json` is only used the first time a browser opens the app.

## Daily Book (`books/`)

A separate app at `/daily-ideas/books/`: three nonfiction books a day, read by flipping pages.

- `books/index.html` is the whole app. `books/page-flip.js` is the page-turn library (MIT), with small changes noted at the top.
- `books/data/<date>-<n>.json` holds one book. `books/data/index.json` is the shelf and is rebuilt by the script.
- Add books with `python3 tools/add_book.py book1.json book2.json book3.json`, then commit and push. It checks fields and word limits so each part fits its page.
- Covers and chapter pictures are Bauhaus motifs drawn in code by `books/art.js`. Each book names its motifs, and the pattern around them comes from its id.
- Reading place and sound setting live in each browser's local storage.
