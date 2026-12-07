export const ch17 = {
  id: "dual-engines-and-presets",
  group: "extensibility",
  badge: "Guide",
  icon: "🔄",
  navTitle: "七个引擎、登录与预设",
  navTitleEn: "Seven Engines, Login & Presets",
  title: "七个执行引擎、登录与预设",
  titleEn: "Seven execution engines, login & presets",
  summary:
    "按接入方式与前提选择 7 个执行引擎，理解热切换边界，并配置认证、导入对话与复用预设。",
  summaryEn:
    "Choose among seven execution engines by access type and prerequisite, understand hot-switch limits, and configure authentication, conversation import, and presets.",
  contentZh: `
<h2 id="dual-engines-comparison">先分清引擎、模型与工具范围</h2>
<p>keel 有 7 个执行引擎：Pi、Claude Code、Codex、Antigravity（agy）、OpenCode、DSH 与 Pi Durable。引擎决定执行协议与工具，模型决定回复内容，预设复用一组设置——三者是不同的开关。打开<strong>设置 → 模型与服务商</strong>查看引擎卡片：未安装的引擎给出安装入口（Antigravity 例外，按官方 CLI 说明自行安装），已安装的可以直接切换。</p>
<p>切换引擎不需要重启服务：目标引擎成为活动引擎，旧引擎保持挂载，旧对话不迁移，旧引擎里正在跑的任务可以继续在后台运行。目标引擎未安装时界面只提示安装、不会切换；已经切过去之后启动失败会给出提示，必要时手动切回。侧栏聚合各引擎运行中的对话与历史，但会话格式、模型配置、工具与审批控制项因引擎而异，不要只按模型名判断能力。</p>
<ol><li>先选执行引擎，确认运行环境可用。</li><li>在模型管理里为目标模型配置提供商与认证。</li><li>在空白对话测试一条文本问题，再测试任务所需的工具。</li></ol>
<h3 id="engine-catalog-table">7 个引擎的接入方式与前提</h3>
<div class="doc-table-wrap"><table><thead><tr><th>引擎</th><th>接入方式</th><th>安装 / 前提</th><th>认证与模型要点</th></tr></thead><tbody>
<tr><td>Pi</td><td>内置，默认引擎</td><td>通常随 <code>keel-agent</code> 自带；独立 CLI 为 <code>npm i -g @earendil-works/pi-coding-agent</code></td><td>在模型管理里配置提供商与 API key；插件、技能、审批、目标模式与子代理最完整</td></tr>
<tr><td>Claude Code</td><td>通用驱动（本机 <code>claude</code> CLI）</td><td><code>npm i -g @anthropic-ai/claude-code</code>，再运行 <code>claude login</code></td><td>官方模型沿用 CLI 登录与环境；只有自定义 Anthropic 协议模型才注入所配置的端点与 key；原生 CLI 默认继承当前模型</td></tr>
<tr><td>Codex</td><td>通用驱动（app-server）</td><td><code>npm i -g @openai/codex</code>，再运行 <code>codex login</code></td><td>使用本机 Codex 登录与配置，不自动注入模型管理页的 key；原生 CLI 默认继承当前模型</td></tr>
<tr><td>Antigravity（agy）</td><td>通用驱动（本机 <code>agy</code> CLI）</td><td>没有 npm 包，按 <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noreferrer">官方 CLI 安装说明</a>准备</td><td>只用本机 agy 的登录与配置，模型名只认它自己的；原生 CLI 继承需手动开启</td></tr>
<tr><td>OpenCode</td><td>通用驱动（opencode acp）</td><td><code>npm i -g opencode-ai</code></td><td>通过 opencode acp 接入本机 CLI 与模型配置；<code>--engine</code> 不接受，用设置页或 <code>KEEL_ENGINE</code></td></tr>
<tr><td>DSH</td><td>子进程 runtime（dsh acp）</td><td><code>npm i -g @deepseek-ai/dsh</code>，原生 CLI 使用其中的 <code>dsh</code></td><td>使用自己的 profile 与环境凭据；换模型在下一次新会话生效，当前回合继续用旧模型；没有模型参数继承</td></tr>
<tr><td>Pi Durable</td><td>内置接入的 Durable 引擎（运行时来自全局包，SQLite/WAL）</td><td><code>npm i -g @earendil-works/pi-durable</code>；没有 CLI/bin</td><td>事件溯源与长任务自愈、任务图、插话纠错；没有独立 CLI 与 CLI 登录流程</td></tr>
</tbody></table></div>
<h3 id="engine-hot-switch">热切换做什么、不做什么</h3>
<ul>
<li><strong>零重启：</strong>切换只把目标引擎设为活动引擎，旧引擎保持挂载；服务进程、其他客户端与后台任务不受影响。</li>
<li><strong>不迁移旧对话：</strong>旧对话留在原引擎，从历史打开时仍回到原引擎。需要新引擎重新理解上下文时，在提示里补充背景，不要假定它继承了旧会话。</li>
<li><strong>旧任务继续：</strong>旧引擎中已经启动的回合不会被切换中断，切回去即可继续观察。</li>
<li><strong>未安装不切换：</strong>目标引擎未安装时只提示安装，不改变活动引擎；已经切换后启动失败会给出提示，必要时手动切回。</li>
<li><strong>能力差异：</strong>子代理、SSH 工作区、计划模式、审批队列、原生 CLI、上下文占用等能力按引擎声明，部分只有 pi 完整支持。</li>
</ul>
<h3 id="engine-cli-and-settings">命令行只覆盖 5 个，其余走设置或环境变量</h3>
<p>命令行 <code>--engine</code> 只接受 <code>pi</code>、<code>claude</code>、<code>codex</code>、<code>agy</code>、<code>durable</code>。OpenCode 与 DSH 请在设置页切换，或在前台启动服务端时设 <code>KEEL_ENGINE=opencode|dsh</code>；<code>server install</code> 会校验引擎值，服务实例上的这两个引擎以设置页切换为准。启动参数只决定默认引擎，运行中仍可热切换。参数细节见<a href="#cli-and-env">启动参数与 /setup</a>。</p>
<h3 id="engine-native-cli-models">原生 CLI（仅 pi 宿主）与模型继承</h3>
<p>原生 CLI 工作台只在 pi 宿主工作区（标准 Pi 聊天引擎）里可用，可启动 Pi、Claude Code、Codex、Antigravity（agy）、OpenCode 与 DSH 的原生 CLI；Pi Durable 没有 CLI，选项禁用。DSH 的原生 CLI 使用 <code>@deepseek-ai/dsh</code> 提供的 <code>dsh</code>，不需要额外安装 TUI 包。</p>
<p>在<strong>设置 → 模型与服务商 → CLI 启动模型</strong>按程序设置模型继承：Claude Code 与 Codex 默认继承当前模型；Pi、agy 与 OpenCode 默认关闭、需要手动开启；DSH 没有模型参数继承。继承在创建时捕获，已有 CLI 不随后续模型切换改变。操作细节见终端一章的<a href="#native-cli-workbench">原生 CLI 工作台</a>。</p>
<h2 id="oauth-one-click-login">配置认证并验证一次真实回复</h2>
<p>从<strong>设置 → 模型与服务商 → 打开模型管理</strong>进入。内置提供商添加或激活 API key；自定义提供商填写 Base URL、API 协议和模型，按需获取列表或测试后保存。这里的测试探测模型列表，不等于已经验证推理请求；保存后仍要发一次简单问题。</p>
<div class="doc-table-wrap"><table><thead><tr><th>来源</th><th>认证要点</th></tr></thead><tbody><tr><td>网页 OAuth</td><td>只对当前 runtime 声明支持的提供商显示；没有对应 ModelRuntime 的引擎不能使用同样流程。</td></tr><tr><td>Claude 聊天引擎</td><td>官方模型沿用 CLI 环境与登录；自定义 Anthropic 协议模型才注入所配置端点和 key。</td></tr><tr><td>Codex 聊天引擎</td><td>聊天驱动使用本机 CLI 登录与配置，不把模型管理页的 key 自动注入。</td></tr><tr><td>Antigravity（agy）</td><td>只用本机 agy CLI 的登录与配置；它的模型名不与其他引擎通用。</td></tr><tr><td>OpenCode</td><td>通过 opencode acp 使用本机 OpenCode 的模型配置，不导入模型管理页的 key。</td></tr><tr><td>DSH</td><td>使用自己的 profile 与环境凭据；换模型在下一次新会话生效，当前回合继续用旧模型，不强制中断。</td></tr><tr><td>Pi Durable</td><td>内置接入的事件溯源引擎（运行时来自全局包），没有独立 CLI 登录流程；模型仍取自模型管理。</td></tr></tbody></table></div>
<pre><code class="language-text">只回复“连接成功”，并说明当前可确认的模型标识。
不要读写项目文件或运行命令。</code></pre>
<p>模型自报标识不是服务端配置证明；同时核对界面显示和实际请求结果。认证错误先检查提供商、协议、端点与 CLI 登录，不要靠更换项目目录排查。</p>
<h2 id="engine-import-conversations">从其他引擎导入对话</h2>
<p>左栏「新建对话」右侧箭头打开引擎下拉，最底部的<strong>导入对话</strong>（在「新建自定义 CLI」下面）可以把本机其他引擎的历史转录导入 keel。打开后先选扫描范围：当前项目或全部项目。</p>
<ol><li>等扫描结束，核对每条候选的项目、消息条数与状态。<strong>待导入</strong>表示可以新建；<strong>有更新</strong>表示引擎侧转录比已导入副本更新，导入后覆盖正文但保留原有标题与置顶；<strong>已一致</strong>不可选。</li><li>只勾选需要的条目，确认底部的选中条数，再执行导入。</li><li>导入完成后左栏历史会刷新；打开后仍按该引擎自己的续接参数继续对话。</li></ol>
<p>可以导入 Claude、Codex、agy、OpenCode 与 DSH 的本机转录；Pi 与 Pi Durable 的会话已经由 keel 自己读取和管理，所以不出现在候选列表。导入按转录自带的项目目录落盘，不写进当前打开的项目；工具输出会截断，正文按消息重建。</p>
<h2 id="presets-import-export">保存与应用设置预设</h2>
<p><strong>设置 → 预设</strong>只在 pi 引擎下显示，切到其他引擎时该页不出现。这里可以把当前设置保存为预设，并对已有预设执行应用、导入和导出。</p>
<p>导入支持粘贴、JSON 文件或 URL：先预览字段，勾选需要的项目并命名，再保存，可另选立即应用。同名导入会覆盖对应预设；未包含的设置字段保留当前值。流式运行中应用可能延后生效。插件依赖需要另外点击安装，不会随导入自动执行；先阅读来源与改动再应用。</p>
<p>设置预设、Agent 工具预设和权限档是不同概念：设置预设是这个页面里的整包设置；Agent 工具预设出现在输入框的引擎/权限条，Pi 与 DSH 在首轮发言后锁定，需要空白对话才能切换；非 standard 的 pi 工具预设还会过滤插件工具。工具突然缺失时先检查这里。</p>
<h2 id="community-presets-hub">复用社区配置前先审阅</h2>
<p>在 pi 引擎的预设页里，预设分享窗口有导出、导入和<strong>浏览</strong>三个页签。浏览社区库默认读取预设仓库 <code>xing-shuyin/pi-web-ui-presets</code> 的 <code>index.json</code>；部署方可用 <code>KEEL_PRESET_CATALOG_URL</code> 换源或关闭。导出前检查 API 配置、提示词与项目专有内容。</p>
<p>分享会通过 GitHub CLI（<code>gh</code>）或 API token 直接创建公开 Issue，两者都不可用时退回在浏览器打开 Issue 表单。提交即公开，不是只准备草稿；确定要公开时再提交。</p>
<ul><li><strong>保存后模型没变：</strong>检查当前引擎、选中模型和运行是否仍在流式处理中。</li><li><strong>导入后插件不可用：</strong>检查依赖是否已安装、启用，以及工具预设是否过滤。</li><li><strong>网页登录成功但 CLI 失败：</strong>核对实际运行主机上的 CLI 登录与环境。</li></ul>
<p>接下来可配置<a href="#mcp-and-browser">MCP 与浏览器</a>或<a href="#plugins-marketplace">插件</a>，逐项验证所需能力。</p>
`,
  contentEn: `
<h2 id="dual-engines-comparison">Separate engines, models, and tool scope</h2>
<p>keel provides seven execution engines: Pi, Claude Code, Codex, Antigravity (agy), OpenCode, DSH, and Pi Durable. The engine provides execution protocol and tools; the model generates replies; a preset reuses a group of settings. They are separate choices. Open <strong>Settings → Models &amp; providers</strong> to inspect the engine cards: engines that are not installed offer an install entry (Antigravity is the exception — install it from its official CLI guide), and installed ones can be switched directly.</p>
<p>Switching needs no service restart: the target engine becomes active while the old engine stays mounted, old conversations are not migrated, and tasks already running in the old engine keep running in the background. If the target is not installed, the UI only offers installation and does not switch; if startup fails after switching, it reports the failure and you can switch back manually. The sidebar aggregates running conversations and history from every engine, but session format, model configuration, tools, and approval controls differ by engine, so a model name alone does not establish capability.</p>
<ol><li>Select the execution engine and verify its runtime.</li><li>Configure the target model's provider and authentication in model management.</li><li>Test a simple text question in a blank conversation, then the tools required by your task.</li></ol>
<h3 id="engine-catalog-table">Access type and prerequisites for all seven engines</h3>
<div class="doc-table-wrap"><table><thead><tr><th>Engine</th><th>Access type</th><th>Install / prerequisite</th><th>Authentication &amp; model notes</th></tr></thead><tbody>
<tr><td>Pi</td><td>Built in, default engine</td><td>Usually bundled with <code>keel-agent</code>; the standalone CLI is <code>npm i -g @earendil-works/pi-coding-agent</code></td><td>Configure providers and API keys in model management; plugins, skills, approvals, goal mode, and subagents are most complete here</td></tr>
<tr><td>Claude Code</td><td>Universal driver (local <code>claude</code> CLI)</td><td><code>npm i -g @anthropic-ai/claude-code</code>, then <code>claude login</code></td><td>Official models keep the CLI login and environment; only custom Anthropic-protocol models receive the configured endpoint and key; the native CLI inherits the current model by default</td></tr>
<tr><td>Codex</td><td>Universal driver (app-server)</td><td><code>npm i -g @openai/codex</code>, then <code>codex login</code></td><td>Uses the local Codex login and configuration and does not inject keys from model management; the native CLI inherits the current model by default</td></tr>
<tr><td>Antigravity (agy)</td><td>Universal driver (local <code>agy</code> CLI)</td><td>No npm package; follow the <a href="https://antigravity.google/docs/getting-started?tab=cli" target="_blank" rel="noreferrer">official CLI install guide</a></td><td>Uses only the local agy login and configuration, with its own model names; native CLI inheritance is opt-in</td></tr>
<tr><td>OpenCode</td><td>Universal driver (opencode acp)</td><td><code>npm i -g opencode-ai</code></td><td>Connects through opencode acp to the local CLI and model configuration; <code>--engine</code> does not accept it, so use settings or <code>KEEL_ENGINE</code></td></tr>
<tr><td>DSH</td><td>Subprocess runtime (dsh acp)</td><td><code>npm i -g @deepseek-ai/dsh</code>; the native CLI uses its <code>dsh</code></td><td>Uses its own profile and environment credentials; a model change applies to the next new session while the current turn keeps the old model; no model-argument inheritance</td></tr>
<tr><td>Pi Durable</td><td>Built-in Durable integration (runtime from the global package, SQLite/WAL)</td><td><code>npm i -g @earendil-works/pi-durable</code>; there is no CLI or bin</td><td>Event sourcing, long-task recovery, task graphs and mid-run correction; no standalone CLI or CLI login flow</td></tr>
</tbody></table></div>
<h3 id="engine-hot-switch">What hot switching does and does not do</h3>
<ul>
<li><strong>Zero restart:</strong> switching only makes the target engine active while the old engine stays mounted; the service process, other clients, and background tasks are unaffected.</li>
<li><strong>No conversation migration:</strong> old conversations stay with their engine and reopen there from history. When a new engine needs the context, restate it in the prompt instead of assuming the old session carried over.</li>
<li><strong>Old tasks continue:</strong> turns already started in the old engine are not interrupted by the switch; switch back to keep watching them.</li>
<li><strong>No switch when missing:</strong> an uninstalled target only prompts installation and leaves the active engine unchanged; a startup failure after switching is reported and may require switching back manually.</li>
<li><strong>Capability differences:</strong> subagents, SSH workspaces, plan mode, approval queues, the native CLI, and context usage are declared per engine; some are complete only on pi.</li>
</ul>
<h3 id="engine-cli-and-settings">The CLI covers five; the rest go through settings or the environment</h3>
<p>The <code>--engine</code> flag accepts only <code>pi</code>, <code>claude</code>, <code>codex</code>, <code>agy</code>, and <code>durable</code>. Switch to OpenCode or DSH in settings, or set <code>KEEL_ENGINE=opencode|dsh</code> when starting the server in the foreground. <code>server install</code> validates the engine value, so switch OpenCode / DSH on service instances through settings. Startup flags only set the default engine; runtime hot switching remains available. See <a href="#cli-and-env">Startup flags &amp; /setup</a> for the flags.</p>
<h3 id="engine-native-cli-models">Native CLI (pi host only) and model inheritance</h3>
<p>The native CLI workbench is available only in the pi-hosted workspace (the standard Pi chat engine). It can launch the native CLIs of Pi, Claude Code, Codex, Antigravity (agy), OpenCode, and DSH; Pi Durable has no CLI and the option is disabled. DSH's native CLI uses the <code>dsh</code> command from <code>@deepseek-ai/dsh</code>; no extra TUI package is required.</p>
<p>Under <strong>Settings → Models &amp; providers → CLI startup model</strong>, configure inheritance per program: Claude Code and Codex inherit the current model by default; Pi, agy, and OpenCode are off by default and must be enabled; DSH has no model-argument inheritance. Creation captures the model, and existing CLIs do not change with later model switches. See <a href="#native-cli-workbench">Native CLI Workbench</a> for the workflow.</p>
<h2 id="oauth-one-click-login">Configure authentication and verify an actual reply</h2>
<p>Open <strong>Settings → Models &amp; providers → Open model management</strong>. Add or activate an API key for a built-in provider. For a custom provider, enter Base URL, API protocol, and model, fetch the list or test as needed, then save. The test probes model listing rather than completing an inference request; send a simple question afterward.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Source</th><th>Authentication details</th></tr></thead><tbody><tr><td>Web OAuth</td><td>Only providers declared by the current runtime support it. Engines without the corresponding ModelRuntime cannot use the same flow.</td></tr><tr><td>Claude chat engine</td><td>Official models use the CLI environment and login. Configured endpoint and key are injected only for custom Anthropic-protocol models.</td></tr><tr><td>Codex chat engine</td><td>The chat driver uses local CLI login and configuration rather than automatically injecting keys from model management.</td></tr><tr><td>Antigravity (agy)</td><td>Uses only the local agy CLI login and configuration; its model names are not shared with other engines.</td></tr><tr><td>OpenCode</td><td>Uses local OpenCode model configuration through opencode acp and does not import keys from model management.</td></tr><tr><td>DSH</td><td>Uses its own profile and environment credentials. A model change applies to the next new session; the current turn keeps the old model and is not forcibly interrupted.</td></tr><tr><td>Pi Durable</td><td>The event-sourcing engine is integrated but its runtime comes from the global package; it has no separate CLI login flow, and models still come from model management.</td></tr></tbody></table></div>
<pre><code class="language-text">Reply only “Connection works” and state any model identifier you can confirm.
Do not read or write project files or run commands.</code></pre>
<p>A model's self-reported identifier is not proof of server configuration. Also inspect the interface and actual request result. For authentication failures, check provider, protocol, endpoint, and CLI login rather than changing project directories.</p>
<h2 id="engine-import-conversations">Import conversations from other engines</h2>
<p>Open the engine dropdown from the arrow beside New conversation in the left sidebar; <strong>Import conversations</strong> at the bottom (below New custom CLI) imports local transcripts from other engines into keel. Choose a scan scope first: the current project or all projects.</p>
<ol><li>After the scan, review each candidate's project, message count, and status. <strong>New</strong> can be created; <strong>Updated</strong> means the engine-side transcript is newer than the imported copy, so importing overwrites the body while keeping the title and pin; <strong>Up to date</strong> cannot be selected.</li><li>Select only what you need, confirm the selected count at the bottom, then import.</li><li>The left sidebar history refreshes afterward. Reopened conversations continue with that engine's own resume parameters.</li></ol>
<p>Local transcripts from Claude, Codex, agy, OpenCode, and DSH can be imported. Pi and Pi Durable sessions are already read and managed by keel itself, so they do not appear as candidates. Imports are stored under the project directory recorded in the transcript, not the currently open project; tool output is truncated and the body is rebuilt from messages.</p>
<h2 id="presets-import-export">Save and apply settings presets</h2>
<p><strong>Settings → Presets</strong> is shown only for the pi engine and disappears on other engines. It saves the current settings as a preset and supports apply, import, and export for existing presets.</p>
<p>Import from pasted content, JSON, or a URL: preview fields, select those to include, choose a name, and save, optionally applying immediately. A matching name overwrites that preset; omitted settings retain their current values. Applying during streaming may be deferred. Plugin dependencies require a separate install action and do not execute automatically on import. Review the source and changes before applying.</p>
<p>Settings presets, Agent tool presets, and permission profiles are different concepts. Settings presets are the whole bundle on this page. Agent tool presets appear in the engine/permission strip above the composer; Pi and DSH lock them after the first message, so a blank conversation is required to change them, and non-standard pi tool presets also filter plugin tools. Check this when tools disappear.</p>
<h2 id="community-presets-hub">Review community configuration before reuse</h2>
<p>On the pi engine's preset page, the preset share window has export, import, and <strong>browse</strong> tabs. Browsing reads <code>index.json</code> from the preset repository <code>xing-shuyin/pi-web-ui-presets</code> by default; deployers can point <code>KEEL_PRESET_CATALOG_URL</code> elsewhere or disable it. Review API configuration, prompts, and project-specific content before exporting.</p>
<p>Sharing creates a public Issue directly through the GitHub CLI (<code>gh</code>) or an API token, and falls back to opening the Issue form in a browser when neither works. Submitting publishes immediately rather than preparing a draft, so submit only when you intend to publish.</p>
<ul><li><strong>Model unchanged after saving:</strong> check engine, selected model, and whether streaming is still active.</li><li><strong>Plugin missing after import:</strong> check dependency installation, enablement, and tool-preset filtering.</li><li><strong>Web login works but CLI fails:</strong> check the CLI login and environment on the actual execution host.</li></ul>
<p>Next, configure <a href="#mcp-and-browser">MCP &amp; Browser</a> or <a href="#plugins-marketplace">plugins</a>, verifying each required capability.</p>
`,
};
