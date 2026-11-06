/** Subagents & Delegation */
export const ch11 = {
  id: "subagents-and-delegation",
  group: "agent-modes",
  badge: "Chapter 11",
  icon: "🤖",
  navTitle: "子代理与委派",
  navTitleEn: "Subagents & Delegation",
  title: "子代理与委派",
  titleEn: "Subagents & Delegation",
  summary: "拆分并行任务，明确文件范围、认领提示与交接内容。",
  summaryEn:
    "Split parallel work and define file scope, advisory claims, and handoff content.",
  contentZh: `
<h2 id="what-are-subagents">把独立任务交给子代理</h2>
<p>子代理适合分担只读调查、独立文件修改和复核。标准 pi 提供 <code>conversation</code> 工具，<code>subagent</code> 是兼容入口；其他引擎应先检查能力。在<strong>设置 → 子代理模板</strong>查看模板、模型和安全模式，启用需要的模板，派生后从左栏运行列表查看状态。</p>
<ol><li>先让主代理列出可用模板，再选择适合任务的模板。</li><li>限定目标、文件范围、交付证据与禁止事项，再派生任务。</li><li>主代理继续无依赖工作，通过 wait_all / get_result 等待和取回结果；需要纠偏用 steer，需要中止用 stop。</li><li>核验文件差异、证据与检查输出后整合，不把子代理“已完成”的说明直接当作验收。</li></ol>
<pre><code class="language-text">先列出可用模板，再派一个只读探索子代理检查登录失败的触发条件。
范围仅限认证相关代码，返回文件位置、调用链和复现条件，不编辑文件。
主代理同时整理复现步骤，等子代理完成后核对证据再提出修复方案。</code></pre>
<h2 id="six-section-delegation">写清派发任务的每一项约束</h2>
<p><code>conversation(action: spawn)</code> 的必填项是 prompt，可选模板、模型与工作目录等。结构化 <code>delegate_task</code> 还要求 agent、task、expected_outcome、required_tools、must_do、must_not_do、context。required_tools 会解析为工具白名单，应写准确工具名，例如 read、grep、find。</p>
<div class="doc-table-wrap"><table><thead><tr><th>要写什么</th><th>例子</th></tr></thead><tbody><tr><td>任务与结果</td><td>定位空查询报错，交付路径、触发输入和调用链。</td></tr><tr><td>工具与必做</td><td>仅 read/grep/find；核对当前实现，不依赖旧文档猜测。</td></tr><tr><td>禁止与上下文</td><td>不修改文件、不安装依赖；附已有日志和复现步骤。</td></tr></tbody></table></div>
<p>结构化派发的 task 至少 20 字符、expected_outcome 至少 10 字符，其余约束不能为空；它不提供 spawn 的所有参数，不要向 delegate_task 传 isolation 或 cwd。</p>
<h2 id="claim-files-lock">并行改文件前先声明范围</h2>
<p>默认子代理共享当前目录。让每个写入者先调用 <code>claim_files(action: list)</code> 查已有声明，再 claim 自己负责的精确文件，确认无冲突后编辑，完成后 release。声明是协作提示，不会阻止其他工具写入，也不是目录递归锁或 glob。</p>
<p>路径必须在该对话的工作目录内。声明默认 30 分钟、运行结束释放；长任务应检查声明仍有效。发生冲突时先协调文件归属，不要覆盖彼此的未提交工作。</p>
<h2 id="delegate-mode">需要持续执行时选择审查者模式</h2>
<p>一次 spawn 适合边界明确的分工；审查者模式会把后续输入交给持久执行对话，详见<a href="#modes-guide">模式指南</a>。派发不会替你验证外部副作用或自动完成合并。</p>
<h2 id="handoff-and-templates">隔离、交接与完成</h2>
<p>确需独立工作树时，spawn 可选 <code>isolation: worktree</code>。它仅支持本地 Git，不支持 SSH 或父沙盒，从已提交 HEAD 创建，不包含主目录未提交内容；成果保留供审阅，不自动合并。</p>
<p>handoff 发送指定 payload，不搬运完整历史、文件或分支。交接要写已完成内容、文件、未解决点和下一步。子代理应使用 <code>conversation(action: complete, summary: ...)</code> 提交完成状态。</p>
<p><strong>找不到模板：</strong>检查是否启用与当前引擎是否支持。<strong>子代理看不到刚改的代码：</strong>确认是否在从 HEAD 创建的 worktree。下一步学习<a href="#modes-guide">计划与目标审查</a>。</p>
`,
  contentEn: `
<h2 id="what-are-subagents">Delegate independent tasks</h2>
<p>Subagents help with read-only investigation, independent file changes, and review. Standard pi provides <code>conversation</code>, with <code>subagent</code> as a compatibility entry. Check capabilities for other engines. Under <strong>Settings → Subagent templates</strong>, inspect templates, models, and safety modes, enable the templates you need, then track spawned work in the left-hand run list.</p>
<ol><li>Ask the parent to list available templates and select one suited to the work.</li><li>Specify the goal, file scope, required evidence, and prohibited actions before spawning.</li><li>Continue independent work in the parent. Use wait_all / get_result to wait and retrieve results, steer to redirect, and stop to interrupt.</li><li>Verify diffs, evidence, and check output before integration. A subagent's completion report is not acceptance by itself.</li></ol>
<pre><code class="language-text">List available templates, then spawn a read-only exploration agent to investigate login failure triggers.
Limit scope to authentication code. Return file locations, call flow, and reproduction conditions. Do not edit files.
The parent should organize reproduction steps in parallel, then verify the findings before proposing a fix.</code></pre>
<h2 id="six-section-delegation">Specify each delegation constraint</h2>
<p><code>conversation(action: spawn)</code> requires prompt and optionally accepts template, model, working directory, and other options. Structured <code>delegate_task</code> requires agent, task, expected_outcome, required_tools, must_do, must_not_do, and context. required_tools becomes a tool allowlist; use exact names such as read, grep, and find.</p>
<div class="doc-table-wrap"><table><thead><tr><th>What to specify</th><th>Example</th></tr></thead><tbody><tr><td>Task and result</td><td>Locate the empty-query error; return paths, triggering input, and call flow.</td></tr><tr><td>Tools and requirements</td><td>Only read/grep/find; verify current code rather than guessing from old documentation.</td></tr><tr><td>Prohibitions and context</td><td>No edits or dependency installation; include existing logs and reproduction steps.</td></tr></tbody></table></div>
<p>Structured delegation requires at least 20 characters for task, 10 for expected_outcome, and nonempty remaining constraints. It does not accept every spawn option; do not pass isolation or cwd to delegate_task.</p>
<h2 id="claim-files-lock">Declare file scope before parallel editing</h2>
<p>Subagents share the current directory by default. Each writer should call <code>claim_files(action: list)</code>, claim exact files, confirm there is no conflict, edit, and release afterward. Claims are advisory: they do not block writes, recursively lock directories, or accept globs as file coverage.</p>
<p>Paths must remain within the calling conversation's working directory. Claims default to 30 minutes and release when the run ends; check validity during long tasks. Resolve ownership conflicts before editing rather than overwriting another run's uncommitted work.</p>
<h2 id="delegate-mode">Use reviewer mode for continuing execution</h2>
<p>A one-off spawn suits bounded work. Reviewer mode forwards subsequent requests to a persistent execution conversation; see <a href="#modes-guide">Modes Guide</a>. Delegation does not verify external effects or automatically merge changes.</p>
<h2 id="handoff-and-templates">Isolation, handoff, and completion</h2>
<p>For a separate Git working tree, spawn with <code>isolation: worktree</code>. This supports local Git only, not SSH or a sandboxed parent. It starts from committed HEAD and excludes uncommitted changes in the main directory. Changes remain for review rather than merging automatically.</p>
<p>handoff sends the specified payload, not complete history, files, or branches. Include completed work, files, open issues, and next steps. A subagent should submit completion with <code>conversation(action: complete, summary: ...)</code>.</p>
<p><strong>Missing template:</strong> check enablement and engine support. <strong>Missing recent code:</strong> check whether the agent uses a worktree created from HEAD. Next, explore <a href="#modes-guide">planning and goal review</a>.</p>
`,
};
