# Daily Ideas

A daily learning magazine with three decks: Ideas, Parenting and AI Building.
Static site for GitHub Pages. No login needed.

- `index.html` is the whole app.
- `lessons.json` holds every lesson. The morning researcher adds three per deck each day with `python3 tools/add_lessons.py <files>`, then commits and pushes.
- `w/` holds the watercolor paintings.
- Progress (saved, learned, reviews) lives in each browser's local storage. `progress-seed.json` is only used the first time a browser opens the app.
