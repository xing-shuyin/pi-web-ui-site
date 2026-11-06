export const ch17 = {
  id: "dual-engines-and-presets",
  group: "extensibility",
  badge: "Guide",
  icon: "🔄",
  navTitle: "引擎、登录与预设",
  navTitleEn: "Engines, Login & Presets",
  title: "引擎、登录与预设",
  titleEn: "Engines, Login & Presets",
  summary: "按能力选择引擎，完成提供商登录，并导入或分享设置预设。",
  summaryEn:
    "Choose an engine by capability, sign in to providers, and import or share settings presets.",
  contentZh: `
<h2 id="dual-engines-comparison">分别选择引擎、模型与工具范围</h2>
<p>引擎负责执行协议与工具，模型负责生成回复，预设复用一组设置。它们不是同一个开关。打开<strong>设置 → 模型与服务商</strong>，查看 pi、dsh、claude、codex、durable 引擎卡片；非 pi 引擎先检测并安装对应运行环境。</p>
<p>切换引擎会解绑当前连接并附接目标引擎，不迁移旧对话。旧引擎任务可继续在后台运行；切换失败会回滚。各引擎的子代理、SSH、计划与审批能力不同，不要只按模型名称判断工具可用性。</p>
<ol><li>先选执行引擎，确认运行环境可用。</li><li>打开模型管理，为目标模型配置正确的提供商与认证。</li><li>在空白对话测试一条文本问题，再测试任务所需工具。</li></ol>
<h2 id="oauth-one-click-login">配置认证并验证一次真实回复</h2>
<p>从<strong>设置 → 模型与服务商 → 打开模型管理</strong>进入。内置提供商添加或激活 API key；自定义提供商填写 Base URL、API 协议和模型，按需获取列表或测试后保存。这里的测试探测模型列表，不等于已经验证推理请求；保存后仍要发一次简单问题。</p>
<div class="doc-table-wrap"><table><thead><tr><th>来源</th><th>认证要点</th></tr></thead><tbody><tr><td>网页 OAuth</td><td>只对当前 runtime 声明支持的提供商显示；没有对应 ModelRuntime 的引擎不能使用同样流程。</td></tr><tr><td>Claude 聊天引擎</td><td>官方模型沿用 CLI 环境与登录；自定义 Anthropic 协议模型才注入所配置端点和 key。</td></tr><tr><td>Codex 聊天引擎</td><td>聊天驱动使用本机 CLI 登录与配置，不把模型管理页的 key 自动注入。</td></tr><tr><td>DSH</td><td>换模型会重启 runtime，可能中止该客户端正在进行的运行；先处理当前任务。</td></tr></tbody></table></div>
<pre><code class="language-text">只回复“连接成功”，并说明当前可确认的模型标识。
不要读写项目文件或运行命令。</code></pre>
<p>模型自报标识不是服务端配置证明；同时核对界面显示和实际请求结果。认证错误先检查提供商、协议、端点与 CLI 登录，不要靠更换项目目录排查。</p>
<p>使用<a href="#native-cli-workbench">原生 CLI 工作台</a>时，在<strong>CLI 启动模型</strong>中单独选择是否继承模型，默认关闭。Claude Code / Codex 可按兼容协议使用当前模型的 API 连接，Pi / Antigravity 的认证仍沿用 CLI 配置；网页登录的订阅 OAuth 不转换为 CLI API key。SSH 启动还需检查远端 CLI 环境及模型端点可达性。</p>
<h2 id="presets-import-export">保存与应用设置预设</h2>
<p>Pi 的<strong>设置 → 预设</strong>可保存当前设置、应用、导入和导出。导入支持粘贴、JSON 文件或 URL：先预览字段，勾选需要的项目并命名，再保存，可另选立即应用。</p>
<p>同名导入会覆盖对应预设；未包含的设置字段保留当前值。流式运行中的 runtime 应用可能延后。插件依赖需要另外点击安装，不会随导入自动执行；先阅读来源与改动再应用。</p>
<p>设置预设、Agent 工具预设和权限档是不同概念。Pi / DSH 的 Agent 预设在首轮后锁定，需要空白对话才能切换；Pi 非 standard 工具预设还会过滤插件工具。工具突然缺失时先检查这里。</p>
<h2 id="community-presets-hub">复用社区配置前先审阅</h2>
<p>通过预设入口浏览社区或导出分享。导出前检查 API 配置、提示词与项目专有内容。社区分享入口可能直接通过 GitHub CLI / API 创建公开 Issue，不是只准备草稿；确定要公开时再提交。</p>
<ul><li><strong>保存后模型没变：</strong>检查当前引擎、选中模型和运行是否仍在流式处理中。</li><li><strong>导入后插件不可用：</strong>检查依赖是否已安装、启用，以及工具预设是否过滤。</li><li><strong>网页登录成功但 CLI 失败：</strong>核对实际运行主机上的 CLI 登录与环境。</li></ul>
<p>接下来可配置<a href="#mcp-and-browser">MCP 与浏览器</a>或<a href="#plugins-marketplace">插件</a>，逐项验证所需能力。</p>
`,
  contentEn: `
<h2 id="dual-engines-comparison">Choose engine, model, and tool scope separately</h2>
<p>An engine provides execution protocol and tools; a model generates replies; a preset reuses settings. These are separate choices. Open <strong>Settings → Models &amp; providers</strong> to inspect pi, dsh, claude, codex, and durable cards. Detect and install the required runtime before using a non-pi engine.</p>
<p>Switching detaches the current connection and attaches the target engine without migrating old conversations. Old-engine tasks can continue in the background; a failed switch rolls back. Subagents, SSH, planning, and approvals vary by engine, so a model name alone does not establish tool availability.</p>
<ol><li>Select the execution engine and verify its runtime.</li><li>Configure the target model's provider and authentication in model management.</li><li>Test a simple text question in a blank conversation, then the tools required by your task.</li></ol>
<h2 id="oauth-one-click-login">Configure authentication and verify an actual reply</h2>
<p>Open <strong>Settings → Models &amp; providers → Open model management</strong>. Add or activate an API key for a built-in provider. For a custom provider, enter Base URL, API protocol, and model, fetch the list or test as needed, then save. The test probes model listing rather than completing an inference request; send a simple question afterward.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Source</th><th>Authentication details</th></tr></thead><tbody><tr><td>Web OAuth</td><td>Only providers declared by the current runtime support it. Engines without the corresponding ModelRuntime cannot use the same flow.</td></tr><tr><td>Claude chat engine</td><td>Official models use the CLI environment and login. Configured endpoint and key are injected only for custom Anthropic-protocol models.</td></tr><tr><td>Codex chat engine</td><td>The chat driver uses local CLI login and configuration rather than automatically injecting keys from model management.</td></tr><tr><td>DSH</td><td>Changing models restarts its runtime and can abort active runs for that client; handle existing work first.</td></tr></tbody></table></div>
<pre><code class="language-text">Reply only “Connection works” and state any model identifier you can confirm.
Do not read or write project files or run commands.</code></pre>
<p>A model's self-reported identifier is not proof of server configuration. Also inspect the interface and actual request result. For authentication failures, check provider, protocol, endpoint, and CLI login rather than changing project directories.</p>
<p>For the <a href="#native-cli-workbench">native CLI workbench</a>, configure inheritance separately under <strong>CLI startup model</strong>; it is off by default. Claude Code / Codex can use the current model's API connection with a compatible protocol, while Pi / Antigravity retain their CLI authentication. Web subscription OAuth is not converted into a CLI API key. SSH launches also require a working remote CLI environment and a model endpoint reachable from that host.</p>
<h2 id="presets-import-export">Save and apply settings presets</h2>
<p>Pi's <strong>Settings → Presets</strong> saves current settings and supports apply, import, and export. Import from pasted content, JSON, or a URL: preview fields, select those to include, choose a name, and save, optionally applying immediately.</p>
<p>A matching name overwrites that preset. Omitted settings retain their current values. Runtime application may be deferred during streaming. Plugin dependencies require a separate install action and do not execute automatically on import. Review the source and changes before applying.</p>
<p>Settings presets, Agent tool presets, and permission profiles are different concepts. Pi / DSH Agent presets lock after the first turn and require a blank conversation to change. Non-standard Pi tool presets also filter plugin tools. Check this if tools disappear.</p>
<h2 id="community-presets-hub">Review community configuration before reuse</h2>
<p>Browse community presets or export through the preset entry. Review API configuration, prompts, and project-specific content before export. Community sharing may directly create a public GitHub Issue through CLI / API rather than merely prepare a draft. Submit only when you intend to publish.</p>
<ul><li><strong>Model unchanged after saving:</strong> check engine, selected model, and whether streaming is still active.</li><li><strong>Plugin missing after import:</strong> check dependency installation, enablement, and tool-preset filtering.</li><li><strong>Web login works but CLI fails:</strong> check the CLI login and environment on the actual execution host.</li></ul>
<p>Next, configure <a href="#mcp-and-browser">MCP &amp; Browser</a> or <a href="#plugins-marketplace">plugins</a>, verifying each required capability.</p>
`,
};
