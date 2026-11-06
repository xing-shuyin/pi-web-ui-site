/** Tools & Markers */
export const ch13 = {
  id: "tools-and-markers",
  group: "agent-modes",
  badge: "Chapter 13",
  icon: "🧰",
  navTitle: "工具与标记",
  navTitleEn: "Tools & Markers",
  title: "工具与标记",
  titleEn: "Tools & Markers",
  summary: "查阅共享工具目录，区分文件编辑、按需加载与回复标记。",
  summaryEn:
    "Consult the shared tool catalog and distinguish file editing, on-demand loading, and reply markers.",
  contentZh: `
<h2 id="how-ai-uses-tools">把要求变成可检查的操作</h2>
<p>工具让模型读取文件、修改代码、执行命令或访问已连接服务。可用集合取决于引擎、Agent 工具预设、开关、插件和模式。展开对话中的工具卡，检查输入路径、命令与结果；仅有自然语言说明不能证明操作已执行。</p>
<pre><code class="language-text">先读取 README 和项目脚本，找到启动命令，不修改文件。
说明依据的文件位置；命令失败时保留错误输出，不把未执行的步骤写成已完成。</code></pre>
<h2 id="core-tools-overview">按动作查工具</h2>
<p>标准 pi 的核心文件工具是 <code>read</code>、<code>edit</code>、<code>write</code>，命令工具是 <code>bash</code>。读取大文件需分段；精确修改要匹配当前原文；新建或完整重写使用 write。下表由共享目录生成，用于查找工具说明与参数，不能当作每个引擎都具备这些工具的保证。</p>
<div data-dynamic-table="tools-catalog"></div>
<h2 id="lazy-loading-architecture">找不到工具时先核对可用性</h2>
<p>启用按需加载后，核心工具始终可用，其他工具需要模型先通过 <code>load_tools</code> 加载对应名称。加载不会安装程序、配置服务或授予权限，也不能绕过只读模式与审批。模型应先读取当前 schema，再调用，避免猜测旧参数。</p>
<p>如果工具不存在，依次检查当前引擎、工具预设、功能开关和插件或服务连接。工具已调用但失败，应按返回错误检查路径、依赖与认证；不要靠反复重试掩盖缺失条件。</p>
<h2 id="inline-markers">回复标记会更新界面</h2>
<p>启用对应标记时，模型回复中的标记会被执行并从正文移除。它们可重命名当前对话、生成建议按钮或显示通知；不适合代替文件修改、命令执行或审批。</p>
<div class="doc-table-wrap"><table><thead><tr><th>标记示例</th><th>结果</th></tr></thead><tbody><tr><td><code>&#91;&#91;conv:rename:检查登录流程&#93;&#93;</code></td><td>修改当前对话标题。</td></tr><tr><td><code>&#91;&#91;action:suggest:检查差异&#93;&#93;</code></td><td>生成一个建议操作按钮；多个按钮各写一条标记。</td></tr><tr><td><code>&#91;&#91;notify:info:检查已结束&#93;&#93;</code></td><td>浮动通知；级别为 info、warning 或 error。</td></tr></tbody></table></div>
<p><strong>标记没反应：</strong>检查对应开关和语法；标记出现在示例代码里不等于已经执行。下一步可了解<a href="#approval-and-security">审批规则</a>与<a href="#mcp-and-browser">外部服务和浏览器工具</a>。</p>
`,
  contentEn: `
<h2 id="how-ai-uses-tools">Turn requests into inspectable operations</h2>
<p>Tools let the model read files, edit code, run commands, and access connected services. Availability depends on engine, agent tool preset, settings, plugins, and mode. Expand tool cards to check paths, commands, and results. A natural-language report alone does not prove an operation ran.</p>
<pre><code class="language-text">Read the README and project scripts to find the startup command. Do not edit files.
Cite source locations. Preserve error output on failure and do not report unexecuted steps as complete.</code></pre>
<h2 id="core-tools-overview">Find tools by operation</h2>
<p>Standard pi provides <code>read</code>, <code>edit</code>, and <code>write</code> for files and <code>bash</code> for commands. Read large files in sections, match current text for precise edits, and use write for new files or complete rewrites. The shared catalog below is a reference for descriptions and parameters, not a guarantee of availability in every engine.</p>
<div data-dynamic-table="tools-catalog"></div>
<h2 id="lazy-loading-architecture">Check availability before troubleshooting a missing tool</h2>
<p>With on-demand loading enabled, core tools stay active; the model loads other tools by name with <code>load_tools</code>. Loading does not install programs, configure services, grant permissions, or bypass read-only mode and approvals. The model should inspect the current schema before calling rather than guessing old arguments.</p>
<p>If a tool is missing, check the engine, tool preset, feature setting, and plugin or service connection. If a call fails, use the returned error to inspect paths, dependencies, and authentication instead of repeatedly retrying missing prerequisites.</p>
<h2 id="inline-markers">Reply markers update the interface</h2>
<p>When enabled, supported markers in model replies are executed and removed from the displayed body. They can rename the current conversation, create suggestion buttons, or show notifications. They do not replace file edits, command execution, or approvals.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Example</th><th>Result</th></tr></thead><tbody><tr><td><code>&#91;&#91;conv:rename:Review login flow&#93;&#93;</code></td><td>Rename the current conversation.</td></tr><tr><td><code>&#91;&#91;action:suggest:Review diff&#93;&#93;</code></td><td>Create one suggestion button; use separate markers for additional buttons.</td></tr><tr><td><code>&#91;&#91;notify:info:Review finished&#93;&#93;</code></td><td>Show a toast. Levels are info, warning, and error.</td></tr></tbody></table></div>
<p><strong>No marker effect:</strong> check its setting and syntax. A marker shown in example code does not mean it executed. Next, explore <a href="#approval-and-security">approval rules</a> and <a href="#mcp-and-browser">external services and browser tools</a>.</p>
`,
};
