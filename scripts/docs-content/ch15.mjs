export const ch15 = {
  id: "bg-tasks-and-scheduler",
  group: "agent-modes",
  badge: "Guide",
  icon: "⏳",
  navTitle: "后台任务与调度",
  navTitleEn: "Background Tasks & Scheduling",
  title: "后台任务与调度",
  titleEn: "Background Tasks & Scheduling",
  summary: "查看后台服务，创建延时或周期任务，并了解调度的运行条件。",
  summaryEn:
    "Inspect background services, create delayed or recurring tasks, and understand when scheduling runs.",
  contentZh: `
<h2 id="why-background-tasks">区分正在运行的服务与未来执行的任务</h2>
<p><strong>后台任务</strong>面板管理已发现的开发服务；<strong>定时任务</strong>保存未来执行的指令。前者常由 bash 执行前后的监听端口变化识别，不保证收录不监听端口的计算进程。插件也可注册自己的后台项。</p>
<p>bash 的 <code>persist: true</code> 用于在支持的终端路径保留 shell 状态，并不等于后台托管；没有 <code>background: true</code> 参数。关闭浏览器不等于停止服务，也不等于未来任务可在服务进程关闭时执行。</p>
<h2 id="manage-background-tasks">启动、检查和停止开发服务</h2>
<ol><li>在项目终端执行已有开发命令，记录端口和原终端位置。</li><li>打开顶部<strong>后台任务</strong>，刷新并核对端口、PID、命令和发现后时长。</li><li>日志回原终端或输出文件查看；需要保留的服务可钉住。</li><li>不再使用时停止对应项，再检查端口是否释放。面板没有原生重启按钮，需要重新运行原命令。</li></ol>
<pre><code class="language-text">先检查当前项目已有的终端与监听端口，避免重复启动。
若开发服务未运行，再按 README 启动；报告命令、端口和日志位置，完成预览后停止本次启动的服务。</code></pre>
<p>自动清理根据首次发现后的时长判断，不是空闲检测；钉住项和插件任务不参与。找不到进程时，检查原终端和操作系统进程列表，不要据此认定它已经结束。</p>
<h2 id="schedule-tasks-automation">创建并核对一个定时任务</h2>
<p>需要当前引擎支持调度，标准 pi 提供对应工具。界面入口是<strong>设置 → 定时任务 → 新建任务</strong>，选择对话或画布、项目目录、Cron 或间隔及指令。对话可选模型和思考强度。列表支持启停、立即运行、编辑、删除和历史；界面新建默认周期执行。</p>
<pre><code class="language-text">用 schedule 创建 in 20m 的单次任务：只读检查当前项目开发日志，摘要最近错误，不修改文件。
创建后用 list 核对任务 ID、执行时间、目标和重复状态。不要创建周期任务。</code></pre>
<p><code>schedule</code> 工具支持 create / list / cancel，默认单次且绑定发起对话；周期任务需显式 <code>recurring: true</code>。工具不接受 cwd、目标对话 ID、model 或 thinking 参数。已有画布可用 graphId 指定，模型由节点决定。</p>
<div class="doc-callout"><strong>时间与运行前提</strong><p>支持五字段 Cron 和 <code>in 20m</code> / <code>in 1h</code> 等相对时间；相对时间范围为 60 秒至 30 天。Cron 使用服务端本地时区，没有任务级时区。浏览器可以关闭，服务必须运行；默认跳过漏跑，界面可选重启后补一次。</p></div>
<p>原对话不可用时，调度器会尝试恢复对应会话、寻找同项目活跃对话或无头执行，不能保证永远回到原标签页。单次任务执行尝试结束即删除，失败也不会自动保留重试；取消排程不保证中断已开始的运行。</p>
<p><strong>当前限制：</strong>用界面编辑并保存工具创建的单次任务，会把它改成周期任务。单次任务需要改时间或指令时，建议取消后重新创建并 list 核对。不要只依据返回文字去后台服务面板查排程。</p>
<p>涉及写入、推送或部署的定时指令，先手动跑通并明确操作范围。权限规则与检查方法见<a href="#approval-and-security">审批与安全</a>。</p>
`,
  contentEn: `
<h2 id="why-background-tasks">Distinguish running services from scheduled instructions</h2>
<p>The <strong>Background tasks</strong> panel manages discovered development services. <strong>Scheduled tasks</strong> stores instructions for future execution. Service discovery commonly detects listening-port changes around bash calls; non-listening computation processes may not appear. Plugins can also register background items.</p>
<p><code>persist: true</code> preserves shell state on supported terminal paths rather than providing background supervision. bash has no <code>background: true</code> parameter. Closing the browser does not stop a service or allow scheduled work to run while the server process is offline.</p>
<h2 id="manage-background-tasks">Start, inspect, and stop a development service</h2>
<ol><li>Run the project's existing development command in a terminal and note its port and terminal.</li><li>Open <strong>Background tasks</strong> at the top, refresh, and verify port, PID, command, and time since discovery.</li><li>Read logs in the original terminal or output file. Pin services you need to retain.</li><li>Stop the appropriate item when finished and check that the port is released. There is no native restart button; rerun the original command.</li></ol>
<pre><code class="language-text">Check existing project terminals and listening ports first to avoid duplicate startup.
If the development service is not running, start it using the README. Report the command, port, and log location, then stop the service started for this preview when finished.</code></pre>
<p>Automatic cleanup uses time since first discovery, not idle detection. Pinned and plugin tasks are excluded. If a process is absent from the panel, inspect its original terminal and OS process list rather than assuming it has ended.</p>
<h2 id="schedule-tasks-automation">Create and verify a scheduled task</h2>
<p>The engine must support scheduling; standard pi provides the tool. Open <strong>Settings → Scheduled tasks → New task</strong>, choose a conversation or canvas, project directory, Cron or interval, and instruction. Conversations can specify model and thinking level. The list supports enable/disable, run now, edit, delete, and history. UI-created tasks recur by default.</p>
<pre><code class="language-text">Use schedule to create a one-shot task in 20m: read the current project's development logs and summarize recent errors without editing files.
Then list tasks to verify ID, execution time, target, and recurrence. Do not create a recurring task.</code></pre>
<p>The <code>schedule</code> tool supports create / list / cancel and defaults to one-shot execution bound to the initiating conversation. Recurrence requires explicit <code>recurring: true</code>. It does not accept cwd, a target conversation ID, model, or thinking. Use graphId for an existing canvas; nodes determine their models.</p>
<div class="doc-callout"><strong>Time and execution prerequisites</strong><p>Use five-field Cron or relative times such as <code>in 20m</code> / <code>in 1h</code>. Relative times range from 60 seconds to 30 days. Cron uses the server's local timezone, with no per-task timezone. The browser may close, but the server must stay running. Missed runs are skipped by default; the UI can enable a single catch-up after restart.</p></div>
<p>If the original conversation is unavailable, the scheduler attempts to restore it, use an active conversation in the same project, or run headlessly. It does not guarantee returning to the original tab. One-shot tasks are removed after an execution attempt, including failures, without automatic retained retries. Canceling a schedule does not guarantee interruption of an already running task.</p>
<p><strong>Current limitation:</strong> editing and saving a tool-created one-shot task in the UI converts it to recurring. To change a one-shot task's time or instruction, cancel and recreate it, then verify with list. Use the scheduled-task settings rather than the background-service panel even if a tool response mentions the latter.</p>
<p>Manually validate instructions that write, push, or deploy and define their scope first. See <a href="#approval-and-security">Approval &amp; Security</a> for rules and verification.</p>
`,
};
