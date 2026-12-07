#!/usr/bin/env node
/**
 * Syncs live metadata, plugins (plugins/catalog.json), themes (themes/*.css),
 * and screenshot assets from ../pi-web-ui into ./site-data.js.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE_ROOT = path.resolve(__dirname, "..");
const SOURCE_ROOT = path.resolve(SITE_ROOT, "../pi-web-ui");

function readJson(p, fallback = null) {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8"));
  } catch {
    return fallback;
  }
}

const pkg = readJson(path.join(SOURCE_ROOT, "package.json"), {
  version: "0.130.1",
});
const rawCatalog = readJson(path.join(SOURCE_ROOT, "plugins/catalog.json"), []);

// Keep exactly one entry per id in plugins/catalog.json. Stale ids are dropped
// from the site data automatically (lookups below are keyed by catalog id).
const PLUGIN_CATEGORIES = {
  hongguo: "productivity",
  "github-workbench": "dev",
  "image-ocr": "ai",
  superagent: "ops",
  "lx-music": "productivity",
  webmail: "productivity",
  "db-client": "dev",
  "vscode-editor": "dev",
  sftp: "dev",
  "remote-workbench": "dev",
  mermaid: "productivity",
  "run-trace": "dev",
  "legado-web": "productivity",
  "wechat-ilink": "productivity",
  feishu: "productivity",
  dingtalk: "productivity",
  telegram: "productivity",
  wecom: "productivity",
  discord: "productivity",
  whatsapp: "productivity",
  slack: "productivity",
  qq: "productivity",
  imessage: "productivity",
  matrix: "productivity",
  "voice-input": "ai",
  "live-preview": "dev",
  "image-toolkit": "productivity",
  notes: "productivity",
  "desktop-use": "ai",
  "sol-savings": "ai",
  "session-migrate": "dev",
  "pm2-manager": "ops",
  "wallpaper-engine": "productivity",
  "response-speed": "ops",
  "browser-use": "ai",
  tts: "ai",
  tunnel: "ops",
  "approval-gate": "ops",
  live2d: "ai",
  office: "productivity",
  "bili-scroll": "productivity",
  "quota-watch": "ops",
  "frp-manager": "ops",
  "web-capture": "ai",
  "chat-highlight": "productivity",
};

const PLUGIN_NAMES_ZH = {
  hongguo: "短剧观看",
  "github-workbench": "GitHub 工作台",
  "image-ocr": "图片文字识别",
  superagent: "外部渠道",
  "lx-music": "洛雪音乐",
  webmail: "邮箱",
  "db-client": "数据库",
  "vscode-editor": "编辑器",
  sftp: "SFTP 同步",
  "remote-workbench": "远程工作台",
  mermaid: "Mermaid 图表",
  "run-trace": "轨迹",
  "legado-web": "阅读",
  "wechat-ilink": "微信通道",
  feishu: "飞书",
  dingtalk: "钉钉",
  telegram: "Telegram",
  wecom: "企业微信",
  discord: "Discord",
  whatsapp: "WhatsApp",
  slack: "Slack",
  qq: "QQ",
  imessage: "iMessage",
  matrix: "Matrix",
  "voice-input": "语音与拍照输入",
  "live-preview": "实时预览",
  "image-toolkit": "图片工作台",
  notes: "笔记",
  "desktop-use": "桌面控制",
  "sol-savings": "SoL-Pi 状态",
  "session-migrate": "会话迁移",
  "pm2-manager": "进程管家",
  "wallpaper-engine": "动态壁纸",
  "response-speed": "响应速度",
  "browser-use": "浏览器自动化",
  tts: "语音合成 (TTS)",
  tunnel: "网络隧道",
  "approval-gate": "拍板",
  live2d: "Live2D 看板娘",
  office: "Office 预览",
  "bili-scroll": "B 站每日精选",
  "quota-watch": "额度看板",
  "frp-manager": "内网穿透",
  "web-capture": "网页取证",
  "chat-highlight": "正文高亮",
};

const PLUGIN_NAMES_EN = {
  hongguo: "Short Drama",
  "github-workbench": "GitHub Workbench",
  "image-ocr": "Image OCR",
  superagent: "Superagent",
  "lx-music": "LX Music",
  webmail: "Webmail",
  "db-client": "Databases",
  "vscode-editor": "Editor",
  sftp: "SFTP Sync",
  "remote-workbench": "Remote Workbench",
  mermaid: "Mermaid Diagrams",
  "run-trace": "Run Trace",
  "legado-web": "Legado Reader",
  "wechat-ilink": "WeChat Channel",
  feishu: "Feishu",
  dingtalk: "DingTalk",
  telegram: "Telegram",
  wecom: "WeCom",
  discord: "Discord",
  whatsapp: "WhatsApp",
  slack: "Slack",
  qq: "QQ",
  imessage: "iMessage",
  matrix: "Matrix",
  "voice-input": "Voice & Photo Input",
  "live-preview": "Live Preview",
  "image-toolkit": "Image Studio & Toolkit",
  notes: "Notes",
  "desktop-use": "Desktop Control",
  "sol-savings": "SoL-Pi Status",
  "session-migrate": "Session Migration",
  "pm2-manager": "Process Manager",
  "wallpaper-engine": "Wallpaper Engine",
  "response-speed": "Response Speed",
  "browser-use": "Browser Automation",
  tts: "TTS Voice Engine",
  tunnel: "Network Tunnel",
  "approval-gate": "Approval Gate",
  live2d: "Live2D Companion",
  office: "Office Preview",
  "bili-scroll": "Bilibili Scroll",
  "quota-watch": "Quota Watch",
  "frp-manager": "FRP Manager",
  "web-capture": "Web Capture",
  "chat-highlight": "Text Highlight",
};

const catalogPluginIds = new Set(rawCatalog.map((p) => p.id));
const unmappedPluginIds = rawCatalog
  .map((p) => p.id)
  .filter((id) => !PLUGIN_CATEGORIES[id] || !PLUGIN_NAMES_ZH[id]);
if (unmappedPluginIds.length)
  console.warn(
    `Plugin catalog ids missing category/name map entries: ${unmappedPluginIds.join(", ")}`,
  );
const stalePluginIds = Object.keys(PLUGIN_CATEGORIES).filter(
  (id) => !catalogPluginIds.has(id),
);
if (stalePluginIds.length)
  console.warn(
    `Plugin category map has ids no longer in the catalog: ${stalePluginIds.join(", ")}`,
  );

const plugins = rawCatalog.map((p) => {
  const isOfficial =
    typeof p.source === "string" && p.source.startsWith("xing-shuyin/keel/");
  // Catalog copy wins when it is a real display name; the maps above fill in
  // entries whose catalog name is just the id.
  const displayName = (value) =>
    typeof value === "string" && value.trim() && value.trim() !== p.id;
  return {
    id: p.id,
    name: displayName(p.name)
      ? p.name
      : PLUGIN_NAMES_ZH[p.id] || p.name || p.id,
    nameEn: displayName(p.nameEn)
      ? p.nameEn
      : PLUGIN_NAMES_EN[p.id] || p.nameEn || p.name || p.id,
    icon: p.icon || "🧩",
    category: PLUGIN_CATEGORIES[p.id] || "productivity",
    official: isOfficial,
    author: p.author || "xingshuyin",
    source: p.source,
    homepage: p.homepage || `https://github.com/${p.source}`,
    description: p.description || "",
    descriptionEn: p.descriptionEn || p.description || "",
    installCmd: `keel install ${p.source}`,
  };
});

const themesDir = path.join(SOURCE_ROOT, "themes");
const themeFiles = fs.existsSync(themesDir)
  ? fs
      .readdirSync(themesDir)
      .filter((f) => f.endsWith(".css"))
      .sort()
  : [];

function extractCssVar(css, varName, fallback) {
  const re = new RegExp(`${varName}:\\s*([^;\\n]+);`);
  const m = css.match(re);
  return m ? m[1].trim() : fallback;
}

function extractCommentMeta(css, key, fallback) {
  const re = new RegExp(`/\\*\\s*${key}:\\s*([^*]+)\\*/`);
  const m = css.match(re);
  return m ? m[1].trim() : fallback;
}

const themes = [
  {
    id: "default",
    name: "默认深色",
    nameEn: "Default Midnight",
    group: "builtin",
    scheme: "dark",
    bg: "#0d0e12",
    bgElev: "#14161c",
    bgElev2: "#1b1e27",
    text: "#e6e8ef",
    textDim: "#9aa1b4",
    accent: "#3b82f6",
    green: "#22c55e",
    red: "#ef4444",
    amber: "#f59e0b",
    border: "#262a35",
  },
  ...themeFiles.map((file) => {
    const css = fs.readFileSync(path.join(themesDir, file), "utf8");
    const id = file.replace(/\.css$/, "");
    const schemeMatch = css.match(/color-scheme:\s*(dark|light)/);
    const scheme = schemeMatch ? schemeMatch[1] : "dark";
    return {
      id,
      name: extractCommentMeta(css, "theme-name", id),
      nameEn: extractCommentMeta(css, "theme-name-en", id),
      group: extractCommentMeta(css, "theme-group", "custom"),
      scheme,
      bg: extractCssVar(
        css,
        "--bg",
        scheme === "light" ? "#ffffff" : "#0d0e12",
      ),
      bgElev: extractCssVar(
        css,
        "--bg-elev",
        scheme === "light" ? "#f6f8fa" : "#14161c",
      ),
      bgElev2: extractCssVar(
        css,
        "--bg-elev2",
        scheme === "light" ? "#eaeef2" : "#1b1e27",
      ),
      text: extractCssVar(
        css,
        "--text",
        scheme === "light" ? "#1f2328" : "#e6e8ef",
      ),
      textDim: extractCssVar(
        css,
        "--text-dim",
        scheme === "light" ? "#59636e" : "#9aa1b4",
      ),
      accent: extractCssVar(css, "--accent", "#3b82f6"),
      green: extractCssVar(css, "--green", "#10b981"),
      red: extractCssVar(css, "--red", "#ef4444"),
      amber: extractCssVar(css, "--amber", "#f59e0b"),
      border: extractCssVar(
        css,
        "--border",
        scheme === "light" ? "#d0d7de" : "#262a35",
      ),
    };
  }),
];

const siteData = {
  meta: {
    name: "keel",
    version: pkg.version || "0.130.1",
    nodeEngine: pkg.engines?.node || ">=22.19.0",
    repoUrl: "https://github.com/xing-shuyin/keel",
    releasesUrl: "https://github.com/xing-shuyin/keel/releases",
    npmUrl: "https://www.npmjs.com/package/keel-agent",
    // Community repos keep their historical pi-web-ui names.
    pluginsRepoUrl: "https://github.com/xing-shuyin/pi-web-ui-plugins",
    presetsRepoUrl: "https://github.com/xing-shuyin/pi-web-ui-presets",
    companionRepoUrl: "https://github.com/xing-shuyin/dsh-ui-tools",
    qqGroup: "1126050727",
    license: "MIT",
    author: "xingshuyin",
    updatedAt: new Date().toISOString().slice(0, 10),
  },
  plugins,
  themes,
  modes: [
    {
      id: "chat",
      badge: "Mode 01",
      icon: "💬",
      name: "标准对话 + 并发子代理模式",
      nameEn: "Standard Chat + Parallel Subagents",
      tagline: "高频日常开发首选：流式响应、Steer 插队、六段式子代理并发委派",
      taglineEn:
        "Tuned for daily coding: real-time streaming, mid-turn steering & parallel subagent delegation",
      summary:
        "主智能体直接读写文件、执行终端命令，并可通过 `conversation` 工具（spawn / brief 六段式任务书）派生多个后台专家子代理并发探索、实现或审查代码，子代理间还可通过 handoff 或 `communicate` 点对点移交成果。",
      summaryEn:
        "The main agent reads/edits files, runs bash commands, and spawns parallel specialist subagents via the `conversation` tool (spawn or a 6-section brief); subagents can hand off or use `communicate` to coordinate.",
      flow: [
        "用户输入需求 / 划词引用 / 拖拽上传文件",
        "主代理或并发子代理 (Subagents) 协同编码",
        "实时渲染 Diff、终端输出与 present_files 作品卡",
        "随时 Steer 插队补充、一键回滚快照或 Git 提交",
      ],
      flowEn: [
        "Prompt / Selection Quote / Drag-Drop Upload",
        "Main Agent & Parallel Subagents Execute",
        "Live Diff, PTY Output & Artifact Cards",
        "Mid-Stream Steer, Snapshot Rollback or Commit",
      ],
      bestFor: "日常写代码、多模块并行调研与开发、修 Bug、重构、交互式调试",
      bestForEn:
        "Daily feature work, parallel multi-module exploration, bug fixing, refactoring",
    },
    {
      id: "goal",
      badge: "Mode 02 · 2.0",
      icon: "🎯",
      name: "目标模式 2.0 (审查对话制)",
      nameEn: "Goal Mode 2.0 (Reviewer-Executor Loop)",
      tagline:
        "把目标自治变成透明的双会话协作：执行对话干活 + 当前对话当审查官",
      taglineEn:
        "Autonomous multi-turn engineering: dedicated Executor session + Reviewer main session",
      summary:
        "设定工程目标与验收标准后，服务端自动开辟落盘的「执行对话」负责写码跑测，当前主对话化身为「审查者（Reviewer）」。每轮执行结束后，服务端自动采集 Git Diff、测试结果与终端退出码作为客观证据（Goal Evidence）注入审查指令，由主对话严格把关、指出缺陷并驱动下一轮迭代，直至达标或触发停滞熔断。",
      summaryEn:
        "Define a goal and acceptance criteria: the server spawns a persistent Executor conversation while your main conversation acts as Reviewer. After each executor turn, server-collected evidence (git diffs, test results, exit codes) is injected for rigorous review until completion or circuit-breaker stop.",
      flow: [
        "在目标栏设定 Goal 与验收标准并启动",
        "服务端派发给独立「执行会话」编码与跑测",
        "服务端采集客观执行证据 (Diff/ExitCode/产出)",
        "当前「主会话」作为审查官核验并决定通过或续轮指导",
      ],
      flowEn: [
        "Define Goal & Acceptance Criteria",
        "Executor Session Codes & Runs Tests",
        "Server Extracts Objective Evidence",
        "Main Reviewer Session Audits & Iterates",
      ],
      bestFor:
        "端到端功能开发、大规模测试修复、需要多轮自检与严格验收的复杂工程任务",
      bestForEn:
        "End-to-end features, test-suite stabilization, multi-turn verified engineering",
    },
    {
      id: "plan",
      badge: "Mode 03",
      icon: "📐",
      name: "计划模式 (只读硬闸门)",
      nameEn: "Plan Mode (Hard Read-Only Gate)",
      tagline: "先谋后动：底层动态剥离一切写工具，生成结构化实施蓝图",
      taglineEn:
        "Think before touching code: hard server-side gate strips all write tools",
      summary:
        "在目标条展开行点击「只规划」开启。服务端硬闸门动态剔除所有写文件与危险执行工具（并拦截直接倾倒大段源码），强制智能体只通过只读工具深入调研代码库、梳理影响面并输出结构化实施计划看板。确认无误后点击计划看板上的「开始实施」才正式解锁编码。",
      summaryEn:
        "Triggered via 'Plan Only' in the goal bar. A hard server-side gate dynamically removes write tools and blocks code dumping, forcing deep codebase exploration and a structured implementation board. Click 'Start Implementation' on the plan board to unlock coding.",
      flow: [
        "开启「只规划」进入硬只读安全区",
        "智能体使用 Read/Grep/Find 深度勘察架构",
        "生成分步实施计划看板（禁止直接改代码）",
        "人工审阅计划 → 点击「开始实施」解锁落地",
      ],
      flowEn: [
        "Enable 'Plan Only' Hard Gate",
        "Read-Only Codebase Exploration",
        "Structured Plan Board Generated",
        "Approve & Click 'Start Implementation'",
      ],
      bestFor: "陌生代码库调研、高风险架构重构前的方案评审、防止 AI 盲目动刀",
      bestForEn:
        "Architecture audits, high-risk refactors, preventing premature code edits",
    },
    {
      id: "delegate",
      badge: "Mode 04",
      icon: "🛡️",
      name: "审查者委派模式 (主审从干)",
      nameEn: "Reviewer Delegate Mode",
      tagline: "主会话纯粹思考与把关，所有编码脏活自动投递常驻执行会话",
      taglineEn:
        "Keep your main context clean: prompts auto-dispatch to a persistent worker session",
      summary:
        "开启审查者模式后，主会话被硬闸门锁定为纯只读审查与架构决策角色（拦截一切写操作与子代理派发），你输入的开发指令会自动投递给常驻执行对话干活。主会话上下文始终保持清爽、专注高层设计与代码质量审查。",
      summaryEn:
        "Locks the main conversation into a clean, read-only architectural reviewer role while automatically routing execution tasks to a persistent worker conversation.",
      flow: [
        "开启「审查者委派模式」锁定主会话只读",
        "用户输入任务自动路由至常驻执行会话",
        "执行会话完成编码修改与命令验证",
        "主会话保持干净上下文，专注审查 Diff 与决策",
      ],
      flowEn: [
        "Enable Delegate Mode on Main Chat",
        "Prompts Auto-Route to Worker Session",
        "Worker Executes Edits & Commands",
        "Main Session Audits Diffs Cleanly",
      ],
      bestFor: "超长周期项目架构把控、保持主对话高信噪比与低 Token 消耗",
      bestForEn:
        "Long-horizon architecture oversight, keeping main session context ultra-clean",
    },
  ],
  toolsCatalog: [
    // Core builtins (CORE_TOOL_CATALOG in packages/keel/src/tool-catalog.ts)
    {
      name: "bash",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "执行 Shell 命令（本机或远程 SSH 均可；支持原生进程或可见 PTY 终端接管、persist=true 持久会话、head/tail 截断与超时保护）",
      descEn:
        "Execute shell commands locally or over Remote SSH (native or visible PTY takeover with persist=true & timeout)",
    },
    {
      name: "read",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "读取文本文件与图片；目录列表由 readDirEnabled 开关控制（默认开启）",
      descEn:
        "Read text files and images; directory listings depend on readDirEnabled (enabled by default)",
    },
    {
      name: "edit",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "精确文本替换修改文件（支持本机与远程 SSH），支持单次调用 edits[] 批量修改同一文件多处不重叠位置",
      descEn:
        "Precise file editing with multi-edit support (edits[]) on local or remote SSH files",
    },
    {
      name: "write",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "创建新文件或完整覆写文件（支持本机与远程 SSH），自动创建父级目录",
      descEn:
        "Create or overwrite local or remote SSH files, automatically creating parent directories",
    },
    {
      name: "powershell",
      group: "core",
      defaultOn: false,
      engines: ["pi"],
      desc: "执行 PowerShell 命令（仅 Windows 有效），默认硬超时与 bash 共用 KEEL_BASH_TIMEOUT_SEC",
      descEn:
        "Run PowerShell commands (Windows only); shares the default hard timeout with bash via KEEL_BASH_TIMEOUT_SEC",
    },
    {
      name: "ls",
      group: "core",
      defaultOn: false,
      engines: ["pi", "dsh"],
      desc: "列出目录内容（含隐藏文件与目录后缀标识）；关闭后可由 read 的目录模式完全替代",
      descEn:
        "List directory entries sorted alphabetically; read's directory mode fully substitutes for it when off",
    },
    {
      name: "grep",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "按正则或字面量高速检索工作区文件内容（自动遵守 .gitignore）",
      descEn:
        "Fast regex/literal content search across workspace files (respects .gitignore)",
    },
    {
      name: "find",
      group: "core",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "按 Glob 模式查找工作区文件路径",
      descEn: "Find workspace files by glob pattern",
    },
    // Host tools bridged to external engines (server/tool-bridge-host.ts).
    // "engines" only lists engines that really see the tool: bridged host tools
    // may list all seven; kernel-only tools stay pi-only.
    {
      name: "terminal",
      group: "terminal",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "驱动可见的持久交互式终端（list / input / key / read / wait），AI 可实时接管交互程序；旧 terminal_* 系列已折叠为一个开关，默认关闭",
      descEn:
        "Drive persistent interactive PTYs (list / input / key / read / wait) so the agent can take over interactive programs; the legacy terminal_* family folds into this switch (off by default)",
    },
    {
      name: "conversation",
      group: "subagent",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "创建并管理协作对话（临时子代理 / 持久会话）：spawn / wait_all / get_result / steer / stop / templates / handoff，可传 brief 走六段式任务书；外部引擎看到的是宿主侧子代理，不会与引擎原生子代理重复派单",
      descEn:
        "Create and manage collaborative conversations (temporary subagents or persistent sessions): spawn / wait_all / get_result / steer / stop / templates / handoff, with an optional 6-section brief. External engines get host-side subagents, never duplicated with the engine's own.",
    },
    {
      name: "communicate",
      group: "subagent",
      defaultOn: true,
      engines: ["pi"],
      desc: "对话间沟通：读取收件箱与可达地址、发送进度或交接消息、请求回答、回复请求，或把收到的请求升级给用户；发消息不会结束任务（完成用 conversation complete）",
      descEn:
        "Talk between conversations: read the inbox and reachable addresses, send progress/handoff messages, request answers, reply, or escalate to the user; sending never finishes a task (use conversation complete)",
    },
    {
      name: "ask_user_question",
      group: "interaction",
      defaultOn: true,
      engines: ["pi", "dsh"],
      desc: "弹出结构化多选/单选/依赖联动交互问卷向用户确认需求与技术决策（刷新可恢复，豁免看门狗超时）",
      descEn:
        "Render a rich browser questionnaire dialog to clarify requirements or confirm decisions",
    },
    {
      name: "browser_page",
      group: "browser",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "操作 Page Picker 扩展里用户已授权的浏览器页面（读内容 / 点击 / 输入 / 滚动 / 跳转；页面内执行脚本另有单独开关），默认关闭",
      descEn:
        "Act on pages granted in the page-picker extension (read / click / type / scroll / goto; in-page eval has its own switch), off by default",
    },
    {
      name: "browser_script",
      group: "browser",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "给 AI 浏览器的网页注入 JavaScript 或 CSS，可临时也可长期生效（list / status / create / update / remove / enable / disable / run）",
      descEn:
        "Inject JavaScript or CSS into AI Browser pages, temporarily or permanently (list / status / create / update / remove / enable / disable / run)",
    },
    {
      name: "browser_design",
      group: "browser",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "重写 AI 浏览器自己的新标签页（自包含 HTML）与主题覆盖 CSS（status / get / save / reset / preview），默认关闭",
      descEn:
        "Rewrite the AI Browser's own new-tab page (self-contained HTML) and theme override CSS (status / get / save / reset / preview), off by default",
    },
    {
      name: "phone",
      group: "interaction",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "通过无障碍服务读写并操作手机（控件树 / 截图 / 点击 / 滑动 / 输入 / 返回等键 / 启动应用）；点击类操作逐次审批，密码框不会被代填，默认关闭",
      descEn:
        "Read and drive the phone through its accessibility service (UI tree / screenshots / tap / swipe / type / keys / launch app); control ops ask for approval per op and password fields are never filled; off by default",
    },
    {
      name: "claim_files",
      group: "files",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "声明计划修改的文件，向同项目并行会话提供协作提醒；认领仅供参考、过期自动释放，不阻止其他会话编辑",
      descEn:
        "Declare planned file edits so parallel sessions in the same project can steer clear; advisory only, claims expire automatically and never block edits",
    },
    {
      name: "plan_update",
      group: "plan",
      defaultOn: true,
      engines: ["pi"],
      desc: "结构化任务计划更新（Plan Mode / Step State Machine）：把复杂任务拆成带状态的步骤并实时推进",
      descEn:
        "Structured task plan updates (Plan Mode / Step State Machine): break complex tasks into tracked steps and advance them in real time",
    },
    {
      name: "agent_bot",
      group: "bot",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "按一句话草拟独立 Bot（名称、角色、提示词、工作目录、模型与工具）；只产出待确认草案，工具自身不创建、不授权任何东西",
      descEn:
        "Draft a standalone Bot from one sentence (name, role, prompt, workspace, model, tools); it only produces a pending draft and never creates or authorizes anything",
    },
    {
      name: "patch",
      group: "files",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "结构化行补丁工具（Hashline）：内容哈希锚点 + 语法块匹配 + 剪切/粘贴寄存器，文件被外部改动时自动三方合并",
      descEn:
        "Structured patch tool (Hashline): content-hash anchors, AST block matching, clipboard registers, and automatic 3-way merge recovery when files diverged",
    },
    {
      name: "lsp",
      group: "files",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "原生语言服务器协议（LSP）查询：定义 / 引用 / 悬停类型 / 诊断 / 符号大纲 / 精确符号切片 / 工作区符号搜索 / 影响级联诊断",
      descEn:
        "Native Language Server Protocol queries: definition, references, hover types, diagnostics, symbol outline, read_symbol, workspaceSymbol, and cascade impact",
    },
    {
      name: "present_files",
      group: "files",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "把生成的图片、视频、音频、报告或日志作为预览卡片推到对话里，附本地打开 / 在文件夹中显示 / 下载 / 复制路径",
      descEn:
        "Push generated images, videos, audio, reports, or logs into chat as preview cards with open / reveal / download / copy-path actions",
    },
    {
      name: "skill",
      group: "context",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "按名加载技能正文（技能名录仍注入系统提示词）：真要用到某个技能时才取全文，不必让模型拼路径去 read",
      descEn:
        "Load skill bodies by name (the catalog stays in the system prompt): fetch the full text only when a skill is actually used, instead of guessing a path and calling read",
    },
    {
      name: "eval",
      group: "sandbox",
      defaultOn: false,
      engines: ["pi"],
      desc: "在隔离求值沙箱中运行 Python 或 Node.js 代码，变量状态跨调用保持（默认关闭）",
      descEn:
        "Run Python or Node.js code in isolated evaluation sessions with persistent variables (disabled by default)",
    },
    {
      name: "codemode",
      group: "sandbox",
      defaultOn: false,
      engines: ["pi"],
      desc: "在 QuickJS 沙盒中编写 JS 脚本批量并发调用多个工具（Promise.allSettled）并过滤大输出，中间结果不进模型上下文",
      descEn:
        "Run JavaScript in a QuickJS sandbox to batch/chain tool calls and filter large outputs without polluting the model context",
    },
    {
      name: "tool_search",
      group: "context",
      defaultOn: false,
      engines: ["pi"],
      desc: "基于 BM25 检索延迟加载工具与大规模 MCP 工具元数据，并按需激活",
      descEn: "BM25 search over deferred and MCP tool metadata",
    },
    {
      name: "schedule",
      group: "automation",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "创建、列出或取消定时/延时唤醒任务（create / list / cancel）；到期把指令投回发起对话执行",
      descEn:
        "Create, list, or cancel scheduled/delayed wake-up tasks (create / list / cancel); on fire the prompt is delivered back into the originating conversation",
    },
    {
      name: "bg_task",
      group: "automation",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "查看、读取尾部日志或停止由 bash 启动的后台任务（list / status / kill）",
      descEn:
        "List, tail logs of, or stop background jobs started by bash (list / status / kill)",
    },
    {
      name: "compact_context",
      group: "context",
      defaultOn: true,
      engines: ["pi"],
      desc: "让智能体在长任务途中主动写出压缩后的上下文并触发摘要压缩",
      descEn:
        "Let the agent proactively compact context during long tasks by writing the compacted body itself",
    },
    {
      name: "obs_recall",
      group: "context",
      defaultOn: true,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "取回被上下文打包层换成紧凑占位符的工具输出原文（用占位符里的 obs_ id，不必重跑命令）",
      descEn:
        "Read back a tool output replaced by a compact placeholder (uses the obs_ id in the placeholder, no re-run needed)",
    },
    {
      name: "mcp_manage",
      group: "mcp",
      defaultOn: false,
      engines: ["pi"],
      desc: "MCP 服务器检测与安装管理（list / check / install / remove / reload）；Claude / Codex 自管 MCP，不经过这个工具",
      descEn:
        "MCP server inspection and installation (list / check / install / remove / reload); Claude / Codex manage MCP themselves, so this tool is not bridged to them",
    },
    {
      name: "sandbox",
      group: "sandbox",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "创建并管理受限文件编辑沙盒：宿主 bash 与不受控工具禁用，写回须审批并校验与源项目的冲突",
      descEn:
        "Create and manage sandboxes for restricted file editing: host bash and uncontrolled tools are disabled, and write-back needs approval plus source-conflict checks",
    },
    {
      name: "worktree",
      group: "files",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "管理 Git 工作树，支持多 PR / 分支并行开发，并让界面工作区跟随切换",
      descEn:
        "Manage Git worktrees for isolated PR/branch work while keeping the UI workspace synchronized",
    },
    {
      name: "canvas",
      group: "canvas",
      defaultOn: false,
      engines: ["pi", "claude", "codex", "agy", "opencode", "dsh", "durable"],
      desc: "读写画布流水线：查看工程、增删节点与连线、整图替换（只读 dataDir）",
      descEn:
        "Read and edit canvas pipelines: list graphs, add nodes/edges, and replace the DAG (read-only dataDir)",
    },
    {
      name: "load_tools",
      group: "context",
      defaultOn: true,
      engines: ["pi"],
      desc: "延迟加载模式启用时，按需激活可加载工具的完整参数定义；只激活 schema，不安装工具、不授予权限、也不绕过审批",
      descEn:
        "Activate full schemas of deferred tools on demand when lazy loading is enabled; it only activates schemas — it cannot install, grant, or bypass approvals",
    },
    {
      name: "device_collab",
      group: "bot",
      defaultOn: false,
      engines: ["pi"],
      desc: "通过本机绑定的设备服务协作派单、发送消息并同步项目文件（Bot 工具白名单控制，不在普通设置目录）",
      descEn:
        "Coordinate tasks, send messages, and sync project files through the locally bound device service (Bot allowlist only, not in the regular settings catalog)",
    },
    {
      name: "memory",
      group: "bot",
      defaultOn: false,
      engines: ["pi"],
      desc: "Bot 个人记忆：读写该 Bot 自己的 memory 目录（只对有记忆目录的 Bot 注册，不在普通设置工具目录出现）",
      descEn:
        "Bot-private memory: read and write that Bot's own memory directory (registered only for Bots with a memory dir; not shown in the regular settings catalog)",
    },
  ],
  cliFlags: [
    {
      flag: "--no-browser",
      env: "—",
      def: "false",
      desc: "前台启动时不自动打开浏览器",
      descEn: "Do not open a browser during foreground startup",
    },
    {
      flag: "--agent-dir <dir>",
      env: "PI_CODING_AGENT_DIR",
      def: "~/.pi/agent",
      desc: "pi 配置目录（auth.json / models.json / skills），区别于服务数据目录",
      descEn:
        "pi agent configuration directory (auth.json / models.json / skills), separate from the server data directory",
    },
    {
      flag: "--name <name>",
      env: "—",
      def: "pi-web-ui",
      desc: "server 子命令的服务实例名称；macOS launchd label 为 com.xingshuyin.keel，自定义名字则为 com.<name>.server。Docker 服务名仍是 pi-web-ui",
      descEn:
        "Service name for server subcommands; the macOS launchd label is com.xingshuyin.keel (com.<name>.server for custom names). The Docker service name stays pi-web-ui",
    },
    {
      flag: "--print",
      env: "—",
      def: "false",
      desc: "server install 时只预览生成配置，不安装",
      descEn: "Preview generated service configuration without installing",
    },
    {
      flag: "—",
      env: "KEEL_ALLOW_HOSTS",
      def: "空 / empty",
      desc: "请求 Host 白名单，逗号分隔；不是客户端 IP 白名单。设置 KEEL_TOKEN 时整套 Host 校验跳过",
      descEn:
        "Comma-separated request Host allowlist, not a client IP allowlist; setting KEEL_TOKEN skips Host validation",
    },
    {
      flag: "--port <n>",
      env: "KEEL_PORT",
      def: "8787",
      desc: "HTTP 与 WebSocket 监听端口",
      descEn: "HTTP and WebSocket listen port",
    },
    {
      flag: "--host <addr>",
      env: "KEEL_HOST",
      def: "127.0.0.1",
      desc: "绑定地址（默认仅本机回环；设为 0.0.0.0 可开放局域网访问）",
      descEn: "Bind address (loopback by default; 0.0.0.0 for LAN access)",
    },
    {
      flag: "--cwd <dir>",
      env: "—",
      def: "前台：process.cwd()；服务：上次打开的项目",
      desc: "默认工作目录；前台启动默认当前目录，安装服务沿用该数据目录上次打开的项目。服务端不再从环境变量读取默认目录（命令行旗标 / 上次打开的项目优先）",
      descEn:
        "Working directory; foreground defaults to the current directory, while an installed service reopens the project last selected in its data directory. The server no longer reads a default directory from the environment (flags / last opened project win)",
    },
    {
      flag: "--data-dir <dir>",
      env: "KEEL_DATA_DIR",
      def: "~/.keel",
      desc: "持久化数据目录（界面状态、插件、上传附件、自定义主题、SSH 加密配置、审批规则库等）；旧 ~/.pi-web 在 ~/.keel 不存在时自动迁移。Docker 沿用 /app/.pi-web 卷",
      descEn:
        "Data directory for UI state, plugins, uploads, custom themes, SSH profiles, and approval rules; legacy ~/.pi-web is migrated automatically when ~/.keel is absent. Docker keeps the /app/.pi-web volume",
    },
    {
      flag: "--engine <pi|claude|codex|agy|durable>",
      env: "KEEL_ENGINE",
      def: "pi",
      desc: "启动默认引擎，支持界面零重启热切换；OpenCode / DSH 不在 --engine 白名单里，改用设置页切换或 KEEL_ENGINE=opencode|dsh 启动服务端",
      descEn:
        "Default engine at startup, hot-switchable in the UI; OpenCode / DSH are rejected by --engine — switch them in settings or start the server with KEEL_ENGINE=opencode|dsh",
    },
    {
      flag: "—",
      env: "KEEL_TOKEN",
      def: "空 / empty",
      desc: "可选共享口令鉴权：HTTP / WS 请求需携带 Authorization、X-PI-Token、?token= 或 pi_web_token cookie；未设置时依赖回环与 Host 白名单",
      descEn:
        "Optional shared-secret auth: HTTP/WS requests must carry Authorization, X-PI-Token, ?token=, or the pi_web_token cookie; without it the server relies on loopback + Host allowlists",
    },
    {
      flag: "—",
      env: "KEEL_ALLOW_ORIGINS",
      def: "空 / empty",
      desc: "逗号分隔的额外允许 Origin 列表（反向代理或开发代理场景）",
      descEn:
        "Comma-separated extra allowed Origins (reverse proxy or dev-proxy setups)",
    },
    {
      flag: "—",
      env: "KEEL_SDK",
      def: "global",
      desc: "引擎版本解析策略：global 优先使用机器上更新的全局 pi 引擎，bundled 强制使用自带版本",
      descEn:
        "SDK resolution: 'global' uses a newer system-installed pi SDK; 'bundled' forces the local copy",
    },
    {
      flag: "—",
      env: "KEEL_TOOL_LAZY_LOADING",
      def: "0 (关闭)",
      desc: "工具 Schema 延迟加载部署级默认开关（0=关闭全量挂载，默认；1=仅核心常驻按需加载）；DSH 引擎不适用",
      descEn:
        "Deployment default for lazy tool schema loading (0=disabled, 1=lazy core-only); not applicable to the DSH engine",
    },
    {
      flag: "—",
      env: "KEEL_TOOL_TIMEOUT_MS",
      def: "1200000 (20m)",
      desc: "单工具执行看门狗超时毫秒数（超时自动 abort 会话，ask_user_question 豁免）",
      descEn:
        "Watchdog timeout in ms per tool call (20 min default; ask_user_question exempt)",
    },
    {
      flag: "—",
      env: "KEEL_BASH_TIMEOUT_SEC",
      def: "120 (2m)",
      desc: "bash / powershell 工具的默认硬超时秒数：模型漏传 timeout 时生效，上限 3600；0 / 非法值回落默认值（不是不限时）",
      descEn:
        "Default hard timeout in seconds for bash / powershell when the model omits timeout; capped at 3600. 0 or invalid values fall back to the default (not unlimited)",
    },
    {
      flag: "—",
      env: "KEEL_PLUGIN_CATALOG_URL",
      def: "官方市场 URL",
      desc: "插件市场 catalog.json 地址；设为 off / 0 / false 可在纯内网环境关闭市场请求",
      descEn:
        "Plugin marketplace catalog URL; set to 'off' to disable in air-gapped networks",
    },
    {
      flag: "—",
      env: "KEEL_PLUGIN_CATALOG_INSTALL",
      def: "0",
      desc: "设为 1 时服务启动自动安装官方目录中的缺失插件",
      descEn: "Set to 1 to auto-install catalog plugins on server startup",
    },
    {
      flag: "—",
      env: "KEEL_PRESET_REPO",
      def: "xing-shuyin/pi-web-ui-presets",
      desc: "设置预设社区共享 GitHub 仓库（设为 off 关闭一键分享）",
      descEn: "GitHub repository for community settings preset sharing",
    },
    {
      flag: "—",
      env: "KEEL_OFFLINE_ROWS_TTL_MS",
      def: "1800000 (30m)",
      desc: "断连设备会话在「另一处运行」列表的保留宽限期，方便手机切电脑无缝接管（Takeover）",
      descEn:
        "Grace period (30m) for disconnected client sessions to remain available for takeover",
    },
  ],
  shortcuts: [
    {
      key: "Enter / Ctrl / Cmd + Enter",
      action:
        "按发送键偏好发送：桌面默认 Enter，触屏默认 Ctrl/Cmd+Enter；可在设置中切换",
      actionEn:
        "Send according to preference: Enter by default on desktop, Ctrl/Cmd+Enter on touch; configurable in settings",
    },
    {
      key: "Shift + Enter",
      action: "在输入框内换行",
      actionEn: "Insert newline in composer",
    },
    {
      key: "↑ / ↓",
      action:
        "光标位于首/末视觉行时翻阅跨会话持久化的全局输入历史；Esc 回到当前草稿",
      actionEn:
        "Cycle persistent global input history when cursor is at first/last visual line",
    },
    {
      key: "Ctrl / Cmd + K",
      action:
        "打开或关闭全局命令与搜索面板（跨对话全文检索 / 最近项目切换 / 工作区文件名速查）",
      actionEn:
        "Toggle the global search modal (conversations, projects, workspace files)",
    },
    {
      key: "Ctrl / Cmd + F",
      action:
        "搜索当前对话内容（Enter 下一个命中，Shift+Enter 上一个，Esc 关闭）",
      actionEn:
        "In-conversation find (Enter next, Shift+Enter prev, Esc close)",
    },
    {
      key: "Alt + Z / Ctrl / Cmd + Shift + F",
      action: "切换专注（Zen）模式：隐藏侧栏与底部面板，把空间留给对话",
      actionEn:
        "Toggle Zen mode: hide the sidebars and bottom dock to focus on the conversation",
    },
    {
      key: "Ctrl / Cmd + Shift + G",
      action: "打开或关闭 Git 抽屉",
      actionEn: "Toggle the Git drawer",
    },
    {
      key: "/",
      action:
        "在输入框唤起斜杠命令选择器（内置命令 / 扩展命令 / 提示词模板 / 技能）",
      actionEn: "Open slash command & skill picker in composer",
    },
    {
      key: "@",
      action: "在输入框唤起工作区文件与跨对话引用（<conversation-ref>）选择器",
      actionEn:
        "Mention workspace files or reference other conversations (<conversation-ref>)",
    },
    {
      key: "Esc",
      action: "关闭当前浮层弹窗 / 从历史记录浏览恢复草稿",
      actionEn: "Close active floating panel / restore composer draft",
    },
  ],
  slashCommands: [
    {
      cmd: "/new [首条提示词]",
      desc: "开启新对话；若附带文字（如 `/new 修复失败的单测`）将直接作为新对话首条消息发送",
      descEn:
        "Start a new conversation; optional text is sent immediately as the first prompt",
    },
    {
      cmd: "/name <新标题>",
      desc: "重命名当前对话标题",
      descEn: "Rename the active conversation",
    },
    {
      cmd: "/model [名称或 provider/id]",
      desc: "不带参数显示当前模型；带参数匹配并切换模型",
      descEn:
        "Show current model without arguments; match and switch model with a name or provider/id",
    },
    {
      cmd: "/thinking <off|low|medium|high|xhigh|max>",
      desc: "设置思考强度，必须提供参数；minimal 仍是合法档位，实际可选范围由模型与引擎的支持集收窄",
      descEn:
        "Set thinking effort with a required argument; minimal is still accepted, while the actual range is narrowed by the model/engine support set",
    },
    {
      cmd: "/compact",
      desc: "立即手动压缩当前对话上下文并生成摘要卡片",
      descEn: "Manually compact conversation context into a summary card",
    },
    {
      cmd: "/cwd [路径 | ssh://...]",
      desc: "查看或立即切换当前项目的工作区根目录（支持本机路径与 ssh://user@host/path 远程项目）",
      descEn:
        "Show or switch workspace root directory (supports local paths and ssh:// remote URIs)",
    },
    {
      cmd: "/plan [on|off]",
      desc: "开启或关闭计划模式；不带参数时按当前状态切换",
      descEn: "Toggle plan mode (/plan [on|off])",
    },
    {
      cmd: "/resume",
      desc: "刷新历史会话列表，再从左侧历史对话中选择",
      descEn:
        "Refresh session history, then select a conversation from the sidebar",
    },
    {
      cmd: "/reload",
      desc: "重新发现扩展、技能与提示词模板，并刷新命令目录",
      descEn:
        "Reload extensions, skills and prompt templates, then refresh the command catalog",
    },
    {
      cmd: "/copy",
      desc: "一键复制助手上一条回复的完整 Markdown 原文",
      descEn: "Copy the assistant's last reply to clipboard",
    },
    {
      cmd: "/help",
      desc: "在前端打开命令目录弹窗",
      descEn: "Open the command catalog dialog in the UI",
    },
    {
      cmd: "/pr-review [编号或链接]",
      desc: "内置「PR 评审」提示词模板：先回到问题本质与系统结构判断根因、边界与依赖，再给出结论、依据、关键假设与代价",
      descEn:
        "Built-in PR review prompt template: judge the root cause, boundaries, and dependencies first, then state the conclusion, evidence, assumptions, and costs",
    },
    {
      cmd: "/pi-web-ui:quit",
      desc: "退出服务进程；由 supervisor 管理时会自动重启",
      descEn: "Exit the server process; a supervising process may restart it",
    },
  ],
};

// Auto copy screenshots and video assets if found in SOURCE_ROOT/assets.
const sourceAssetsDir = path.join(SOURCE_ROOT, "assets");
const sourceReadmeAssetsDir = path.join(sourceAssetsDir, "readme");
const siteAssetsDir = path.join(SITE_ROOT, "assets");
if (fs.existsSync(siteAssetsDir)) {
  const assetCopies = [
    // Product visuals: always refresh from the current UI.
    { dir: sourceReadmeAssetsDir, file: "workspace.gif", overwrite: true },
    {
      dir: sourceReadmeAssetsDir,
      file: "workspace-poster.png",
      overwrite: true,
    },
    { dir: sourceReadmeAssetsDir, file: "engines.gif", overwrite: true },
    { dir: sourceReadmeAssetsDir, file: "engines-poster.png", overwrite: true },
    // Walkthrough video: replace by copying the current short showcase.
    { dir: sourceReadmeAssetsDir, file: "showcase.mp4", overwrite: true },
  ];
  for (const { dir, file, overwrite } of assetCopies) {
    const srcFile = path.join(dir, file);
    const dstFile = path.join(siteAssetsDir, file);
    if (!fs.existsSync(srcFile)) continue;
    if (!overwrite && fs.existsSync(dstFile)) continue;
    try {
      fs.copyFileSync(srcFile, dstFile);
      console.log(`Copied asset: ${file}`);
    } catch (err) {
      console.warn(`Could not copy asset ${file}:`, err.message);
    }
  }
}

const outPath = path.join(SITE_ROOT, "site-data.js");
fs.writeFileSync(
  outPath,
  `// Auto-generated by scripts/sync-data.mjs — DO NOT EDIT MANUALLY\nexport const SITE_DATA = ${JSON.stringify(siteData, null, "\t")};\n`,
  "utf8",
);
console.log(
  `Synced site-data.js: v${siteData.meta.version}, ${plugins.length} plugins, ${themes.length} themes, ${siteData.toolsCatalog.length} tools.`,
);
