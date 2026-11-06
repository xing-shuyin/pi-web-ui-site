/** Goal, Plan & Delegate Modes */
export const ch12 = {
  id: "modes-guide",
  group: "agent-modes",
  badge: "Chapter 12",
  icon: "🎯",
  navTitle: "目标、计划与委派",
  navTitleEn: "Goal, Plan & Delegate Modes",
  title: "目标、计划与委派",
  titleEn: "Goal, Plan & Delegate Modes",
  summary: "理解三种模式的调度、调用限制和验收边界。",
  summaryEn:
    "Understand scheduling, tool restrictions, and acceptance boundaries in the three modes.",
  contentZh: `
<h2 id="why-engineering-modes">按需要选择执行方式</h2>
<p>普通对话适合边做边核对；计划模式先整理方案；目标模式组织执行与审查循环；审查者模式把执行交给持久对话。以下说明针对提供这些能力的标准 pi，引擎不支持时不会获得同等工具与约束。</p>
<div class="doc-table-wrap"><table><thead><tr><th>需求</th><th>选择</th><th>你要核对什么</th></tr></thead><tbody><tr><td>先看范围与风险</td><td>计划</td><td>步骤、拟改文件与验收条件</td></tr><tr><td>按目标反复执行和审查</td><td>目标</td><td>目标、模型、轮数与审查证据</td></tr><tr><td>让执行对话持续工作</td><td>审查者</td><td>委派正文、工具结果与最终产物</td></tr></tbody></table></div>
<h2 id="goal-mode-2">用目标组织执行与审查</h2>
<ol><li>在<strong>设置 → 目标审查</strong>启用目标模式。</li><li>在目标条填写可验收目标，选择执行和审查模型；需要时先用向导收敛要求。</li><li>设置锁定与最大轮数，再点击<strong>发送</strong>。未锁定只执行一轮；锁定且轮数为 0 表示不设轮数上限，正数最多 50 轮。</li><li>跟踪执行与审查结果，查看产物和证据，必要时手动停止。</li></ol>
<pre><code class="language-text">目标：修复空查询触发接口报错。验收：空输入不发请求并显示提示；正常查询行为保留。
仅修改搜索相关文件，运行项目已有检查，并提供实际结果与改动路径。</code></pre>
<p>pass 表示审查通过，exhausted 表示轮数耗尽；停滞、重复错误、执行失败、失联或无有效审查结论等可能进入 blocked。审查结论依赖所给证据，不保证不存在遗漏。无上限会持续使用模型资源，初次建议设有限轮数。</p>
<h2 id="plan-mode">先只读规划，再实施</h2>
<p>在目标输入处填写需求后点击<strong>计划</strong>，开启只规划闸门。模型可用 <code>plan_update</code> 更新步骤看板；该工具本身不切换模式。计划模式会限制写入、非允许命令、派发、排程与终端输入，文件声明只允许 list。</p>
<pre><code class="language-text">先只读调研配置加载流程，不实施。
用 plan_update 列出步骤，每步说明证据、拟改文件、验收与回退方式，并列出仍需确认的条件。</code></pre>
<p>看板的<strong>实施</strong>关闭闸门并在当前对话继续；<strong>✨ 净室</strong>新建普通对话，传入步骤及可选目标。净室不复制完整调研历史，也不隔离工作目录；开始实施前确认接收方已有必要证据。</p>
<h2 id="modes-delegate-mode">审查者模式负责派发，执行对话负责落地</h2>
<p>在<strong>设置 → 目标审查 → 审查者模式（自动委派）</strong>开启后，后续请求交给同一个持久执行对话。主对话本轮通常不直接运行模型，完成时收到摘要；从左栏或审查者状态项打开执行全文核对。</p>
<p>该模式限制主对话直接写入、非只读命令与再次派发，但没有目标模式的自动验收循环。计划模式优先；退出计划后，仍开启的审查者模式恢复委派。</p>
<ul><li><strong>只更新看板却没执行：</strong>检查是否仍处于计划模式，使用实施入口。</li><li><strong>目标未完成就结束：</strong>核对锁定、轮数及 blocked / exhausted 原因。</li><li><strong>只看到摘要：</strong>打开持久执行对话查看完整工具记录。</li></ul>
<p>需要明确分工而非模式切换时，使用<a href="#subagents-and-delegation">子代理与任务委派</a>。</p>
`,
  contentEn: `
<h2 id="why-engineering-modes">Choose an execution workflow</h2>
<p>Ordinary chat supports incremental work and review. Plan mode prepares a proposal, goal mode coordinates execution/review rounds, and reviewer mode delegates execution to a persistent conversation. These instructions target standard pi with the relevant capabilities; unsupported engines do not gain equivalent tools or restrictions.</p>
<div class="doc-table-wrap"><table><thead><tr><th>Need</th><th>Choose</th><th>Verify</th></tr></thead><tbody><tr><td>Understand scope and risk first</td><td>Plan</td><td>Steps, proposed files, and acceptance criteria</td></tr><tr><td>Repeat execution and review toward a goal</td><td>Goal</td><td>Goal, models, round budget, and review evidence</td></tr><tr><td>Keep a dedicated executor working</td><td>Reviewer</td><td>Delegated transcript, tool results, and artifacts</td></tr></tbody></table></div>
<h2 id="goal-mode-2">Coordinate execution and review with a goal</h2>
<ol><li>Enable goal mode under <strong>Settings → Goal review</strong>.</li><li>Enter an acceptance-testable goal in the goal bar and select execution and review models. Use the wizard to refine requirements if needed.</li><li>Configure lock and maximum rounds, then <strong>Send</strong>. Unlocked runs once. Locked with 0 rounds has no round limit; positive limits allow up to 50.</li><li>Track execution and review, inspect artifacts and evidence, and stop manually when needed.</li></ol>
<pre><code class="language-text">Goal: fix the API error caused by an empty query. Acceptance: empty input sends no request and shows a hint; normal search behavior remains.
Change only search-related files, run existing project checks, and provide actual results and changed paths.</code></pre>
<p>pass means the review passed; exhausted means the round budget was consumed. Stagnation, repeated errors, execution failure, lost contact, or missing valid review verdicts can produce blocked. Verdicts depend on evidence and do not guarantee completeness. Unlimited rounds continue using model resources; start with a finite budget.</p>
<h2 id="plan-mode">Investigate read-only before implementation</h2>
<p>Enter a request at the goal input and choose <strong>Plan</strong> to enable the planning gate. The model can update the board with <code>plan_update</code>; that tool does not switch modes. Plan mode restricts writes, non-allowed commands, delegation, scheduling, and terminal input. File claims allow list only.</p>
<pre><code class="language-text">Investigate configuration loading read-only. Do not implement.
Use plan_update to list steps with evidence, proposed files, acceptance checks, rollback steps, and outstanding prerequisites.</code></pre>
<p><strong>Implement</strong> disables the gate and continues in the current conversation. <strong>✨ Cleanroom</strong> creates an ordinary conversation with the steps and optional goal. It does not copy all research history or isolate the working directory. Ensure the recipient has the required evidence before implementation.</p>
<h2 id="modes-delegate-mode">Reviewer mode delegates to a persistent executor</h2>
<p>Enable <strong>Settings → Goal review → Reviewer mode (automatic delegation)</strong> to forward subsequent requests to the same persistent execution conversation. The parent normally does not run its model for that turn and receives a completion summary. Open the full execution transcript from the run list or reviewer status entry.</p>
<p>The mode restricts direct parent writes, non-read-only commands, and further delegation, but does not provide goal mode's automatic acceptance loop. Plan mode takes precedence; leaving it resumes delegation if reviewer mode remains enabled.</p>
<ul><li><strong>Board updated without execution:</strong> check whether plan mode remains enabled and use Implement.</li><li><strong>Goal stopped incomplete:</strong> check lock, round budget, and blocked / exhausted reasons.</li><li><strong>Only a summary appears:</strong> open the persistent executor for full tool records.</li></ul>
<p>For explicit task splitting without a mode change, use <a href="#subagents-and-delegation">Subagents &amp; Delegation</a>.</p>
`,
};
