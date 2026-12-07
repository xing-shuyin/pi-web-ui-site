#!/usr/bin/env node
/**
 * Automated integrity check for the keel documentation site
 * (repository: pi-web-ui-site) before GitHub Pages deployment.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_DATA } from "../site-data.js";
import { DOCS_GROUPS, DOCS_CHAPTERS } from "../docs-data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const requiredFiles = [
  "index.html",
  "docs.html",
  "docs.js",
  "docs.css",
  "404.html",
  "styles.css",
  "homepage.css",
  "homepage-flow.css",
  "app.js",
  "homepage-flow.js",
  "homepage-gallery.js",
  "site-data.js",
  "docs-data.js",
  ".nojekyll",
  ".github/workflows/deploy-pages.yml",
  "assets/favicon.svg",
  "assets/workspace.gif",
  "assets/workspace-poster.png",
  "assets/showcase.mp4",
  "assets/engines.gif",
  "assets/engines-poster.png",
];

for (const rel of requiredFiles) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required file: ${rel}`);
  }
}

const homepage = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
for (const match of homepage.matchAll(
  /(?:src|href|poster)="(\.\/[^"#?]+)(?:[?#][^"]*)?"/g,
)) {
  if (!fs.existsSync(path.resolve(ROOT, match[1]))) {
    throw new Error(`Missing homepage resource: ${match[1]}`);
  }
}
if (
  homepage.includes("proposals/home-redesign/") ||
  homepage.includes("prototype-dock")
) {
  throw new Error(
    "The production homepage must not depend on design proposals",
  );
}
const homepageIds = [...homepage.matchAll(/\sid="([^"]+)"/g)].map(
  (match) => match[1],
);
if (new Set(homepageIds).size !== homepageIds.length) {
  throw new Error("Homepage element IDs must be unique");
}

if (!SITE_DATA.plugins.length) {
  throw new Error("Plugin catalog must not be empty");
}

if (!SITE_DATA.themes.length) {
  throw new Error("Theme catalog must not be empty");
}

const groupedIds = DOCS_GROUPS.flatMap((g) => g.items);
if (
  new Set(groupedIds).size !== groupedIds.length ||
  groupedIds.length !== DOCS_CHAPTERS.length
) {
  throw new Error("Every chapter must appear in exactly one navigation group");
}
if (
  new Set(DOCS_CHAPTERS.map((chapter) => chapter.id)).size !==
  DOCS_CHAPTERS.length
) {
  throw new Error("Chapter ids must be unique");
}
for (const ch of DOCS_CHAPTERS) {
  if (
    !/^scripts\/docs-content\/[a-z0-9-]+\.mjs$/.test(ch.source || "") ||
    !fs.existsSync(path.join(ROOT, ch.source))
  ) {
    throw new Error(`Missing documentation source for ${ch.id}`);
  }
  const group = DOCS_GROUPS.find((entry) => entry.items.includes(ch.id));
  if (!group || ch.group !== group.id) {
    throw new Error(`Chapter ${ch.id} has inconsistent navigation ownership`);
  }
  for (const field of ["contentZh", "contentEn"]) {
    if (!ch[field]?.trim()) throw new Error(`Missing ${field} for ${ch.id}`);
    for (const match of ch[field].matchAll(
      /(?:src|poster)="(\.\/assets\/[^"?#]+)"/g,
    )) {
      if (!fs.existsSync(path.resolve(ROOT, match[1])))
        throw new Error(`Missing documentation asset: ${match[1]}`);
    }
  }
}

console.log(
  `✓ Verified keel docs site (pi-web-ui-site): ${requiredFiles.length} files, ${DOCS_CHAPTERS.length} doc chapters, ${SITE_DATA.plugins.length} plugins, ${SITE_DATA.themes.length} themes.`,
);
