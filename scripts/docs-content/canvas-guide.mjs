import { defineTutorial } from "./tutorial.mjs";

export default defineTutorial({
  id: "canvas-guide",
  source: "scripts/docs-content/canvas-guide.mjs",
  group: "collaboration",
  icon: "◇",
  zh: {
    title: "画布使用教程",
    desc: "从四个节点开始，亲手跑通输入、写作、人工审批和输出，再扩展为可复用的开发工作流。",
    sections: [
      {
        id: "canvas-overview",
        title: "先看懂要做什么",
        html: `<p>画布把一个任务拆成节点，用连线规定先后顺序。每个节点负责一件事：接收需求、调用智能体、检查结果或等待你的审批。适合步骤明确、需要反复运行的任务。</p>
<ol class="doc-workflow" aria-label="本教程的画布流程"><li><span>01 · 输入</span><strong>填写任务</strong><small>业务需求输入</small></li><li><span>02 · 生成</span><strong>起草说明</strong><small>文档写作</small></li><li><span>03 · 审核</span><strong>人工批准</strong><small>人工审批</small></li><li><span>04 · 交付</span><strong>查看结果</strong><small>结束输出</small></li></ol>
<p>本教程先制作一份发布说明，成功后你会得到一张已保存的画布、一段可查看的运行记录，以及经你批准的最终文本。需要让多个 Bot 在群聊里按任务协作时，可以先读 <a href="#groups-guide">群组使用教程</a>。</p>`,
      },
      {
        id: "canvas-prepare",
        title: "开始前的准备",
        html: `<ul><li><strong>先跑通一个普通对话。</strong>在设置中配置模型服务商，确认所选模型能正常回复。画布中的智能体节点也需要可用的引擎和模型。</li><li><strong>从导航栏打开「画布」。</strong>点击「新建画布」，命名为「发布说明练习」。新工程是空白画布。</li><li><strong>第一次选择 pi 引擎。</strong>如果选用 Codex 或 Claude Code 等本机 CLI 引擎，需要先安装对应 CLI 并完成登录。</li></ul>
<div class="doc-callout"><p><strong>先完成文本练习。</strong>这次让节点直接输出 Markdown。需要修改代码时，再为节点设置项目路径和独立 Git Worktree；这类运行还需要可用的 Git 仓库。</p></div>`,
      },
      {
        id: "canvas-first-run",
        title: "实操：跑通第一张画布",
        html: `<h3>1. 放入四个节点</h3><p>打开「节点库」，依次添加「业务需求输入 (Input)」「文档写作 (Writer)」「人工审批 (Human)」「结束输出 (End)」。把它们从左到右排好。双击节点，或点击节点上的「审查/插话」，打开右侧抽屉。单击节点只会选中它。</p>
<h3>2. 填写输入与写作指令</h3><p>打开输入节点的「AI 任务指令与人设」页，在「业务需求 / 任务输入」中粘贴：</p>
<pre><code>为一个待办应用起草本次发布说明。
本次变化：支持按标签筛选；修复重复提醒；优化手机布局。
面向普通用户，用中文写，包含标题、三个更新点和一句使用提示。</code></pre>
<p>打开文档写作节点，在「沙箱与物理环境」页选择可用的引擎和模型，再到「AI 任务指令与人设」页填写指令：</p>
<pre><code>根据上游需求撰写发布说明。
只使用输入中提供的事实，不添加版本号、日期或未说明的功能。
直接输出 Markdown 正文，控制在 300 字以内。</code></pre>
<h3>3. 连接端口</h3><p>从输入节点的输出端口拖到写作节点的输入端口，再把写作结果连到人工审批节点。最后，从人工审批的「批准」端口连到结束节点。端口旁的名称决定传递哪条结果。连好后，打开相连节点的「契约与审查门禁」页，查看上下游关系与端子映射。</p>
<div class="doc-callout"><p><strong>第一次只连接批准分支。</strong>本次练习通过「批准」继续执行。准备好返工路径后，再为「驳回」端口增加连线。</p></div>
<h3>4. 保存并运行</h3><p>点击「保存」，确认保存成功，再点击「运行流程」。输入节点把需求交给写作节点；写作完成后，流程停在人工审批节点，显示等待审批。本次练习始终从整图入口运行，确保任务输入传到写作节点。</p>
<div class="doc-callout"><p><strong>从节点启动会开启一次新的局部运行。</strong>它会清空连线的交接数据，并继续执行可达下游。直接从写作节点启动时，不会保留前一次输入节点传入的需求；需要调试时应重新提供输入。</p></div>
<h3>5. 审核后继续</h3><p>双击人工审批节点，在「契约与审查门禁」页检查收到的内容，点击「审查通过并批准合流」。在本次文本练习里，这个操作会放行批准分支，让结束节点接收结果。打开结束节点查看输出，并回到写作节点检查实际生成的正文。</p>
<p><strong>完成标志：</strong>写作节点有实际输出，人工审批有处理结果，结束节点已经收到上游内容，整图不再处于运行或等待审批状态。</p>`,
      },
      {
        id: "canvas-configure",
        title: "让节点稳定地配合工作",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>要配置什么</th><th>建议做法</th></tr></thead><tbody>
<tr><td>任务与指令</td><td>输入节点放本次任务；智能体节点写固定职责、约束和输出格式。以后复用时主要替换任务输入。</td></tr>
<tr><td>引擎与模型</td><td>按节点选择可用配置。写作、研发、审查可以使用不同模型；引擎凭据和本机 CLI 需提前准备。</td></tr>
<tr><td>项目路径</td><td>代码任务指向实际项目目录。多节点协作时核对各节点是否围绕同一项目工作。</td></tr>
<tr><td>输入 / 输出契约</td><td>说明上游应提供什么、下游需要什么。例如「接收变更清单，输出 Markdown 发布说明」。契约用于明确交接；模型输出仍需检查。</td></tr>
<tr><td>分支</td><td>条件节点使用成立 / 不成立端口，审批节点使用批准 / 驳回端口。为每个需要继续执行的分支连接下游。</td></tr>
<tr><td>验收标准</td><td>写成可核对的条目，例如「覆盖全部三个更新点」「没有新增事实」「包含使用提示」。</td></tr>
</tbody></table></div>
<p>如果要让审查失败后回到研发节点，给失败或驳回分支显式连接返工路径。返工边默认最多重试 3 次，超过后需要人工处理。先验证一次成功路径，再加入返工分支。</p>`,
      },
      {
        id: "canvas-inspect",
        title: "查看执行、审批与产物",
        html: `<p>双击节点，或点击「审查/插话」，在右侧抽屉的四个页签中查看和调整：</p><ul><li><strong>实时运行与实录：</strong>查看节点执行、会话消息与实时纠偏入口。排错时从第一个失败节点的错误和执行记录开始。</li><li><strong>AI 任务指令与人设：</strong>编辑任务指令、角色人设、变量和本节点控制参数。</li><li><strong>契约与审查门禁：</strong>查看交付摘要、产物信息、上下游与端子映射，配置验收标准并处理人工审批。</li><li><strong>沙箱与物理环境：</strong>选择引擎、模型、项目目录及独立 Git Worktree。</li></ul>
<p>遇到等待审批时，进入人工审批节点的「契约与审查门禁」页处理；遇到失败时，先确定原因，修改配置后从正确入口重新运行。需要中止整次执行时点击「停止」。</p>
<div class="doc-callout"><p><strong>区分文本结果与代码落地。</strong>独立工作树中的代码改动需要检查产物与交付状态，再显式集成到目标分支。节点完成、结束节点出现摘要，都不代表代码已经进入你的工作分支。</p></div>`,
      },
      {
        id: "canvas-reuse",
        title: "进阶：复用与开发工作流",
        html: `<h3>把练习保存为自己的模板</h3><p>保存画布以便下次继续使用；点击「导出 JSON」可备份或分享定义，在另一处通过「导入 JSON」恢复。导出前检查指令、路径和业务输入中是否含有不宜分享的内容。</p>
<h3>从内置模板开始开发任务</h3><p>工具栏的「串行模板」提供「Pstack 串行工程与人工验收」「串行研发与人工验收」「调研与 QA 验收」。应用模板会创建并保存另一张画布；操作前先保存当前编辑，随后逐个检查新画布的节点路径、引擎、模型、验收标准与连线，再执行。</p>
<p>这些模板默认使用共享目录。需要物理隔离时，在节点的「沙箱与物理环境」页自行启用独立 Git Worktree，并确认项目是可用的 Git 仓库。</p>
<p>例如，把写作步骤换成「研发工程师 → 代码审查员 → 人工审批」，让审查反馈沿返工路径回到研发。多个修改代码的节点应启用独立 Worktree，再检查交付产物和后续集成结果。</p>
<div class="doc-callout warning"><p><strong>按界面上的能力提示选择节点。</strong>Cron、Webhook、记忆、子流程等节点尚未接通完整执行能力，循环节点也不能作为可运行的循环执行器使用；不要把它们当作已具备对应能力的组件。工具、代码、API、知识节点由智能体按指令执行，也需要匹配的工具权限与环境。</p></div>`,
      },
      {
        id: "canvas-triggers-speech",
        title: "进阶：触发、语音与无人值守",
        html: `<p>画布解决的是「一次运行」，还有三类能力常和它一起用：<strong>触发器</strong>（webhook / watch / poll）让外部事件自动发起运行；<strong>语音</strong>把 stt / tts 接进流程；<strong>无人值守</strong>用常驻执行者把长任务交给后台。</p>
<p>它们都有前提：触发器要按界面配置鉴权与去重，长期无人处理会被自动停用；语音依赖可用的 TTS 服务或插件，以及远端的语音识别；常驻执行者需要插件与审批超时设置。节点能拖进画布，不等于这条链路已经接通，先按提示逐项验证。</p>
<p>开关、限制与排错见<a href="#voice-and-canvas-automation">语音、画布触发与无人值守</a>。</p>`,
      },
      {
        id: "canvas-troubleshoot",
        title: "常见问题与下一步",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>现象</th><th>先检查什么</th></tr></thead><tbody>
<tr><td>节点没有开始</td><td>检查是否连接到正确输入端口、上游是否完成、条件分支是否命中，以及是否停在人工审批。</td></tr>
<tr><td>模型或 CLI 启动失败</td><td>查看执行日志，核对服务商凭据、模型可用性、CLI 安装和登录状态。</td></tr>
<tr><td>输出不符合预期</td><td>打开上游实际输出和本节点输入；把指令、输出格式及验收标准写清楚，再调试该节点。</td></tr>
<tr><td>工作树创建或代码交付失败</td><td>核对项目路径、Git 仓库状态、起点分支和日志中的具体错误。检查产物对应的工作树与提交后再集成。</td></tr>
<tr><td>切换画布后找不到修改</td><td>确认已经保存并收到成功反馈。遇到草稿冲突或保存状态不确定，先处理界面提示，再切换或继续编辑。</td></tr>
</tbody></table></div>
<p>想让多个 Bot 围绕同一需求分工、审批计划并追踪任务，继续阅读 <a href="#groups-guide">群组使用教程</a>。需要准备模型和引擎，可查看 <a href="#installation">安装与模型配置</a> 与 <a href="#dual-engines-and-presets">引擎与预设</a>。</p>`,
      },
    ],
  },
  en: {
    title: "Canvas tutorial",
    desc: "Build a four-node workflow for input, writing, human approval and output, then extend it into a reusable development workflow.",
    sections: [
      {
        id: "canvas-overview",
        title: "What you will build",
        html: `<p>A canvas breaks a task into nodes and connects them in execution order. Each node receives input, runs an agent, checks results or waits for your approval. Use it for repeatable tasks with clearly defined steps.</p>
<ol class="doc-workflow" aria-label="The workflow built in this tutorial"><li><span>01 · Input</span><strong>Define the task</strong><small>Business input</small></li><li><span>02 · Generate</span><strong>Draft release notes</strong><small>Writer</small></li><li><span>03 · Review</span><strong>Approve the draft</strong><small>Human review</small></li><li><span>04 · Deliver</span><strong>Read the result</strong><small>End output</small></li></ol>
<p>You will produce release notes, save a canvas and inspect a real run with a human approval step. For several bots collaborating through chat, start with the <a href="#groups-guide">groups tutorial</a>.</p>`,
      },
      {
        id: "canvas-prepare",
        title: "Before you start",
        html: `<ul><li><strong>Complete a normal chat first.</strong>Configure a model provider in Settings and confirm the model responds. Agent nodes also need a working engine and model.</li><li><strong>Open Canvas from the navigation.</strong>Choose New canvas and name it “Release notes practice.” A new project starts with an empty canvas.</li><li><strong>Use the pi engine for your first run.</strong>Native CLI engines such as Codex or Claude Code require the corresponding CLI to be installed and authenticated.</li></ul>
<div class="doc-callout"><p><strong>Start with text output.</strong>This exercise returns Markdown directly. For code changes, configure a project directory and an isolated Git Worktree; those runs also require a usable Git repository.</p></div>`,
      },
      {
        id: "canvas-first-run",
        title: "Run your first canvas",
        html: `<h3>1. Add four nodes</h3><p>Open Node library and add Business input (Input), Document writer (Writer), Human review (Human) and End output (End). Arrange them from left to right. Double-click a node or choose Review / Interject on its card to open the drawer. A single click selects the node.</p>
<h3>2. Configure the input and writer</h3><p>Open the input node’s Prompts &amp; Instructions tab and paste this into Business requirement / task input:</p>
<pre><code>Draft release notes for a to-do app.
Changes: filter by tag; fix duplicate reminders; improve the mobile layout.
Write for everyday users. Include a title, three update bullets and one usage tip.</code></pre>
<p>In the writer’s Sandbox &amp; Environment tab, select a working engine and model. Then open Prompts &amp; Instructions and enter:</p>
<pre><code>Write release notes from the upstream requirements.
Use only the supplied facts. Do not invent a version, date or extra features.
Return the Markdown directly, in fewer than 200 words.</code></pre>
<h3>3. Connect the ports</h3><p>Drag from the input node’s output port to the writer’s input port, then connect the writer’s result to human review. Connect the human node’s Approve port to the end node. Port names determine which result is passed along. Open the connected nodes’ Contracts &amp; Review tab to inspect upstream/downstream relationships and port mappings.</p>
<div class="doc-callout"><p><strong>Connect the approval branch first.</strong>This exercise continues through Approve. Add a Reject connection when you are ready to design a rework path.</p></div>
<h3>4. Save and run</h3><p>Choose Save and wait for confirmation, then Run workflow. The input feeds the writer; after drafting, execution pauses at human review with a waiting-for-approval status. Start this exercise from the full workflow so the task input reaches the writer.</p>
<div class="doc-callout"><p><strong>Starting from a node begins a new scoped run.</strong>It clears edge handoff data and continues through reachable downstream nodes. Starting directly from the writer does not retain the previous input node’s task; provide fresh input when debugging this way.</p></div>
<h3>5. Review and continue</h3><p>Double-click human review, inspect the incoming content in Contracts &amp; Review and select Approve &amp; Merge. In this text exercise, approval releases the Approve branch so the end node receives the result. Inspect the end node’s output and the writer’s generated text.</p>
<p><strong>You are done when:</strong> the writer has real output, human review records a decision, the end node receives upstream content and the graph is no longer running or waiting for approval.</p>`,
      },
      {
        id: "canvas-configure",
        title: "Make node handoffs reliable",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>Setting</th><th>Recommended approach</th></tr></thead><tbody>
<tr><td>Task and instructions</td><td>Put the changing task in the input node. Give agent nodes stable responsibilities, constraints and output formats.</td></tr>
<tr><td>Engine and model</td><td>Choose a working configuration per node. Writing, development and review can use different models. Prepare credentials and native CLIs first.</td></tr>
<tr><td>Project directory</td><td>Point code tasks at the actual project. Check that collaborating nodes work on the intended project.</td></tr>
<tr><td>Input / output contracts</td><td>Describe the handoff, such as “receive a change list; return Markdown release notes.” Inspect actual model output against that expectation.</td></tr>
<tr><td>Branches</td><td>Use the true / false ports on conditions and Approve / Reject on human review. Connect every branch that should continue execution.</td></tr>
<tr><td>Acceptance criteria</td><td>Use checkable requirements: cover all three updates, introduce no extra facts and include a usage tip.</td></tr>
</tbody></table></div>
<p>For rework, explicitly connect a failed review or rejection branch back to development. Rework edges allow up to three retries by default, after which human intervention is needed. Verify the successful path before adding rework branches.</p>`,
      },
      {
        id: "canvas-inspect",
        title: "Inspect runs, approvals and artifacts",
        html: `<p>Double-click a node or choose Review / Interject to open its four drawer tabs:</p><ul><li><strong>Live Console &amp; Stream:</strong> inspect execution, conversation messages and live steering. Start troubleshooting at the first failed node’s error and execution record.</li><li><strong>Prompts &amp; Instructions:</strong> edit task instructions, role prompts, variables and node control parameters.</li><li><strong>Contracts &amp; Review:</strong> inspect delivery summaries, artifacts, upstream/downstream relationships and port mappings; configure acceptance criteria and handle human approval.</li><li><strong>Sandbox &amp; Environment:</strong> choose the engine, model, project directory and isolated Git Worktree.</li></ul>
<p>Handle pending human approvals in Contracts &amp; Review. For failures, identify the cause, correct the configuration and restart from the appropriate entry point. Choose Stop to interrupt the current run.</p>
<div class="doc-callout"><p><strong>Check code delivery separately.</strong>Changes in an isolated worktree require artifact and delivery review, followed by explicit integration into the target branch. A completed node or end-node summary does not establish that your working branch contains those changes.</p></div>`,
      },
      {
        id: "canvas-reuse",
        title: "Reuse the canvas for development",
        html: `<h3>Keep your own reusable workflow</h3><p>Save the canvas to revisit it. Export JSON backs up or shares its definition; Import JSON restores it elsewhere. Review instructions, paths and business inputs before sharing.</p>
<h3>Start a code workflow from a template</h3><p>The Sequential templates menu offers Pstack sequential engineering with human acceptance, Sequential development with human acceptance and Research with QA acceptance. Applying a template creates and saves another canvas. Save your current edits first, then review the new graph’s directories, engines, models, acceptance criteria and connections before running.</p>
<p>These templates use a shared directory by default. For physical isolation, enable an independent Git Worktree in each relevant node’s Sandbox &amp; Environment tab and confirm the project is a usable Git repository.</p>
<p>For example, replace drafting with Developer → Code reviewer → Human review and connect review feedback to a rework path. Enable isolated worktrees for collaborating code-writing nodes, then inspect the resulting artifacts and integration outcome.</p>
<div class="doc-callout warning"><p><strong>Read each node’s capability notice.</strong>Cron, Webhook, Memory and Subflow do not have complete execution support, and the Loop node cannot be used as a working loop executor. Do not rely on these components to provide those capabilities. Tool, Code, API and Knowledge nodes use agent instructions and need suitable permissions and tools.</p></div>`,
      },
      {
        id: "canvas-triggers-speech",
        title: "Advanced: triggers, speech, and unattended runs",
        html: `<p>A canvas covers one run. Three related capabilities usually come with it: <strong>triggers</strong> (webhook / watch / poll) that start a run from an external event, <strong>speech</strong> that connects stt / tts to the flow, and <strong>unattended runs</strong> that hand long tasks to a resident executor.</p>
<p>Each has prerequisites: triggers need authentication and de-duplication configured in the interface and are disabled automatically when nobody handles them for long; speech needs a working TTS service or plugin plus remote speech recognition; unattended runs need the plugin and approval-timeout settings. Dragging a node onto the canvas does not prove the chain is wired, so verify each prerequisite as prompted.</p>
<p>See <a href="#voice-and-canvas-automation">Voice, Canvas Triggers &amp; Unattended Runs</a> for switches, limits and troubleshooting.</p>`,
      },
      {
        id: "canvas-troubleshoot",
        title: "Troubleshooting and next steps",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>Symptom</th><th>Check first</th></tr></thead><tbody>
<tr><td>A node does not start</td><td>Check the input port, upstream completion, conditional branch and any pending human approval.</td></tr>
<tr><td>A model or CLI fails to start</td><td>Inspect logs, provider credentials, model availability, CLI installation and authentication.</td></tr>
<tr><td>The result is wrong</td><td>Inspect the actual upstream output and node input. Clarify instructions, format and acceptance criteria, then debug that node.</td></tr>
<tr><td>Worktree creation or delivery fails</td><td>Check the project path, Git state, base branch and logged error. Inspect the artifact’s worktree and commits before integration.</td></tr>
<tr><td>Edits disappear after switching canvases</td><td>Confirm a successful save. Resolve draft conflicts or an uncertain save status before switching or continuing edits.</td></tr>
</tbody></table></div>
<p>To coordinate bots, approve plans and track tasks in chat, continue with the <a href="#groups-guide">groups tutorial</a>. Prepare execution environments with <a href="#installation">installation and models</a> and <a href="#dual-engines-and-presets">engines and presets</a>.</p>`,
      },
    ],
  },
});
