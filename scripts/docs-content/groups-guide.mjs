import { defineTutorial } from "./tutorial.mjs";

export default defineTutorial({
  id: "groups-guide",
  source: "scripts/docs-content/groups-guide.mjs",
  icon: "◎",
  zh: {
    title: "群组使用教程",
    desc: "从本机的两个 Bot 开始，学会派发任务、继续对话、审批计划，再按需开启 AI Router、工单与交付验收。",
    sections: [
      {
        id: "groups-overview",
        title: "先完成一次两人协作",
        html: `<p>群组是你和多个 Bot 的共同工作区。Bot 是有自己身份、模型、项目目录和能力授权的执行成员，可以在同一台电脑上，也可以分布在不同设备上。</p>
<ol class="doc-workflow" aria-label="本教程的群组协作流程"><li><span>01 · 准备</span><strong>创建两个 Bot</strong><small>写作与审阅</small></li><li><span>02 · 派发</span><strong>@ 写作助手</strong><small>生成发布说明</small></li><li><span>03 · 协作</span><strong>@ 审阅助手</strong><small>核对内容与约束</small></li><li><span>04 · 跟进</span><strong>补充与验收</strong><small>在原对话继续</small></li></ol>
<div class="doc-callout"><p><strong>本机就能开始。</strong>创建本机 Bot 和群组不要求先注册账号或部署独立 Hub。「本机」是运行 keel 服务的电脑；跨设备连接放在本教程后半部分。</p></div>
<p>群组适合用对话组织分工、跟踪任务和处理人工决策。步骤固定、希望每次按相同顺序执行的任务，也可以使用 <a href="#canvas-guide">画布</a>，或把已保存画布绑定到群组。</p>`,
      },
      {
        id: "groups-prepare",
        title: "准备 Bot 与群组",
        html: `<h3>1. 创建写作和审阅 Bot</h3><p>从「设备中心 → 设备与连接 → 本机 Bot」点击「新建 Bot」。也可以在左侧「群组」旁点击 ＋，从建群窗口内的「新建 Bot」入口开始。</p>
<div class="doc-table-wrap"><table><thead><tr><th>配置项</th><th>本次练习的填写方式</th></tr></thead><tbody>
<tr><td>身份与提示词</td><td>分别命名为「写作助手」和「审阅助手」。写作助手负责按给定事实起草；审阅助手负责核对事实、格式和遗漏。</td></tr>
<tr><td>项目绝对路径</td><td>选择服务所在电脑上实际存在的项目目录。Bot 后续读取文件或执行工具时以自己的目录为准。</td></tr>
<tr><td>模型</td><td>选择已验证可用的模型，或选择「继承默认模型」。群聊任务使用 Bot 的运行配置。</td></tr>
<tr><td>能力范围</td><td>按职责选择工具、Skills 和 MCP 服务。文本练习可保持精简；空列表表示没有授权对应能力。</td></tr>
<tr><td>启用 Bot</td><td>保持启用，保存后确认能在成员列表中找到。</td></tr>
</tbody></table></div>
<h3>2. 把它们放进同一个群</h3><p>点击左侧「群组」旁的 ＋，输入群名称「发布说明小组」，在 Bot 列表中勾选两位成员后创建。第一次可以不设置主 Bot，先用明确的 @ 派发。点击群名进入聊天，后续通过「管理成员」调整成员。</p>`,
      },
      {
        id: "groups-first-task",
        title: "实操：派发、审阅与继续修改",
        html: `<h3>1. 让写作助手起草</h3><p>在输入框输入 @，或点击工具栏的 @ 按钮，从候选菜单选择「写作助手」，再粘贴以下任务并发送：</p>
<pre><code>为待办应用起草一份中文发布说明。
本次变化：支持按标签筛选；修复重复提醒；优化手机布局。
要求：包含标题、三个更新点和一句使用提示，300 字以内。
只使用上述事实，直接返回 Markdown 正文。</code></pre>
<p>群聊会显示任务执行情况和回复。运行中可通过「详情」查看任务，通过「转向」补充要求，或点击「中止」结束执行。</p>
<h3>2. 交给审阅助手核对</h3><p>从 @ 菜单选择「审阅助手」，把写作助手的正文贴入消息，再附上要求：</p>
<pre><code>请审阅下面的发布说明。
检查：三个变化是否都覆盖；是否添加了未提供的事实；是否有使用提示。
输出“通过”或“需要修改”，并列出具体意见。

在这里粘贴写作助手的正文。</code></pre>
<h3>3. 在原对话里修订</h3><p>如果需要修改，再打开 @ 菜单，在「继续对话」候选中选择写作助手刚才的具体对话，附上审阅意见。这样能把后续要求交给对应上下文；一次继续消息只指向一个原对话。</p>
<div class="doc-callout"><p><strong>用菜单明确选择目标。</strong>名称重叠时尤其如此。需要继续原任务时选择「继续对话」；菜单中的「新对话」用于选择 Bot，当前实现可能复用该 Bot 最近有效的未关闭对话。</p></div>
<p><strong>完成标志：</strong>两位 Bot 都回复了自己的任务，你能在原对话继续修改，并得到符合约束的发布说明。普通回复已经足以完成这次文本练习。</p>`,
      },
      {
        id: "groups-routing",
        title: "选择手动派发、主 Bot 或 AI Router",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>方式</th><th>消息发给谁</th><th>适合什么场景</th></tr></thead><tbody>
<tr><td>明确 @ 成员</td><td>直接交给选择的 Bot 或原对话。</td><td>职责明确、想控制上下文的任务；建议从这里开始。</td></tr>
<tr><td>原主 Bot</td><td>Router 未启用时，没有明确目标的消息交给主 Bot。</td><td>由一个已有 Bot 统一回应或协调。</td></tr>
<tr><td>AI Router</td><td>启用后，没有明确目标的群消息交给 Router 协调；明确 @ 仍直接派发。</td><td>需要自动选择成员、管理工单和持续跟进。</td></tr>
</tbody></table></div>
<h3>让主 Bot 协调</h3><p>在建群或「管理成员」中选择「原主 Bot（Router 未启用时）」。它必须是群成员；需要查询其他成员或继续派发时，在该 Bot 的工具授权中启用 <code>device_collab</code>。不设置主 Bot、也不开 Router 时，用 @ 指定目标。</p>
<h3>开启 AI Router</h3><ol><li>点击群聊顶部「AI Router」，开启「启用群组 AI Router」。</li><li>选择「运行设备」「该设备的模型」和思考级别。模型须存在于所选在线设备的可用目录中；需要时点击「重新验证模型目录」。</li><li>按需要启用「回复群聊」「派发任务」「管理工单」，点击「保存 Router 配置」。</li><li>发送一个未指定成员的明确任务，观察 Router 的回应和派发结果。</li></ol>
<p>Router 的派发权限和各 Bot 的能力授权分别生效。开启「派发任务」不会给成员增加工具、目录或执行权限；模型或设备不可用时，先修复 Router 配置。</p>`,
      },
      {
        id: "groups-plan",
        title: "需要确认方案时，先规划再实施",
        html: `<ol><li>给负责规划的目标 Bot 授权 <code>plan_update</code>。</li><li>在群聊输入框开启「只规划」，通过 @ 菜单明确选择该 Bot，说明目标、约束、预期改动和验收方式。</li><li>等待「群任务计划」显示「计划已就绪（需确认后开始）」，并确认该次规划任务已经执行结束。</li><li>阅读步骤；需要修改时继续原对话补充要求，确认方案后再点击「开始实施」。</li></ol>
<pre><code>请先为待办应用的标签筛选功能制定计划。
列出要改动的模块、测试方式、边界情况和验收标准。
本轮只形成方案，等我确认后再开始实施。</code></pre>
<p>「开始实施」会创建实施任务并继续原 Bot 对话。请在开启「只规划」时明确选择具备相应工具的 Bot；无明确目标的 Router 协调消息不适用这套计划确认流程。</p>
<p>遇到「模型提问」时按卡片回答；遇到「工具审批 · 仅本次」时核对操作后选择「批准本次」或「拒绝」。交付面板中的待答项可填写「你的答复」，再点击「回复并继续」。</p>`,
      },
      {
        id: "groups-work-items",
        title: "用工单跟踪，用画布复用流程",
        html: `<h3>查看工单与运行</h3><p>点击群聊顶部「工单与运行」，检查来源、作者、授权状态、最新外部事件和关联执行。一个工单可以关联多次执行，单次任务完成后仍可能需要继续推进工单。</p>
<ul><li>等待人工授权时，核对来源和事件，再使用「手动授权」或「授权最新事件」。已授权工单中后来新增的外部留言可能仍需单独授权。</li><li>按实际进展使用「暂停」「恢复」「完成工单」或「重新打开」。</li><li>Router 出错时，在「Router 最近运行与失败」查看原因；修复配置后点击「重试 Router 运行」。</li></ul>
<h3>绑定已保存的画布</h3><ol><li>先按照 <a href="#canvas-guide">画布教程</a>创建并保存一个可运行的工程。</li><li>回到群聊，点击顶部「群画布」，在「本机工程」选择画布，填写「本机工作目录」。</li><li>点击「保存群引用」，需要执行时再点击「启动绑定画布」。</li></ol>
<p>保存引用不会自动运行。引用绑定到具体设备上的画布；如果绑定属于另一台设备，需要在绑定设备上运行，或选择本机画布重新绑定。</p>`,
      },
      {
        id: "groups-delivery",
        title: "进阶：检查交付、验证并合并",
        html: `<p>文本练习结束后，可以继续组织代码任务。群聊中的普通回复、任务执行完成、结构化交付、验收通过和合并成功，分别表示不同进展。</p>
<p>需要结构化交付时，为负责成员授权 <code>device_collab</code> 并要求提交交付记录。需要隔离代码产物时，通过支持代码模式的 Router 或协作任务派发，并给出任务契约、目标和验收条件；普通群消息没有代码模式切换开关，直接要求改代码并不保证生成隔离产物。</p>
<h3>先看完整交付</h3><p>点击顶部「交付与待办」，展开「需要我处理」。默认只显示需要处理的事项，找不到记录时取消该筛选。查看交付摘要、版本、限制和检查结果；如果只有摘要，先展开「完整交付与历史」再验收。Bot 自报检查仍需结合实际验证判断。</p>
<h3>按交付类型完成验收</h3><div class="doc-table-wrap"><table><thead><tr><th>交付类型</th><th>操作顺序</th></tr></thead><tbody>
<tr><td>提交型：提供 Commit SHA</td><td>检查交付与证据 → 填写意见并「验收通过」→ 在「验证与合并」选择目标 Bot 工作区和分支 →「准备隔离集成」→ 检查 Diff，选择命令并「验证」→ 确认合并写入。</td></tr>
<tr><td>产物型：提供 Artifact 与文件树版本</td><td>「准备隔离集成」→ 检查 Diff，选择命令并「验证」→ 逐项勾选验收标准、填写证据和意见 →「验收通过」→ 确认合并写入。验收须对应本次产物、集成和验证。</td></tr>
</tbody></table></div>
<p>目标工作区应是干净的仓库根目录。提交型交付的提交需已存在于目标本地仓库；产物型交付要求目标 HEAD 匹配产物基线。出现冲突时先检查 Diff 和冲突详情。</p>
<div class="doc-callout"><p><strong>最后一步会修改目标分支。</strong>核对验证结果和验收版本后，再点击「确认合并写入〈分支〉」。该操作不会自动推送到远程。结果未知时使用「回查发布证据」确认当前状态，再按面板提示处理。</p></div>`,
      },
      {
        id: "groups-devices",
        title: "按需扩展到其他设备与外部渠道",
        html: `<h3>加入另一台电脑上的 Bot</h3><p>在「设备中心 → 设备与连接」填写中心地址和设备名称，点击「获取配对码」，通过「打开中心」登录并确认。让相关设备加入同一中心与账号，创建或启用各自的 Bot，再通过「管理成员」加入群组。</p>
<p>负责执行的设备需要保持在线，并开启「执行权限 → 允许智能体任务与文件导入」。Bot 的项目路径必须在承载它的设备上有效；需要的模型、工具和 CLI 也应在该设备准备好。</p>
<h3>接入 GitHub 或飞书</h3><p>在设备中心的「GitHub / 飞书渠道」配置连接与群组映射。先以观察方式确认事件进入正确工单，再按需要开放自动处理，并检查来源授权与最新事件授权。</p>
<p>连接外部中心后使用它的数据作用域；中心离线时先恢复连接，本机群组不会自动替代外部群组。</p>`,
      },
      {
        id: "groups-device-center",
        title: "进阶：设备中心、手机与远程桌面",
        html: `<p>群组管的是「谁来做」，设备中心管的是「在哪台机器上做、你怎么看」。除了把另一台电脑上的 Bot 拉进群，设备中心还提供配对与账号、手机客户端与通知、远程桌面（画质、帧率、多显示器、跨系统快捷键）与 Hub 在线升级。</p>
<p>几条前提：负责执行的设备要在线并开启执行权限；远程桌面的剪贴板默认关闭且有大小与数量限制；文件传输需要显式发起并校验；设备中心不承诺公网直连，需要自己准备域名、TLS 与网络。</p>
<p>细节见<a href="#devices-and-remote-desktop">设备中心与远程桌面</a>。</p>`,
      },
      {
        id: "groups-troubleshoot",
        title: "常见问题与下一步",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>现象</th><th>处理方式</th></tr></thead><tbody>
<tr><td>消息发出后没人处理</td><td>先从 @ 菜单明确选择成员；检查 Bot 启用、在线状态与执行权限。无目标消息再检查主 Bot 或 Router 配置。</td></tr>
<tr><td>Bot 无法使用工具或 MCP</td><td>检查该 Bot 的能力白名单。MCP 先连接服务、刷新目录，再授权给 Bot。</td></tr>
<tr><td>Router 模型无效或派发失败</td><td>检查运行设备在线、模型目录验证和「派发任务」开关，在「工单与运行」查看失败记录。</td></tr>
<tr><td>「开始实施」不可用</td><td>确认明确选中具备 plan_update 的 Bot、计划有效且规划任务已结束。成员或 Bot 配置变化后可能需要重新规划。</td></tr>
<tr><td>继续原对话被拒绝</td><td>检查 Bot 配置版本、成员资格和设备是否变化；按界面提示重新选择有效对话。</td></tr>
<tr><td>找不到旧交付或无法验收</td><td>关闭「仅显示需要处理的事项」，展开完整交付历史，并核对交付版本及当前验证证据。</td></tr>
<tr><td>合并失败或结果不明</td><td>检查仓库状态、提交是否存在、产物基线及冲突；结果未知时先回查发布证据。</td></tr>
</tbody></table></div>
<p>需要固定执行顺序时，继续完善 <a href="#canvas-guide">画布工作流</a>；需要选择单个任务的工作方式，可阅读 <a href="#modes-guide">计划、目标与审查</a>；权限相关设置见 <a href="#approval-and-security">审批与安全</a>。</p>`,
      },
    ],
  },
  en: {
    title: "Groups tutorial",
    desc: "Start with two local bots, dispatch tasks, continue conversations and approve plans, then add AI routing, work items and delivery acceptance.",
    sections: [
      {
        id: "groups-overview",
        title: "Start with a two-bot collaboration",
        html: `<p>A group is a shared workspace for you and several bots. Each bot has its own identity, model, project directory and authorized capabilities. Members can run on one computer or across devices.</p>
<ol class="doc-workflow" aria-label="The group collaboration built in this tutorial"><li><span>01 · Prepare</span><strong>Create two bots</strong><small>Writer and reviewer</small></li><li><span>02 · Dispatch</span><strong>@ the writer</strong><small>Draft release notes</small></li><li><span>03 · Collaborate</span><strong>@ the reviewer</strong><small>Check facts and requirements</small></li><li><span>04 · Follow up</span><strong>Revise and accept</strong><small>Continue the conversation</small></li></ol>
<div class="doc-callout"><p><strong>Start locally.</strong>Local bots and groups do not require an account or a separate Hub deployment. “Local” means the computer running the keel service. Cross-device setup comes later in this tutorial.</p></div>
<p>Use groups to coordinate tasks through conversation, track progress and make human decisions. For a repeatable sequence of steps, use a <a href="#canvas-guide">canvas</a> or bind a saved canvas to the group.</p>`,
      },
      {
        id: "groups-prepare",
        title: "Prepare the bots and group",
        html: `<h3>1. Create a writer and reviewer</h3><p>Open Device Center → Devices &amp; connections → Local Bots and choose New Bot. You can also click ＋ beside Groups in the sidebar and use Create Bot inside the group dialog.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Setting</th><th>For this exercise</th></tr></thead><tbody>
<tr><td>Identity and prompt</td><td>Name the bots “Writer” and “Reviewer.” Ask the writer to draft from supplied facts, and the reviewer to check facts, format and omissions.</td></tr>
<tr><td>Absolute project path</td><td>Select an existing directory on the service computer. Each bot uses its own directory for file access and tools.</td></tr>
<tr><td>Model</td><td>Select a working model or Inherit default model. Group tasks use the bot’s runtime configuration.</td></tr>
<tr><td>Capabilities</td><td>Select tools, Skills and MCP servers by role. Keep this text exercise minimal; an empty list grants none of the corresponding capabilities.</td></tr>
<tr><td>Enable Bot</td><td>Leave enabled, save and confirm the bot appears in the member list.</td></tr>
</tbody></table></div>
<h3>2. Put them in a group</h3><p>Click ＋ beside Groups, name the group “Release notes team,” select both bots and create it. Leave the primary bot unset for this first exercise and use explicit mentions. Click the group name to chat; use Manage members to change membership later.</p>`,
      },
      {
        id: "groups-first-task",
        title: "Dispatch, review and revise",
        html: `<h3>1. Ask the writer for a draft</h3><p>Type @ or click the toolbar’s @ button, select Writer from the menu, then paste and send:</p>
<pre><code>Draft release notes for a to-do app.
Changes: filter by tag; fix duplicate reminders; improve the mobile layout.
Include a title, three update bullets and one usage tip. Keep it under 200 words.
Use only the supplied facts and return Markdown directly.</code></pre>
<p>The group shows execution progress and replies. Open Details to inspect a task, Steer to add instructions while it runs or Stop to interrupt it.</p>
<h3>2. Ask the reviewer to check it</h3><p>Select Reviewer from the @ menu, paste the draft into your message and add:</p>
<pre><code>Review the release notes below.
Check that all three changes are covered, no facts were invented and a usage tip is present.
Return “Pass” or “Needs changes” with specific feedback.

Paste the writer’s draft here.</code></pre>
<h3>3. Revise in the original conversation</h3><p>If changes are needed, open the @ menu, find the writer’s specific conversation under Continue conversation and send the review feedback. A continuation message targets one original conversation at a time.</p>
<div class="doc-callout"><p><strong>Select targets from the menu.</strong>This avoids ambiguity when names overlap. Choose Continue conversation for an existing task. The New conversation menu selects a bot; the current implementation may reuse its most recent valid, open conversation.</p></div>
<p><strong>You are done when:</strong> both bots have answered, you can revise in the original conversation and the release notes meet the requirements. Ordinary chat replies are sufficient for this text exercise.</p>`,
      },
      {
        id: "groups-routing",
        title: "Choose mentions, a primary bot or AI Router",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>Method</th><th>Where messages go</th><th>Use it for</th></tr></thead><tbody>
<tr><td>Explicit @ mention</td><td>Directly to the selected bot or conversation.</td><td>Clear responsibilities and controlled context. Start here.</td></tr>
<tr><td>Legacy primary bot</td><td>Untargeted messages go to the primary bot while Router is disabled.</td><td>One existing bot answering or coordinating.</td></tr>
<tr><td>AI Router</td><td>Untargeted messages go to Router; explicit mentions still dispatch directly.</td><td>Automatic member selection, work item management and follow-up.</td></tr>
</tbody></table></div>
<h3>Use a primary bot</h3><p>Choose Legacy primary Bot (when Router is disabled) during creation or in Manage members. It must be a group member. Grant it <code>device_collab</code> to query other members or dispatch further tasks. With neither a primary bot nor Router, use explicit mentions.</p>
<h3>Enable AI Router</h3><ol><li>Open AI Router at the top of the chat and enable group AI Router.</li><li>Choose Run on device, Model on this device and a thinking level. The model must be in that online device’s available catalog. Use Recheck model catalog when needed.</li><li>Enable Reply to group, Dispatch tasks and Manage work items as appropriate, then Save Router settings.</li><li>Send a clear task without a member mention and inspect Router’s response and dispatches.</li></ol>
<p>Router dispatch permissions and bot capabilities are independent. Enabling dispatch does not grant members extra tools, directories or execution permissions. Correct the Router configuration if its device or model is unavailable.</p>`,
      },
      {
        id: "groups-plan",
        title: "Approve a plan before implementation",
        html: `<ol><li>Grant <code>plan_update</code> to the bot responsible for planning.</li><li>Enable Plan Only in the composer and explicitly select that bot from the @ menu. Describe the goal, constraints, expected changes and acceptance criteria.</li><li>Wait for Group Task Plan to show Plan Ready (Requires confirmation to start), and for the planning task itself to finish.</li><li>Review the steps. Continue the original conversation to request changes, or choose Start Execution when the plan is ready.</li></ol>
<pre><code>Plan tag filtering for the to-do app.
List affected modules, tests, edge cases and acceptance criteria.
Produce the plan in this round and wait for my confirmation before implementation.</code></pre>
<p>Start Execution creates an implementation task in the original bot conversation. Explicitly select a bot with the required tool when using Plan Only; untargeted Router coordination messages do not follow this plan-confirmation flow.</p>
<p>Answer Model question cards when prompted. For Tool approval · once, inspect the proposed operation and choose Approve once or Deny. For a pending question in Deliveries, enter Your answer and choose Answer &amp; continue.</p>`,
      },
      {
        id: "groups-work-items",
        title: "Track work items and reuse a canvas",
        html: `<h3>Inspect work items and runs</h3><p>Open Work items &amp; runs to check the source, author, authorization, latest external event and linked executions. One work item can contain several executions and may need follow-up after a task finishes.</p>
<ul><li>Check the source and event before Authorize or Authorize latest event. A later external comment may need authorization even on an already authorized item.</li><li>Use Pause, Resume, Complete or Reopen as work progresses.</li><li>Inspect Recent Router runs and failures when routing fails. Correct the configuration before Retry Router run.</li></ul>
<h3>Bind a saved canvas</h3><ol><li>Create and save a working graph with the <a href="#canvas-guide">canvas tutorial</a>.</li><li>Return to the group, open Canvas, choose a Local graph and fill in Local workspace.</li><li>Choose Save group reference, then explicitly select Run bound canvas when ready.</li></ol>
<p>Saving a reference does not start execution. The reference belongs to a graph on a specific device. Run it on the bound device or select a local graph to rebind.</p>`,
      },
      {
        id: "groups-delivery",
        title: "Advanced: inspect, verify and merge deliveries",
        html: `<p>After the text exercise, you can organize code tasks. An ordinary reply, completed execution, structured delivery, accepted delivery and successful merge each represent a different stage.</p>
<p>For structured deliveries, authorize <code>device_collab</code> for the responsible member and request a delivery record. Isolated code artifacts require a code-mode dispatch through a capable Router or collaboration task, with a task contract, goal and acceptance criteria. The normal group composer has no code-mode switch; requesting code changes alone does not guarantee an isolated artifact.</p>
<h3>Read the full delivery</h3><p>Open Deliveries → Needs attention. The default filter shows only items needing attention; disable it to find older records. Inspect the summary, version, limitations and checks. If only a summary is available, open Full delivery &amp; history before acceptance. Assess bot-reported checks alongside actual verification.</p>
<h3>Follow the sequence for the delivery type</h3><div class="doc-table-wrap"><table><thead><tr><th>Delivery type</th><th>Sequence</th></tr></thead><tbody>
<tr><td>Commit delivery with a Commit SHA</td><td>Inspect evidence → enter comments and Accept delivery → in Verify &amp; merge, choose the target bot workspace and branch → Prepare Isolated Integration → inspect the diff, select commands and Verify → explicitly confirm the merge.</td></tr>
<tr><td>Artifact delivery with an artifact and file tree version</td><td>Prepare Isolated Integration → inspect the diff, select commands and Verify → check acceptance criteria and add evidence and comments → Accept delivery → explicitly confirm the merge. Acceptance must match this artifact, integration and verification.</td></tr>
</tbody></table></div>
<p>The target workspace must be a clean repository root. Commit deliveries require the commits to exist in the target local repository. Artifact deliveries require the target HEAD to match the artifact baseline. Inspect conflicts and diffs before proceeding.</p>
<div class="doc-callout"><p><strong>The last step writes to the target branch.</strong>Check verification results and the accepted version before Confirm &amp; Merge into the branch. It does not automatically push to a remote. If the result is unknown, use Reconcile publication and follow the panel’s recovery guidance.</p></div>`,
      },
      {
        id: "groups-devices",
        title: "Add devices and external channels when needed",
        html: `<h3>Add bots from another computer</h3><p>In Device Center → Devices &amp; connections, enter the Hub URL and device name, choose Get pairing code, then Open hub to sign in and confirm. Connect devices to the same hub and account, create or enable their bots and add them through Manage members.</p>
<p>Executing devices must remain online and enable Execution permissions → Allow agent tasks and file imports. Project paths must exist on the bot’s host device, where models, tools and CLIs must also be ready.</p>
<h3>Connect GitHub or Feishu</h3><p>Configure connections and group mappings in GitHub / Feishu channels. Start in observation mode to check that events reach the intended work item, then enable automatic handling as needed and inspect source and latest-event authorization.</p>
<p>An external hub uses its own data scope. Restore that connection if it goes offline; local groups do not automatically replace external groups.</p>`,
      },
      {
        id: "groups-device-center",
        title: "Advanced: device center, mobile, and remote desktop",
        html: `<p>Groups decide who does the work; the device center decides where it runs and how you watch it. Beyond adding bots from another computer, it covers pairing and accounts, mobile clients and notifications, remote desktop (quality, frame rate, multiple monitors, cross-system shortcuts) and Hub online upgrades.</p>
<p>Prerequisites: executing devices must stay online and allow agent tasks; remote-desktop clipboard is off by default and has size and count limits; file transfers must be started explicitly and are verified; the device center does not promise public reachability, so bring your own domain, TLS and network.</p>
<p>See <a href="#devices-and-remote-desktop">Device Center &amp; Remote Desktop</a> for details.</p>`,
      },
      {
        id: "groups-troubleshoot",
        title: "Troubleshooting and next steps",
        html: `<div class="doc-table-wrap"><table><thead><tr><th>Symptom</th><th>What to do</th></tr></thead><tbody>
<tr><td>No bot handles a message</td><td>Select a member from the @ menu. Check enablement, online status and execution permissions. For untargeted messages, check the primary bot or Router.</td></tr>
<tr><td>A bot cannot use tools or MCP</td><td>Check its capability allowlist. Connect MCP services, refresh the catalog and grant access to the bot.</td></tr>
<tr><td>Router model or dispatch fails</td><td>Check its device, model catalog validation and Dispatch tasks setting. Inspect failures in Work items &amp; runs.</td></tr>
<tr><td>Start Execution is unavailable</td><td>Explicitly target a bot with plan_update. Confirm a valid plan and finished planning task. Membership or bot changes may require a new plan.</td></tr>
<tr><td>Conversation continuation is rejected</td><td>Check changes to the bot revision, membership or device. Select a valid conversation as prompted.</td></tr>
<tr><td>A delivery is missing or cannot be accepted</td><td>Disable the attention-only filter, open full history and check delivery versions and current verification evidence.</td></tr>
<tr><td>A merge fails or its outcome is unknown</td><td>Check repository state, available commits, artifact baseline and conflicts. Reconcile publication when the outcome is unknown.</td></tr>
</tbody></table></div>
<p>For a fixed execution sequence, develop your <a href="#canvas-guide">canvas workflow</a>. For individual task modes, read <a href="#modes-guide">plan, goals and review</a>. See <a href="#approval-and-security">approval and security</a> for permission settings.</p>`,
      },
    ],
  },
});
