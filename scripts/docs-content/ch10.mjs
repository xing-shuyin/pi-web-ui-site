/** Commands & References */
export const ch10 = {
  id: "commands-and-shortcuts",
  group: "workspace",
  badge: "Chapter 10",
  icon: "⌨️",
  navTitle: "命令与引用",
  navTitleEn: "Commands & References",
  title: "命令与引用",
  titleEn: "Commands & References",
  summary: "查阅共享快捷键与命令表，把上下文引用加入输入。",
  summaryEn:
    "Use the shared shortcut and command tables and add context references to your input.",
  contentZh: `
<h2 id="shortcuts-table">从常用动作开始记快捷键</h2>
<p>共享快捷键表用于查找当前产品定义的组合。先确认焦点位于对话区、输入框还是终端；同一按键在终端内可能交给 shell，浏览器和操作系统也可能先处理。</p>
<div data-dynamic-table="shortcuts"></div>
<ol><li>找出表中当前需要的动作，先在空闲会话试一次。</li><li>输入多行短文本，按输入设置中配置的发送与换行方式测试。</li><li>组合无效时先移出终端或编辑器再试；需要立即停止回复时使用可见的停止按钮。</li></ol>
<h2 id="slash-commands">用 / 找到当前会话支持的命令</h2>
<p>在输入框输入 <code>/</code>，从候选中选择命令，并按提示补齐参数。下表是共享命令索引；扩展、技能与模板可能增加候选，具体支持取决于当前引擎和已启用能力。</p>
<div data-dynamic-table="slash-commands"></div>
<p>例如输入 <code>/model</code> 查看模型切换入口，再从实际候选中选择；不要复制别人的提供商名称后假设本机已经配置认证。执行后检查当前模型显示，确认切换是否成功。</p>
<h2 id="at-mentions">用 @ 提供明确上下文</h2>
<p>输入 <code>@</code>，选择候选中的文件或其他可用来源。选中后核对项目路径及引用内容，再写任务；候选随项目、连接与开关变化。页面操作还需要对应浏览器连接及授权。</p>
<pre><code class="language-text">请基于刚引用的配置文件，解释开发服务如何选择端口。
列出配置优先级和对应代码位置；先只读，不修改配置。</code></pre>
<h2 id="quick-prompt-chips">把重复要求存成快捷短语</h2>
<p>通过快捷短语入口复用“检查差异”“解释报错”等常用要求。先用一条简短、无项目专有路径的文本试用，再按当前入口的填入或发送行为调整。需要组合多项要求时，先在输入框整理完整指令。</p>
<pre><code class="language-text">检查当前变更，按严重程度列出可复现问题，附文件位置与触发条件。
没有发现问题时说明检查范围和仍未验证的部分。</code></pre>
<h2 id="commands-input-completion">输入补全：停顿后给出续写建议</h2>
<p>在<strong>设置 → 快捷短语与补全</strong>里启用「输入自动补全」（默认开启）。它需要可用的补全模型：可以单独指定一个响应快的轻量模型，留空则跟随当前对话模型；一个服务商或模型都没配好时不会出现建议，输入框附近只会短暂显示失败提示。</p>
<ol><li>写够「最小触发字数」（0–20，默认 2），把光标停在末尾并稍作停顿，半透明幽灵文字出现。</li><li><code>Tab</code> 采纳整段，<code>Alt+→</code> 按词采纳，<code>Esc</code> 关闭；「采纳后自动继续补全」默认关闭。</li><li>把建议当草稿：发送前自己读一遍，尤其是路径、命令和数字。</li></ol>
<p>「对话上下文依据」决定补全参考多少历史：最近几轮（推荐）、仅最后一条助手回复，或完全不使用对话上下文；「包含工作区与附件」会把当前项目路径与附件名作为背景。自定义提示词与常驻参考资料用来固定风格或术语，留空恢复默认。命令菜单展开或输入法正在组字时不会触发补全。</p>
<p>补全的请求范围值得留意：它会把当前输入、按上述设置挑选的历史片段与工作区信息发给你选定的模型，所以收紧上下文范围也能减少外发内容。可用技能与 <code>/</code> 命令候选由已启用的能力决定，见<a href="#skills-and-tool-visibility">技能、提示词文件与工具可见性</a>；随手问与安静模式是另外两条输入路径，见<a href="#quick-ask-and-quiet-mode">随手问与安静模式</a>。</p>
<p><strong>找不到命令：</strong>检查候选、引擎和扩展状态。<strong>@ 没有目标文件：</strong>核对当前根目录，或在正文给出准确路径。下一步可查看<a href="#tools-and-markers">工具参考</a>，理解命令背后可执行的操作。</p>
`,
  contentEn: `
<h2 id="shortcuts-table">Learn shortcuts through common actions</h2>
<p>The shared table lists product-defined shortcuts. Check whether focus is in chat, the input, or a terminal: terminals may pass keys to the shell, while the browser or operating system may intercept them first.</p>
<div data-dynamic-table="shortcuts"></div>
<ol><li>Find the action you need and try it in an idle conversation.</li><li>Type a short multiline message and test the send/newline behavior configured in input settings.</li><li>If a combination fails, move focus out of the terminal or editor and try again. Use the visible stop button when you need to stop a reply immediately.</li></ol>
<h2 id="slash-commands">Use / to discover commands for this conversation</h2>
<p>Type <code>/</code>, choose a candidate, and supply any prompted arguments. The table is a shared command index. Extensions, skills, and templates may add candidates; support depends on the current engine and enabled capabilities.</p>
<div data-dynamic-table="slash-commands"></div>
<p>For example, type <code>/model</code> to find model switching, then choose an actual candidate. Copying another user's provider name does not configure local authentication. Check the current-model display after execution to confirm the switch.</p>
<h2 id="at-mentions">Use @ to provide specific context</h2>
<p>Type <code>@</code> and choose a file or another available source. Verify the project path and selected content before adding the task. Candidates depend on the project, connections, and settings. Page operations also require the corresponding browser connection and authorization.</p>
<pre><code class="language-text">Using the configuration file just referenced, explain how the development server chooses its port.
List configuration precedence and the relevant code locations. Read only; do not edit settings yet.</code></pre>
<h2 id="quick-prompt-chips">Reuse recurring requirements with prompt chips</h2>
<p>Use quick prompts for recurring requests such as reviewing a diff or explaining an error. Start with a short phrase without project-specific paths and check whether the current control inserts or sends it. Compose combined requirements fully in the input before submitting.</p>
<pre><code class="language-text">Review the current changes for reproducible problems in severity order, with file locations and triggering conditions.
If none are found, state the review scope and what remains unverified.</code></pre>
<h2 id="commands-input-completion">Input completion: suggestions after a pause</h2>
<p>Enable input auto-completion under <strong>Settings → Quick phrases &amp; completion</strong> (on by default). It needs a usable completion model: pick a fast, lightweight model, or leave it empty to follow the current conversation model. With no provider or model configured, no suggestion appears and the input briefly reports the failure.</p>
<ol><li>Type at least the minimum trigger length (0–20, default 2), keep the caret at the end, and pause; ghost text appears.</li><li>Press <code>Tab</code> to accept the whole suggestion, <code>Alt+→</code> for the next word, or <code>Esc</code> to dismiss. Auto-continue after accepting is off by default.</li><li>Treat suggestions as a draft: reread paths, commands, and numbers before sending.</li></ol>
<p>Conversation context controls how much history completion sees: recent turns (recommended), the last assistant reply only, or none. Include workspace and attachments adds the current project path and attachment names as background. Custom prompt and reference content pin style or terminology; clearing them restores the default. Completion does not trigger while the command menu is open or during IME composition.</p>
<p>Scope matters: completion sends the current input, the history selected above, and workspace details to the chosen model, so narrowing the context also reduces what leaves your machine. Available skills and <code>/</code> command candidates depend on enabled capabilities; see <a href="#skills-and-tool-visibility">Skills, Prompt Files &amp; Tool Visibility</a>. Quick Ask and quiet mode are separate input paths; see <a href="#quick-ask-and-quiet-mode">Quick Ask &amp; Quiet Mode</a>.</p>
<p><strong>Missing command:</strong> check candidates, engine, and extension state. <strong>Missing file under @:</strong> verify the current root or provide an accurate path in the message. Next, see <a href="#tools-and-markers">Tools Reference</a> to understand the operations behind those commands.</p>
`,
};
