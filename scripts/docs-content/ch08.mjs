/** Terminal & Commands */
export const ch08 = {
  id: "terminal-and-bash",
  group: "workspace",
  badge: "Chapter 08",
  icon: "🖥️",
  navTitle: "终端与命令",
  navTitleEn: "Terminal & Commands",
  title: "终端与命令",
  titleEn: "Terminal & Commands",
  summary: "在终端中运行命令，理解持久会话、交互输入与权限边界。",
  summaryEn:
    "Run commands in terminals and understand persistent sessions, interactive input, and permissions.",
  contentZh: `
<h2 id="real-pty-experience">在终端中验证命令</h2>
<p>打开终端视图，用加号新建终端。这里运行的是服务端或当前 SSH 项目的 shell，可以输入命令、读取输出并处理交互。先确认目录，再启动项目；浏览器断开不等于命令被撤销。</p>
<pre><code class="language-bash">pwd
git status --short</code></pre>
<p>示例适用于支持这些命令的 shell；Windows 的目录检查可用 <code>Get-Location</code>。用户终端属于当前客户端会话，在该客户端的不同对话间可见；AI 终端则属于对应对话。</p>
<h3 id="term-dock-and-tabs">终端停靠与标签</h3>
<p>终端面板可以停靠在底部、左侧或右侧：用面板上的三个位置按钮切换，或拖动移动手柄，按指针位置预览目标位置、松手才提交。手机端固定为底部抽屉，桌面偏好会保留。面板收起不会杀掉进程，PTY 仍在服务端继续运行。</p>
<p>底部面板是一个标签容器，终端只是其中一个标签，插件也可注册自己的底部标签。终端多于一个时出现标签栏：拖动标签可调整显示顺序（只改当前浏览器的展示顺序，不改 PTY 归属），<code>Ctrl/Cmd+PageUp/PageDown</code> 循环切换。活动终端运行中时，<code>Ctrl/Cmd+W</code> 会先弹出确认再关闭；标签上的 ✕ 直接结束该终端进程，而面板头部的 ✕ 只收起面板。标签顺序与停靠位置保存在当前浏览器的 localStorage，不跨设备同步。</p>
<h2 id="native-cli-workbench">使用原生 CLI 工作台</h2>
<p>原生 CLI 工作台只在 pi 宿主工作区（标准 Pi 聊天引擎）里可用：先把聊天引擎切到 Pi 并启用终端功能，再从左侧顶部加号菜单选择<strong>新建自定义 CLI</strong>，或用「新建对话」右侧箭头打开引擎下拉、直接点某个引擎的 CLI 药丸。可启动 Pi、Claude Code、Codex、Antigravity（agy）、OpenCode、DSH 的原生 CLI；Pi Durable 没有 CLI，选项禁用。DSH 的原生 CLI 使用 <code>@deepseek-ai/dsh</code> 提供的 <code>dsh</code>，不需要额外 TUI 包。也可配置自定义可执行文件，参数每行一个。它作为独立对话显示，直接在内嵌终端里输入，保留程序自身的登录、工作区信任和权限提示。</p>
<p>在<strong>设置 → 模型与服务商 → CLI 启动模型</strong>按程序选择是否继承当前模型：Claude Code 与 Codex 默认继承当前模型，Pi、agy 与 OpenCode 默认关闭、需要手动开启，DSH 没有模型参数继承。继承在创建时捕获，现有 CLI 不随之后的模型切换改变。Claude Code / Codex 可使用协议匹配的 API 连接，分别要求 Anthropic Messages 和 Responses；Pi / agy / OpenCode 仅继承模型参数，认证与端点仍用 CLI 自身配置。订阅 OAuth 不会转换成 API key。各引擎的接入前提见<a href="#dual-engines-and-presets">引擎、登录与预设</a>。</p>
<p>从右栏附加文件、图片、页面或其他引用后，内容只粘贴到终端，按 Enter 前先核对。SSH 下，上传文件和物化引用通过 SFTP 暂存到远端后传入路径，不会递归上传本机目录；图片能否读取取决于 CLI。连接步骤见<a href="#ssh-native-cli">SSH 原生 CLI</a>。</p>
<p>原进程仍在时，切换对话或刷新可重新附接终端。关闭对话会释放关联进程；从历史重新打开会启动新进程，不恢复原进程和旧终端输出，续聊使用 CLI 自身支持的恢复参数。</p>
<h2 id="ai-bash-takeover">让 AI 使用可见终端</h2>
<p>在<strong>设置 → 工具 → 终端接管</strong>启用 bash 接管；需要发送按键或读取终端时，还要启用独立的 <code>terminal</code> 工具。关闭接管时，bash 使用原生执行，<code>persist</code> 无效。</p>
<p>接管开启后，非 Windows 服务端的 <code>persist: true</code> 复用 <code>ai-bash</code>，省略或 false 使用一次性终端。Windows 服务端只有显式 true 走 PTY，其余使用原生执行；SSH 项目也按服务端平台判断。远端终端使用 SSH 登录 shell，不保证一定是 bash。</p>
<pre><code class="language-text">先确认当前目录。启用持久终端执行项目已有的开发命令，报告端口与最近输出。
若出现交互提示，使用 terminal 工具读取并按提示处理；不要重复启动第二个实例。</code></pre>
<h2 id="persist-shell-state">复用状态与判断命令完成</h2>
<p>在支持接管的路径上，<code>persist: true</code> 可保留 cd、环境变量和 shell 状态。省略时等同 false。持久终端忙时不能注入另一条 bash 命令，应通过 <code>terminal</code> 交互，或等待当前命令结束。</p>
<div class="doc-table-wrap"><table><thead><tr><th>操作</th><th>用途</th></tr></thead><tbody><tr><td><code>terminal(action: list/read)</code></td><td>查找终端并观察输出；read 可等待新输出。</td></tr><tr><td><code>terminal(action: input/key)</code></td><td>发送文本或按键，例如回应交互、发送 Ctrl+C。</td></tr><tr><td><code>terminal(action: wait)</code></td><td>等待有 bash 完成标记的命令；input/key 提交的交互应使用 read 观察。</td></tr><tr><td><code>terminal(action: create/close)</code></td><td>新建或关闭终端。</td></tr></tbody></table></div>
<p>工具返回“仍在运行”只表示本次观察已结束。持久终端的静默观察与前台等待都有时间窗口，不代表命令完成或进程被杀。显式 timeout 取消可能销毁 shell，不能承诺状态继续保留。</p>
<h2 id="terminal-tips">交互与故障处理</h2>
<ul><li><strong>等待输入：</strong>读取提示后发送 input 或 key，再读输出；不要把终端工具的协议名当 shell 命令。</li><li><strong>启动命令重复：</strong>先查端口、进程和已有终端，再决定停止或复用。</li><li><strong>权限或路径错误：</strong>核对服务账户、当前目录与 SSH 主机；终端不是操作系统沙箱。</li><li><strong>工具缺失：</strong>确认开关、当前引擎和模式；计划模式仅允许 terminal 的 list/read/wait。</li></ul>
<p>长时间服务的观察与清理见<a href="#bg-tasks-and-scheduler">后台任务与定时任务</a>；浏览器终端可用性与 AI 接管开关是不同配置。</p>
`,
  contentEn: `
<h2 id="real-pty-experience">Verify commands in a terminal</h2>
<p>Open the terminal view and create a terminal with the plus button. Its shell runs on the server or current SSH project. Enter commands, inspect output, and handle interactive prompts. Confirm the directory first; disconnecting the browser does not undo execution.</p>
<pre><code class="language-bash">pwd
git status --short</code></pre>
<p>Use a shell that supports these commands; Windows users can check the directory with <code>Get-Location</code>. User terminals belong to the current client session and appear across its conversations; AI terminals belong to their conversation.</p>
<h3 id="term-dock-and-tabs">Terminal docking and tabs</h3>
<p>Dock the terminal panel at the bottom, left, or right: use the three position buttons, or drag the move handle to preview a target side and commit the drop. Mobile always uses a bottom sheet while keeping the desktop preference. Hiding the panel does not kill the process; the PTY keeps running on the server.</p>
<p>The bottom panel is a tab container: the terminal is one tab, and plugins can register their own bottom tabs. With more than one terminal a tab bar appears; drag tabs to change display order (this only affects the current browser and does not change PTY ownership), and use <code>Ctrl/Cmd+PageUp/PageDown</code> to cycle. <code>Ctrl/Cmd+W</code> asks for confirmation before closing an active running terminal; the ✕ on a tab kills that terminal process directly, while the ✕ in the panel header only hides the panel. Tab order and dock position live in the current browser's localStorage and are not synced across devices.</p>
<h2 id="native-cli-workbench">Use the native CLI workbench</h2>
<p>The native CLI workbench is available only in the pi-hosted workspace (the standard Pi chat engine): switch the chat engine to Pi and enable the terminal feature, then choose <strong>New custom CLI</strong> from the top-left plus menu, or open the engine dropdown from the arrow beside New conversation and click an engine's CLI pill. It can launch the native CLIs of Pi, Claude Code, Codex, Antigravity (agy), OpenCode, and DSH; Pi Durable has no CLI and the option is disabled. DSH's native CLI uses the <code>dsh</code> command from <code>@deepseek-ai/dsh</code>; no extra TUI package is required. You can also configure a custom executable with one argument per line. It appears as an independent conversation. Enter text directly in the embedded terminal, retaining the program's login, workspace trust, and permission prompts.</p>
<p>Under <strong>Settings → Models &amp; providers → CLI startup model</strong>, choose model inheritance separately for each program: Claude Code and Codex inherit the current model by default, Pi, agy, and OpenCode are off by default and must be enabled, and DSH has no model-argument inheritance. Creation captures the selected model, and later model changes do not update existing CLIs. Claude Code / Codex can use the configured API connection when it supports their required protocol: Anthropic Messages for Claude Code, Responses for Codex. Pi / agy / OpenCode inherit model arguments only and retain their own authentication and endpoint configuration. Subscription OAuth is not converted into an API key. See <a href="#dual-engines-and-presets">Engines, Login &amp; Presets</a> for each engine's prerequisites.</p>
<p>Attach files, images, pages, or other references from the right sidebar. References are pasted into the terminal without submission; inspect them before pressing Enter. Over SSH, uploaded files and materialized references are staged remotely through SFTP and supplied as paths. Local directories are not uploaded recursively, and image support depends on the CLI. See <a href="#ssh-native-cli">SSH Native CLI</a> for connection steps.</p>
<p>While the original process is alive, switching conversations or refreshing can reattach its terminal. Closing the conversation releases the associated process. Reopening history starts a new process without restoring the old process or terminal output; use the CLI's own resume arguments to continue its conversation.</p>
<h2 id="ai-bash-takeover">Let AI use a visible terminal</h2>
<p>Enable bash takeover under <strong>Settings → Tools → Terminal takeover</strong>. Also enable the separate <code>terminal</code> tool for reading output or sending keys. With takeover disabled, bash uses native execution and ignores <code>persist</code>.</p>
<p>With takeover enabled on a non-Windows server, <code>persist: true</code> reuses <code>ai-bash</code>; false or omission uses a one-shot terminal. On a Windows server, only explicit true uses a PTY; other calls use native execution. SSH projects follow the server platform too. Remote terminals use the SSH login shell, which is not necessarily bash.</p>
<pre><code class="language-text">Confirm the current directory, then start the project's existing development command in a persistent terminal. Report its port and recent output.
For interactive prompts, read and respond using the terminal tool. Do not start a second instance.</code></pre>
<h2 id="persist-shell-state">Reuse state and identify completion</h2>
<p>On supported takeover paths, <code>persist: true</code> preserves directory changes, environment variables, and shell state. Omission means false. A busy persistent terminal rejects another bash injection; interact through <code>terminal</code> or wait for completion.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Operation</th><th>Purpose</th></tr></thead><tbody><tr><td><code>terminal(action: list/read)</code></td><td>Find terminals and inspect output; read can wait for additional output.</td></tr><tr><td><code>terminal(action: input/key)</code></td><td>Send text or keys, such as prompt responses or Ctrl+C.</td></tr><tr><td><code>terminal(action: wait)</code></td><td>Wait for a command carrying a bash completion marker. Use read for interactions submitted with input/key.</td></tr><tr><td><code>terminal(action: create/close)</code></td><td>Create or close a terminal.</td></tr></tbody></table></div>
<p>A “still running” result ends the observation window, not the command. Persistent-terminal silence windows and foreground waits do not imply completion or process termination. Explicit timeout cancellation may destroy the shell; state retention is not guaranteed.</p>
<h2 id="terminal-tips">Handle interaction and failures</h2>
<ul><li><strong>Waiting for input:</strong> read the prompt, send input or a key, then read again. Tool protocol names are not shell commands.</li><li><strong>Duplicate starts:</strong> inspect ports, processes, and existing terminals before stopping or reusing one.</li><li><strong>Permission or path error:</strong> verify the service account, directory, and SSH host. A terminal is not an operating-system sandbox.</li><li><strong>Missing tool:</strong> check settings, engine, and mode. Plan mode permits only terminal list/read/wait.</li></ul>
<p>See <a href="#bg-tasks-and-scheduler">Background Tasks &amp; Scheduling</a> for observing and cleaning up long-running services. Browser-terminal availability and AI takeover are separate settings.</p>
`,
};
