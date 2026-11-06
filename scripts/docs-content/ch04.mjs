export const ch04 = {
  id: "chat-and-sessions",
  group: "workspace",
  badge: "Chapter 04",
  icon: "💬",
  navTitle: "对话与恢复",
  navTitleEn: "Chat & Recovery",
  title: "对话与恢复",
  titleEn: "Chat & Recovery",
  summary: "追问、引用、管理会话，并了解文件恢复的前提。",
  summaryEn:
    "Follow up, quote text, manage sessions, and understand file recovery requirements.",
  contentZh: `
<h2 id="streaming-chat-overview">把任务写成可以验收的要求</h2>
<p>对话中可以阅读回复、展开工具卡、查看执行输出。先写清目标、文件范围、限制和验收方式，再根据结果补充要求。模型的完成说明应能对应到实际文件或命令结果。</p>
<pre><code class="language-text">阅读 src/search.js，修复空查询时报错的问题。
保留现有接口，只修改相关文件。先解释触发条件，完成后运行项目已有的相关检查并报告结果。</code></pre>
<p>路径应相对当前项目或写成完整路径。出现审批时阅读操作及目标，再选择；审批行为由当前规则决定。</p>
<h2 id="steer-and-interrupt">执行中补充要求</h2>
<ol><li>在任务运行时写下补充要求，按输入区提供的插队或排队方式提交。</li><li>插队用于尽快调整当前方向，排队用于当前轮次完成后继续；观察队列状态和后续工具调用确认何时生效。</li><li>方向明显错误时点击停止，检查已经产生的变更，再说明如何继续。</li></ol>
<div class="doc-callout"><strong>停止不等于撤销</strong><p>已经写入的文件或已经完成的外部操作会保留。停止后先检查差异与进程状态，再重试，避免重复执行。</p></div>
<h2 id="selection-quote">引用具体证据</h2>
<p>选中消息或代码片段，使用出现的引用入口，把它带入输入框，再写希望如何处理。报错应附触发操作、相关日志和文件位置；无需粘贴整段历史。</p>
<pre><code class="language-text">针对上面引用的错误：输入为空时应显示提示，而不是请求接口。
请检查 src/search.js 中的提交处理函数，并验证空输入和正常输入两种情况。</code></pre>
<h2 id="turn-rollback">回到之前的对话或工作区</h2>
<p>从消息操作进入回退，先查看确认界面是否包含恢复工作区选项。仅回退对话与恢复文件是不同操作。文件恢复需要 Git 仓库、成功创建的任务快照以及选择恢复工作区；以恢复结果通知为准。</p>
<p>恢复可能覆盖任务之后的人工或并发修改，并清理新增未跟踪文件。先提交、复制或另存要保留的成果，再回退；完成后检查 Git 状态和文件内容。部署、远程 API 调用等外部副作用需要单独处理。</p>
<h2 id="multi-sessions">为不同任务分开会话</h2>
<p>从会话列表创建、切换或重命名会话，用明确名称区分目标。多个会话若使用同一目录，会看到相同文件；分会话本身不会隔离写入。并行修改可使用不同 worktree 或明确分配文件。</p>
<p><strong>常见问题：</strong>消息已排队却未执行时，先检查当前轮次是否结束、是否等待审批；刷新后先核对服务端会话状态。跨设备继续工作需连接同一服务并打开对应会话。下一步可学习<a href="#subagents-and-delegation">子代理协作</a>。</p>
`,
  contentEn: `
<h2 id="streaming-chat-overview">Write a request you can verify</h2>
<p>Read streamed replies, expand tool cards, and inspect command output in chat. Specify the goal, file scope, constraints, and acceptance criteria. A completion report should point to actual files or execution results.</p>
<pre><code class="language-text">Read src/search.js and fix the error triggered by an empty query.
Preserve the existing interface and change only related files. Explain the trigger, run the project's relevant existing checks, and report their results.</code></pre>
<p>Use paths relative to the selected project or full paths. When an approval appears, inspect the operation and target before choosing; current rules determine approval behavior.</p>
<h2 id="steer-and-interrupt">Add requirements during execution</h2>
<ol><li>Write the additional requirement and use the input area's steering or queue option.</li><li>Steering adjusts the current direction at the next supported opportunity; queued follow-ups continue after the current turn. Inspect queue state and subsequent tool calls to confirm when they take effect.</li><li>If execution is clearly going in the wrong direction, stop it, inspect existing changes, and explain how to continue.</li></ol>
<div class="doc-callout"><strong>Stopping does not undo work</strong><p>Files already written and external actions already completed remain. Inspect diffs and process state before retrying to avoid duplicate execution.</p></div>
<h2 id="selection-quote">Quote specific evidence</h2>
<p>Select message text or code and use the quote control to bring it into the input, then explain the requested action. Include the triggering steps, relevant logs, and file location for errors; the entire history is usually unnecessary.</p>
<pre><code class="language-text">For the quoted error: empty input should show a hint rather than call the API.
Check the submit handler in src/search.js and verify both empty and normal input.</code></pre>
<h2 id="turn-rollback">Return to an earlier conversation or workspace state</h2>
<p>Open rollback from the message actions and inspect whether the confirmation includes workspace restoration. Rolling back history and restoring files are separate operations. File restoration requires a Git repository, a successfully created task snapshot, and selecting workspace restoration. Check the resulting notification.</p>
<p>Restoration can overwrite subsequent manual or concurrent changes and remove newly created untracked files. Commit, copy, or export work you need first. After restoration, inspect Git status and file contents. External effects such as deployments and remote API calls require separate handling.</p>
<h2 id="multi-sessions">Separate conversations by task</h2>
<p>Create, switch, or rename conversations in the conversation list. Give each a clear goal. Conversations using the same directory share files; separate conversations do not isolate writes. Use separate worktrees or assign disjoint files for parallel edits.</p>
<p><strong>Troubleshooting:</strong> if a queued message has not run, check whether the current turn has finished or is waiting for approval. After refreshing, inspect server-side conversation state before retrying. Continuing on another device requires the same service and corresponding conversation. Next, explore <a href="#subagents-and-delegation">subagent collaboration</a>.</p>
`,
};
