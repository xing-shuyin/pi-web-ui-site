# pi-web-ui-site

Static product website and documentation for pi-web-ui. No framework or production build is required; Node runs the local preview and data generation scripts.

- `index.html`, `app.js`, `styles.css`, `homepage.css`: production Studio homepage, language, lazy documentation search, installation and responsive navigation.
- `homepage-flow.js` / `.css`: local canvas/group illustration, with explicit playback and human acceptance. It does not dispatch agent tasks. `homepage-gallery.js`: native screenshot viewer. Shared component events are `site:language` and `site:tabchange`.
- `docs.html`, `docs.js`, `docs.css`: independent documentation shell and reader.
- `scripts/docs-content/ch01.mjs`–`ch20.mjs`: bilingual reference and user guide sources. `canvas-guide.mjs` and `groups-guide.mjs` contain practical collaboration tutorials, using `tutorial.mjs` to render matching bilingual sections. Preserve guide IDs and existing HTML anchor IDs when editing.
- Register new guides in `scripts/build-docs-data.mjs` and declare their `source` path so navigation, page editing links and source validation stay consistent.
- `scripts/build-docs-data.mjs`: task-based navigation groups and generated `docs-data.js`. Run `npm run build:docs` after source edits; do not edit generated content directly.
- `scripts/sync-data.mjs`: shared catalog generation from sibling `../pi-web-ui`. Run `npm run sync` after changes. Catalog tables in documentation use `data-dynamic-table`, avoiding duplicated reference lists.

Documentation claims must be supported by the current implementation in `../pi-web-ui`, preferably the CLI, tool catalog, protocol and actual UI handlers. Do not infer permissions, supported formats, commands or guarantees from feature names. Remove unsupported claims instead of embellishing them. Keep Chinese and English instructions equivalent, concise, and explicit about prerequisites and limits. Avoid fixed plugin/tool counts and performance promises.

Before delivery: format changed HTML/CSS/JS/MJS/Markdown with Prettier, run `npm run build:docs` and `npm run check`. This static project has no TypeScript or Vitest configuration; do not run sibling project's global checks for site-only changes. Optional UI regression: start preview on port 4198 and run `python scripts/check-docs-browser.py` with Chrome CDP on 9333 and Python websocket-client available. It checks desktop/mobile reading, search, themes, language and deep links using its own temporary tab.

Design prototypes and generated preview screenshots are in `proposals/`; they are not documentation content sources or production dependencies. Optional homepage regression: run `npm run check:home -- --url <preview-url> --cdp-port 19439 --output <temp-directory>` against an isolated Chrome. It checks language, responsive layouts, keyboard search, media, and the collaboration acceptance flow.
