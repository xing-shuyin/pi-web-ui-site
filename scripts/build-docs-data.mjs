import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TARGET = path.join(ROOT, "docs-data.js");

import { ch01 } from "./docs-content/ch01.mjs";
import { ch02 } from "./docs-content/ch02.mjs";
import { ch03 } from "./docs-content/ch03.mjs";
import { ch04 } from "./docs-content/ch04.mjs";
import { ch05 } from "./docs-content/ch05.mjs";
import { ch06 } from "./docs-content/ch06.mjs";
import { ch07 } from "./docs-content/ch07.mjs";
import { ch08 } from "./docs-content/ch08.mjs";
import { ch09 } from "./docs-content/ch09.mjs";
import { ch10 } from "./docs-content/ch10.mjs";
import { ch11 } from "./docs-content/ch11.mjs";
import { ch12 } from "./docs-content/ch12.mjs";
import { ch13 } from "./docs-content/ch13.mjs";
import { ch14 } from "./docs-content/ch14.mjs";
import { ch15 } from "./docs-content/ch15.mjs";
import { ch16 } from "./docs-content/ch16.mjs";
import { ch17 } from "./docs-content/ch17.mjs";
import { ch18 } from "./docs-content/ch18.mjs";
import { ch19 } from "./docs-content/ch19.mjs";
import { ch20 } from "./docs-content/ch20.mjs";
import canvasGuide from "./docs-content/canvas-guide.mjs";
import groupsGuide from "./docs-content/groups-guide.mjs";
import { quickAskAndQuietMode } from "./docs-content/quick-ask-and-quiet-mode.mjs";
import { builtinBrowserAndVault } from "./docs-content/builtin-browser-and-vault.mjs";
import { devicesAndRemoteDesktop } from "./docs-content/devices-and-remote-desktop.mjs";
import { voiceAndCanvasAutomation } from "./docs-content/voice-and-canvas-automation.mjs";
import { skillsAndToolVisibility } from "./docs-content/skills-and-tool-visibility.mjs";

// Legacy chapter modules do not declare their own `source`, so the registration
// table states it explicitly. Anything not listed here must carry `source` on
// the chapter object itself, otherwise compilation fails with a named error.
const LEGACY_SOURCES = {
  overview: "scripts/docs-content/ch01.mjs",
  installation: "scripts/docs-content/ch02.mjs",
  "cli-and-env": "scripts/docs-content/ch03.mjs",
  "chat-and-sessions": "scripts/docs-content/ch04.mjs",
  "remote-ssh-projects": "scripts/docs-content/ch05.mjs",
  "file-tree-and-transfer": "scripts/docs-content/ch06.mjs",
  "attachments-and-vision": "scripts/docs-content/ch07.mjs",
  "terminal-and-bash": "scripts/docs-content/ch08.mjs",
  "git-scm-and-ai-commit": "scripts/docs-content/ch09.mjs",
  "commands-and-shortcuts": "scripts/docs-content/ch10.mjs",
  "subagents-and-delegation": "scripts/docs-content/ch11.mjs",
  "modes-guide": "scripts/docs-content/ch12.mjs",
  "tools-and-markers": "scripts/docs-content/ch13.mjs",
  "mcp-and-browser": "scripts/docs-content/ch14.mjs",
  "bg-tasks-and-scheduler": "scripts/docs-content/ch15.mjs",
  "approval-and-security": "scripts/docs-content/ch16.mjs",
  "dual-engines-and-presets": "scripts/docs-content/ch17.mjs",
  "ui-customization-and-export": "scripts/docs-content/ch18.mjs",
  "plugins-marketplace": "scripts/docs-content/ch19.mjs",
  "plugin-sdk-and-deployment": "scripts/docs-content/ch20.mjs",
  "canvas-guide": "scripts/docs-content/canvas-guide.mjs",
  "groups-guide": "scripts/docs-content/groups-guide.mjs",
};

class MissingChapterSourceError extends Error {
  constructor(id) {
    super(`Chapter "${id}" has no source module`);
    this.name = "MissingChapterSourceError";
  }
}

class MissingChapterGroupError extends Error {
  constructor(id) {
    super(`Chapter "${id}" is not listed in any DOCS_GROUPS group`);
    this.name = "MissingChapterGroupError";
  }
}

const DOCS_GROUPS = [
  {
    id: "getting-started",
    title: "开始使用",
    titleEn: "Getting Started",
    items: ["overview", "installation"],
  },
  {
    id: "workspace",
    title: "使用指南",
    titleEn: "User Guides",
    items: [
      "chat-and-sessions",
      "quick-ask-and-quiet-mode",
      "remote-ssh-projects",
      "file-tree-and-transfer",
      "attachments-and-vision",
      "terminal-and-bash",
      "builtin-browser-and-vault",
      "git-scm-and-ai-commit",
    ],
  },
  {
    id: "collaboration",
    title: "协作实战",
    titleEn: "Collaboration Tutorials",
    items: ["canvas-guide", "groups-guide", "devices-and-remote-desktop"],
  },
  {
    id: "agent-modes",
    title: "进阶工作流",
    titleEn: "Advanced Workflows",
    items: [
      "subagents-and-delegation",
      "modes-guide",
      "bg-tasks-and-scheduler",
      "voice-and-canvas-automation",
    ],
  },
  {
    id: "extensibility",
    title: "扩展与定制",
    titleEn: "Extensions & Customization",
    items: [
      "dual-engines-and-presets",
      "skills-and-tool-visibility",
      "ui-customization-and-export",
      "plugins-marketplace",
      "mcp-and-browser",
    ],
  },
  {
    id: "reference",
    title: "参考",
    titleEn: "Reference",
    items: [
      "cli-and-env",
      "commands-and-shortcuts",
      "tools-and-markers",
      "approval-and-security",
      "plugin-sdk-and-deployment",
    ],
  },
];

const chapters = [
  ch01,
  ch02,
  ch03,
  ch04,
  ch05,
  ch06,
  ch07,
  ch08,
  ch09,
  ch10,
  ch11,
  ch12,
  ch13,
  ch14,
  ch15,
  ch16,
  ch17,
  ch18,
  ch19,
  ch20,
  canvasGuide,
  groupsGuide,
  quickAskAndQuietMode,
  builtinBrowserAndVault,
  devicesAndRemoteDesktop,
  voiceAndCanvasAutomation,
  skillsAndToolVisibility,
].map((chapter) => {
  const source = chapter.source ?? LEGACY_SOURCES[chapter.id];
  if (!source) throw new MissingChapterSourceError(chapter.id);
  return { ...chapter, source };
});

// Group ownership follows the navigation, keeping generated data consistent.
for (const chapter of chapters) {
  const group = DOCS_GROUPS.find((entry) => entry.items.includes(chapter.id));
  if (!group) throw new MissingChapterGroupError(chapter.id);
  chapter.group = group.id;
}

console.log(`Compiling ${chapters.length} documentation chapters...`);

const headerComment = `/**
 * Bilingual documentation and practical tutorials for keel.
 * ${chapters.length} guides, grouped by task and generated from their source modules.
 * Auto-generated by scripts/build-docs-data.mjs
 */\n`;

const code = `${headerComment}
export const DOCS_GROUPS = ${JSON.stringify(DOCS_GROUPS, null, "\t")};

export const DOCS_CHAPTERS = ${JSON.stringify(chapters, null, "\t")};
`;

fs.writeFileSync(TARGET, code, "utf8");
console.log(
  `✓ Successfully generated ${TARGET} (${(code.length / 1024).toFixed(1)} KB)`,
);
