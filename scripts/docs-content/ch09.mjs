/** Git & Commits */
export const ch09 = {
  id: "git-scm-and-ai-commit",
  group: "workspace",
  badge: "Chapter 09",
  icon: "🌿",
  navTitle: "Git 与提交",
  navTitleEn: "Git & Commits",
  title: "Git 与提交",
  titleEn: "Git & Commits",
  summary: "查看工作区差异、准备暂存内容，并核对 AI 生成的提交说明。",
  summaryEn:
    "Inspect workspace changes, prepare staged content, and review AI-generated commit messages.",
  contentZh: `
<h2 id="git-scm-overview">先看清改动属于哪里</h2>
<p>打开分支图标的 Git / 源码管理面板，确认仓库和当前分支。选择变更文件查看工作区或暂存区差异。需要已初始化的 Git 仓库和可用 Git；SSH 项目使用远端 Git 与远端认证。</p>
<pre><code class="language-bash">git status --short
git branch --show-current</code></pre>
<p>只读查询通过本地或 SSH 命令读取状态；写操作会切到可见终端执行，便于查看实际命令与错误。浏览器终端被禁用时，Git 写操作也会被拒绝。</p>
<h2 id="visual-git-operations">提交一次范围明确的修改</h2>
<ol><li>逐文件检查差异；按需暂存文件，或在差异行悬停使用加号暂存、减号取消暂存。</li><li>确认暂存区只包含本次需要的内容，再填写提交说明并点击提交。普通提交执行 <code>git commit</code>。</li><li>“提交全部”会先执行 <code>git add -A</code>，包括新增、修改和删除；使用前检查整个工作区。</li><li>查看终端结果，提交后刷新状态，再决定是否推送。提交成功不代表已经推送。</li></ol>
<p>分支操作需先从下拉选择再点击切换。切远程分支失败后的回退可能进入 detached HEAD，完成后核对当前分支。Push/Pull 使用对应 Git 命令，不自动设置 upstream；认证、冲突或上游缺失应根据终端输出处理。</p>
<h2 id="ai-commit-generation">让 AI 起草，再人工核对</h2>
<p>具备对应能力且配置可用模型时，可从提交输入区生成说明。生成上下文优先关注暂存改动，但仍可能带入工作区差异；未跟踪文件只有名字，长补丁会截断。因此生成结果只能作为草稿。</p>
<pre><code class="language-text">根据本次暂存差异生成一行简洁提交说明，指出用户可见的行为变化。
不要声称未运行的测试已通过，也不要把未暂存改动描述成本次提交内容。</code></pre>
<p>生成后逐项核对暂存区，检查是否把无关文件或敏感配置带入。测试是否通过应查看实际执行结果。</p>
<h2 id="branch-and-history-quote">引用历史，定位问题</h2>
<p>历史视图展示有限的最近提交图，不能据此认定仓库没有更早历史。选中提交或差异后使用引用入口，把具体证据带到对话中。</p>
<pre><code class="language-text">基于引用的提交，解释配置加载顺序发生了什么变化。
只读比较修改前后代码，指出可能影响的调用方和验证方法，不切分支、不改文件。</code></pre>
<ul><li><strong>看不到 Git 状态：</strong>检查目录是否属于仓库以及 Git 是否可用。</li><li><strong>提交失败：</strong>查看终端中的身份、hook 或冲突提示，修复后先核对状态再重试。</li><li><strong>不能 push/pull：</strong>检查 detached HEAD、upstream 和远端认证。</li></ul>
<p>并行开发时结合<a href="#subagents-and-delegation">子代理与 worktree</a>分离改动，再审阅合并。</p>
`,
  contentEn: `
<h2 id="git-scm-overview">Identify the repository and changes</h2>
<p>Open Git / Source Control using the branch icon and verify the repository and current branch. Select changed files to inspect working-tree or staged diffs. Git must be available and the directory must belong to an initialized repository. SSH projects use remote Git and authentication.</p>
<pre><code class="language-bash">git status --short
git branch --show-current</code></pre>
<p>Read-only queries use local or SSH commands. Writes switch to a visible terminal so you can inspect commands and errors. Disabling browser terminals also blocks Git write operations.</p>
<h2 id="visual-git-operations">Commit a scoped change</h2>
<ol><li>Inspect each file. Stage files as needed, or hover over diff lines and use plus to stage and minus to unstage.</li><li>Verify that the index contains only intended changes, enter a message, and commit. A normal commit runs <code>git commit</code>.</li><li>“Commit all” first runs <code>git add -A</code>, including additions, edits, and deletions; inspect the entire working tree first.</li><li>Read the terminal result, refresh status, and decide whether to push. A successful commit does not imply a push.</li></ol>
<p>Select a branch in the dropdown and then click switch. A fallback after remote-branch checkout failure may leave detached HEAD; verify the branch afterward. Push/Pull use the corresponding Git commands without automatically setting upstream. Resolve authentication, conflicts, or missing upstream from terminal output.</p>
<h2 id="ai-commit-generation">Generate a draft and review it</h2>
<p>When the engine supports it and a model is configured, generate a message from the commit input. Context prioritizes staged changes but may include working-tree diffs. Untracked files contribute names only, and long patches are truncated. Treat the result as a draft.</p>
<pre><code class="language-text">Generate a concise one-line commit message from the staged diff, focusing on user-visible behavior.
Do not claim unrun tests passed or describe unstaged changes as part of this commit.</code></pre>
<p>Compare the draft with the index and check for unrelated files or sensitive configuration. Test success must come from actual execution results.</p>
<h2 id="branch-and-history-quote">Quote history to investigate</h2>
<p>The history view shows a limited recent commit graph, not the complete repository history. Select a commit or diff and use the quote action to bring specific evidence into chat.</p>
<pre><code class="language-text">Using the quoted commit, explain how configuration loading order changed.
Compare the old and new code read-only, identify affected callers and verification steps, and do not switch branches or edit files.</code></pre>
<ul><li><strong>No Git status:</strong> check repository membership and Git availability.</li><li><strong>Commit failed:</strong> inspect identity, hook, or conflict errors in the terminal; verify status before retrying.</li><li><strong>Cannot push/pull:</strong> check detached HEAD, upstream, and remote authentication.</li></ul>
<p>For parallel development, use <a href="#subagents-and-delegation">subagents and worktrees</a> to separate changes before review and integration.</p>
`,
};
