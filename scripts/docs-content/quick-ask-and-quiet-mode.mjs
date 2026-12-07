export const quickAskAndQuietMode = {
  id: "quick-ask-and-quiet-mode",
  badge: "Guide",
  icon: "✨",
  navTitle: "随手问与安静模式",
  navTitleEn: "Quick Ask & Quiet Mode",
  title: "随手问与安静模式",
  titleEn: "Quick Ask & Quiet Mode",
  summary:
    "在右下角小窗里完成解释、翻译和追问，并让长对话只显示每轮的最终回复。",
  summaryEn:
    "Explain, translate, and follow up in a corner window, and keep long conversations showing only each turn's final answer.",
  contentZh: `
<h2 id="qa-entry">入口、适用场景与它不是什么</h2>
<p>右下角有常驻入口，可用鼠标或触屏拖动；轻点或按 Enter / Space 打开小窗，拖动松手不会误触。在消息正文里选中文字后的「解释 / 翻译」入口打开同一个窗口，并从新话题开始。小窗宽约 320px，回答区最高约 290px，长内容在回答区内滚动。</p>
<p>它不是主对话的一部分：不创建 AgentSession，没有文件读取工具，也不会隐式携带主对话历史、预设、项目提示词或工具。默认跟随当前主模型；主引擎模型与独立运行时不适配时改用首个可用模型，显式配置失效则直接报错。思考强度默认 off，系统提示词默认为空；两者都可以在「设置 → 随手问」里修改。</p>
<p>适合：读懂一段报错、解释选中的代码、翻译一页英文、快速追问两三轮。不适合需要改文件或跑命令的活——那些回主对话，见<a href="#chat-and-sessions">对话与恢复</a>。模型、模板与引用在<strong>设置 → 随手问</strong>里调整。</p>
<div class="doc-callout"><strong>入口可以关掉</strong><p>关闭常驻入口后，仍可通过选中文字的解释或翻译进入；设置里的开关、模板和默认目标语言不受影响。</p></div>
<h2 id="qa-references">引用文件、文件夹、会话与上传</h2>
<p>小窗底部的附件按钮支持上传文本 / 图片、选择本地文件夹，以及显式引用当前对话。会话、文件、文件夹和正文文件路径的右键菜单里有「引用到随手问」；引用显示为可移除的标签，添加引用不会触发提问，也不改主对话草稿。</p>
<ul><li><strong>当前对话</strong>开关默认关闭：打开即取一次快照挂成标签，之后每次提问前重取最新快照，并用同一来源的旧副本替换掉历史里的旧标签，保证每轮只有一份最新上下文。</li><li>会话默认只取最近 10 条，可选完整对话；目录默认给清单，可选清单与文本，限制深度 2、100 项并跳过符号链接。</li><li>限额：每个话题最多 8 项引用；单条文本 32,768 字符、含来源边界的总文本 65,536 字符；单文件 / 图片 2 MiB、图片合计 6 MiB。文件编码与图片魔数在服务端校验，未知二进制、模型不支持的图片或超限都会明确报错，不静默截断。</li></ul>
<p>引用只作为对应用户消息里的不可信参考文本 / 图片交给独立运行时，绝不提升成 system，也不会自动扫描或附带主对话。远程 SSH 工作区目前不支持引用快照，会返回明确的不支持错误；要分析远端文件，回主对话让模型自己读。</p>
<h2 id="qa-translate">划词翻译</h2>
<p>划词翻译默认启用，目标语言 <code>auto</code> 跟随界面语言，也可固定；风格有自然、直译、技术三种。选中的原文始终显示在提问气泡里（气泡就是用户消息本身），每次解释或翻译都从新话题开始，取消未完成的引用快照，不把上次问答带进新选文。</p>
<p>模板只对 <code>{{input}}</code> 与 <code>{{targetLanguage}}</code> 做字面替换，选文里的美元符号或模板字样不会被二次插值。结果卡头可临时改目标语言并重新请求，不改变保存的默认值。请求失败时网络级错误（如 <code>Failed to fetch</code>）会转成可读提示，不把浏览器原始报错丢给用户。</p>
<h2 id="qa-followups">连续追问、历史与停止</h2>
<p>普通提问可在小窗内连续追问，流式文本按帧合并渲染 Markdown；只有停留在问答区底部时才跟随新内容，上翻阅读不会被拉回。支持停止、重试、复制完整回答和查看当前模型；停止或失败会保留已收到的正文。</p>
<p>历史只存在当前页面内存：刷新即清空，跨话题不共享。「新话题」清空历史并取消正在生成的请求。收起后保留历史、草稿和阅读位置，请求可以继续，完成后入口显示提示点。</p>
<p>小窗没有背景遮罩：点击或滚动主对话不会关闭它，也不改变主对话的草稿、消息和阅读位置；Esc 或关闭按钮收起。位置只记在当前页面内存，刷新恢复默认。</p>
<h2 id="quiet-mode">安静模式：每轮只留最终回复</h2>
<p>安静模式每个轮次只保留最后一条有文本的助手消息，其余压成一条折叠行，且折叠行永远排在保留内容之前。轮次边界只认真实用户消息——子代理的派发 / 进度 / 完成通知在协议里也是用户角色，把它们当边界会把真正的最终回复判成中间消息藏掉。</p>
<p>两类入口共用同一份偏好：顶栏的安静模式 chip（点一下即翻转并落盘），以及设置里的开关和两档呈现。两种呈现用同一份判定：<strong>fold</strong> 复用既有的折叠行规格（角色标 + 计数 + 展开），<strong>zero</strong> 只留一行 12px 留白，hover 或聚焦时才露出入口。展开状态不持久化，每次进会话都是干净的。</p>
<p>永远保留：协作信封正文（子代理结果）、带 <code>errorMessage</code> 的消息、自定义卡片（附件 / 插件 / goal 审阅）和正在流式输出的消息。</p>
<div class="doc-callout"><strong>纯展示层开关</strong><p>协议、服务端和消息数据一条不动；被折叠的消息<strong>不渲染</strong>，不是用 <code>display:none</code> 藏起来。搜索与导出图片会自动退出安静视图，保证命中项可见。</p></div>
<h2 id="qa-troubleshooting">限制与排障</h2>
<ul><li><strong>小窗没带上主对话</strong>：这是默认行为。需要时显式打开「当前对话」开关，或右键引用具体会话 / 文件。</li><li><strong>刷新后历史没了</strong>：小窗历史只在页面内存，不是服务端会话。</li><li><strong>模型报错</strong>：到设置 → 随手问换一个可用模型；显式配置失效时不会静默回退。</li><li><strong>引用报不支持</strong>：远程 SSH 工作区没有快照通道。</li><li><strong>安静模式下找不到中间消息</strong>：用搜索定位（会自动退出安静视图），或临时关掉开关。</li><li><strong>想要工具或技能</strong>：随手问绕过了宿主会话，本来就没有工具面；需要动手就回主对话。</li></ul>
<p>下一步：工具与标记的完整清单见<a href="#tools-and-markers">工具与标记</a>，快捷键见<a href="#shortcuts-table">快捷键表</a>。</p>
`,
  contentEn: `
<h2 id="qa-entry">Entry points, use cases, and what it is not</h2>
<p>A persistent entry sits in the bottom-right corner and can be dragged with a mouse or finger; tap it or press Enter / Space to open the window, and releasing a drag does not open it by accident. The "explain / translate" entry that appears after selecting message text opens the same window and starts a new topic. The window is roughly 320px wide with an answer area capped near 290px; long answers scroll inside it.</p>
<p>It is not part of the main conversation: it creates no AgentSession, has no file-reading tools, and does not implicitly carry main-conversation history, presets, project prompts, or tools. It follows the current main model by default; if that model is incompatible with the standalone runtime it uses the first available model, and an explicitly broken configuration errors out. Thinking defaults to off and the system prompt is empty by default; both are configurable in Settings → Quick Ask.</p>
<p>Good for: understanding an error, explaining selected code, translating an English page, or two or three quick follow-ups. Not for work that edits files or runs commands — go back to <a href="#chat-and-sessions">Chat and recovery</a>. Models, templates, and references live in <strong>Settings → Quick Ask</strong>.</p>
<div class="doc-callout"><strong>The entry can be turned off</strong><p>With the persistent entry hidden, text selection still opens explain or translate; the settings switch, templates, and default target language stay as configured.</p></div>
<h2 id="qa-references">Reference files, folders, conversations, and uploads</h2>
<p>The attachment button supports text and image upload, picking a local folder, and explicitly referencing the current conversation. The context menu on conversations, files, folders, and file paths inside message text offers "Reference in Quick Ask". References appear as removable chips; adding one neither starts a request nor touches the main conversation's draft.</p>
<ul><li>The <strong>current conversation</strong> toggle is off by default: turning it on captures a snapshot immediately, refreshes it before every question, and replaces the previous copy from the same source so each turn carries exactly one up-to-date context.</li><li>Conversations default to the last 10 messages, with a full-conversation option. Folders default to a listing; listing plus text is optional, limited to depth 2 and 100 entries, skipping symlinks.</li><li>Limits: up to 8 references per topic; a single text reference is capped at 32,768 characters and total text including source boundaries at 65,536; a single file or image is capped at 2 MiB and images at 6 MiB in total. Encoding and image magic bytes are checked server-side; unknown binaries, unsupported images, and over-limit input fail explicitly instead of being truncated silently.</li></ul>
<p>References travel as untrusted reference text or images inside the corresponding user message and never become system content; the main conversation is never scanned or attached automatically. Remote SSH workspaces currently reject snapshot references with an explicit unsupported error — return to the main conversation and let the model read the file itself.</p>
<h2 id="qa-translate">Selection translation</h2>
<p>Selection translation is enabled by default. The target language <code>auto</code> follows the interface language or can be pinned; styles are natural, literal, and technical. The selected source text always stays in the question bubble (the bubble is the user message itself), and every explain or translate action starts a new topic, cancels unfinished reference snapshots, and keeps the previous exchange out of the new selection.</p>
<p>The template only performs literal replacement of <code>{{input}}</code> and <code>{{targetLanguage}}</code>; dollar signs or template-looking text inside the selection are not interpolated again. The result header can temporarily switch the target language and re-request without changing the saved default. Network-level failures such as <code>Failed to fetch</code> are converted into readable messages instead of raw browser errors.</p>
<h2 id="qa-followups">Follow-ups, history, and stopping</h2>
<p>You can keep asking inside the window; streamed text is merged per animation frame and rendered as Markdown. New content is only followed while you stay at the bottom of the answer area, so scrolling up is not yanked back. Stop, retry, copy the full answer, and inspect the current model are available; stopping or failing keeps the text already received.</p>
<p>History lives only in page memory: a refresh clears it, and topics do not share it. "New topic" clears history and cancels the in-flight request. Collapsing preserves history, draft, and reading position, the request may continue, and a dot appears on the entry when it finishes.</p>
<p>The window has no backdrop: clicking or scrolling the main conversation does not close it and does not change the main draft, messages, or reading position; Esc or the close button collapses it. Position is kept in page memory only and resets on refresh.</p>
<h2 id="quiet-mode">Quiet mode: only each turn's final answer</h2>
<p>Quiet mode keeps only the last assistant message with text in each turn and folds the rest into a single collapsed row that always sits before the kept content. Turn boundaries count only real user messages — subagent dispatch, progress, and completion notices also arrive as the user role in the protocol, and treating them as boundaries would hide the real final answer as an intermediate message.</p>
<p>Two entry points share one preference: the top-bar quiet-mode chip (one click flips and persists it), plus the settings switch and its two presentations. Both presentations use the same decision: <strong>fold</strong> reuses the existing collapsed-row spec (role label, counts, expand), while <strong>zero</strong> leaves a single 12px gap that reveals the entry only on hover or focus. Expanded state is not persisted, so every visit starts clean.</p>
<p>Always kept: collaboration envelope bodies (subagent results), messages carrying <code>errorMessage</code>, custom cards (attachments, plugins, goal review), and the message that is currently streaming.</p>
<div class="doc-callout"><strong>A presentation-layer switch only</strong><p>The protocol, server, and message data are untouched; folded messages are <strong>not rendered</strong> rather than hidden with <code>display:none</code>. Search and image export leave the quiet view automatically so matches stay visible.</p></div>
<h2 id="qa-troubleshooting">Limits and troubleshooting</h2>
<ul><li><strong>The window did not carry the main conversation</strong>: that is the default. Turn on the current-conversation toggle or reference a specific conversation or file from its context menu.</li><li><strong>History disappeared after refresh</strong>: window history lives in page memory, not in a server conversation.</li><li><strong>Model errors</strong>: choose a working model in Settings → Quick Ask; a broken explicit configuration does not silently fall back.</li><li><strong>References report unsupported</strong>: remote SSH workspaces have no snapshot channel.</li><li><strong>Intermediate messages are missing in quiet mode</strong>: jump to them with search (which leaves quiet view automatically) or switch the mode off briefly.</li><li><strong>You want tools or skills</strong>: Quick Ask bypasses the host session and has no tool surface; return to the main conversation when work must happen.</li></ul>
<p>Next: the full tool inventory is in <a href="#tools-and-markers">Tools and markers</a>, and key bindings are in <a href="#shortcuts-table">Shortcut table</a>.</p>
`,
  source: "scripts/docs-content/quick-ask-and-quiet-mode.mjs",
};
