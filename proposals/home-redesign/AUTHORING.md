# Homepage design explorations

Each concept is a complete, independent responsive HTML homepage. Keep all work in `proposals/home-redesign/`; do not change the current production homepage or documentation. Other active work owns `proposals/installation/`.

## Product facts and language

pi-web-ui is a local, open-source AI coding workspace. It combines conversations, files, a real terminal, Git, canvas workflows, and collaboration between bots. Models and engines can be selected. Local bots and groups work without a separately deployed Hub. A canvas can coordinate nodes and human approval; task completion is not an automatic branch merge. Avoid fabricated customer logos, adoption numbers, guaranteed performance, benchmarks or claims of autonomous production deployment.

Use Chinese as the primary language with a working English toggle. Keep copy concrete, readable and oriented around a user's task. Aim for an approximately 2500–3500px desktop homepage, with a strong hero, a product demonstration, clear collaboration story, supported capabilities, installation CTA and a compact footer. The three directions need distinct composition, not palette swaps. Avoid generic purple gradients and walls of interchangeable cards.

## Files and shared behavior

Each owner edits only their own directory: `studio/`, `mission/` or `flow/`. Main run owns `shared.css`, `shared.js`, the overview page, previews and this brief.

From a concept directory:

```html
<link rel="stylesheet" href="../shared.css" />
<link rel="stylesheet" href="studio.css" />
<body data-variant="studio">
  <script type="module" src="../shared.js"></script>
</body>
```

The shared module implements:

- `[data-language-toggle]`: toggle all elements with `data-zh` and `data-en` attributes. It assigns **textContent**; put these attributes on leaf text elements, never an element containing icons or structured children.
- `[data-version]`, `[data-plugin-count]`, `[data-theme-count]`: current metadata from the site's generated source.
- `button[data-copy="npm i -g pi-web-ui && pi-web-ui"]`: copy a matching visible installation command and accessible status feedback.
- `[data-tabs]` containing `button[data-tab="name"]` and `[data-panel="name"]`: click and keyboard tabs. It toggles `hidden`, `is-active`, `aria-selected` and tabIndex. Supply tablist roles, unique IDs and aria-controls/labelledby yourself.
- `[data-menu-toggle]` with `aria-controls="mobile-nav"` and `aria-expanded="false"`: show/hide the matching initially hidden mobile menu and close it after navigation/Escape.
- `[data-reveal]`: intersection-based entrance animation, respecting reduced motion. `[data-capture]` on the HTML root reveals all content for full-page screenshots.
- A compact designer review dock linking the three concepts and overview. Do not duplicate it.

Write your own reset, layout, responsive rules and concept-specific interactions. Avoid collisions with generic names in the shared CSS. `[hidden]` is enforced globally. Tabs nested inside another `[data-tabs]` container are not supported. Local JavaScript can listen for `prototype:language` on document or `prototype:tabchange` bubbling from a tab container. Do not override a component outside your directory.

## Assets and links

Use local assets and system fonts, with original inline SVG illustrations and icons as needed. Do not depend on a font CDN. Available images: `../../../assets/terminal.jpeg`, `git.jpeg`, `settings.jpeg`, `chat-prompts.jpeg`, `trajectory.jpeg`; video `../../../assets/demo-video.mp4` and `demo-video-cover.png`. Existing chat screenshots have busy wallpaper: crop and frame carefully; terminal or Git images are cleaner for a large product window. A meaningful original UI illustration can complement the authentic screenshot. Mark sample demo content naturally (e.g. '工作流预览').

- Docs: `../../../docs.html#overview`, `#installation`, `#canvas-guide`, `#groups-guide`, `#plugins-marketplace`, `#dual-engines-and-presets`
- GitHub: `https://github.com/xing-shuyin/pi-web-ui`
- Releases: `https://github.com/xing-shuyin/pi-web-ui/releases/latest`
- Install: `npm i -g pi-web-ui && pi-web-ui`; match the visible command and copied string.

All visible controls must work or be valid links. Show clear keyboard focus. Check 1440px and 390px widths, use min-width:0 / wrapping for long labels and commands, and avoid horizontal page overflow. Meaningful motion only, no strobing or endless auto-changing text. Never operate shared Chrome or user browser tabs: main run captures the pages in an isolated browser.

Format and syntax-check only your own files. Do not run sync/build:docs or any global formatter. Report files and interactions when complete.

## Directions

- **A / Studio:** warm ivory, graphite, quiet citron accents. Editorial typography, generous whitespace, large left-aligned headline and carefully framed real product media. A polished maker's studio. Recommended balanced direction.
- **B / Mission:** near-black with electric lime, technical typography and crisp borders. A mission-control composition showing a task progressing across agents, with an inspector/terminal. Confident and purposeful, without decorative neon fog.
- **C / Flow:** cool light canvas, cobalt and restrained coral/green. Interactive connected nodes or bot choreography beside a strong headline. Explain one goal → coordinated work → reviewed result through spatial storytelling. More dynamic and distinctive than a feature-card grid.
