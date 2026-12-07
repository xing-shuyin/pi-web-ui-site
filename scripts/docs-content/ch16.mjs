export const ch16 = {
  id: "approval-and-security",
  group: "agent-modes",
  badge: "Guide",
  icon: "🛡️",
  navTitle: "工具审批与安全",
  navTitleEn: "Approval & Security",
  title: "工具审批与安全",
  titleEn: "Approval & Security",
  summary: "理解审批规则、放行范围与访问控制，按实际执行路径判断风险。",
  summaryEn:
    "Understand approval rules, permission scope and access controls for each execution path.",
  contentZh: `
<h2 id="why-security-matters">先确认谁在执行、哪些规则生效</h2>
<p>文件和命令使用服务端或 SSH 账户的权限，外部工具使用所配置账号。项目根目录、工具白名单和审批是不同层的控制，不能互相替代。执行前确认引擎、项目路径、账号和目标。</p>
<div class="doc-callout"><strong>聊天引擎的审批机制不同</strong><p>本页的工具审批规则主要对应标准 pi。Claude 聊天驱动默认跳过其 CLI 权限提示；Codex 聊天驱动使用不询问审批及 workspace-write 沙箱参数。它们不受 pi 的工具审批弹窗保护，应按对应 CLI 配置和实际启动参数判断权限。</p></div>
<p>通过<strong>新建 CLI 对话</strong>打开的<a href="#native-cli-workbench">原生 CLI 工作台</a>保留程序自身的权限交互，该入口不会额外添加跳过权限的参数，也不接入 Pi 工具审批。SSH CLI 使用远端账户的权限；操作前确认主机、路径和 CLI 自身的授权范围。</p>
<h2 id="three-tier-approval">配置规则并读懂一次审批</h2>
<ol><li>在<strong>设置 → 工具</strong>检查工具执行审批总开关；需要重新询问时撤销本对话放行。</li><li>在<strong>设置 → 审批规则</strong>配置 ask、deny 或 allow，先用无副作用的小任务验证是否按预期匹配。</li><li>出现弹窗时阅读工具名、命令、路径和原因。可批准、拒绝，或修改后放行；只有明确理解范围时才选择允许同类或本对话全部允许。</li><li>查看实际执行结果；批准不表示操作成功，也不会自动提供撤销。</li></ol>
<p>deny 规则在免弹窗判断前阻断。会话放行记忆只保存在内存，重启或新对话后失效。审批规则保存与会话记忆不是同一件事；更换引擎也不能假设沿用相同保护。</p>
<h2 id="high-risk-bash-alerts">按影响范围检查命令</h2>
<p>删除、覆盖、推送、安装、部署和网络请求可能改变项目以外的状态。检查变量展开、当前目录、通配符和目标服务，不要只读命令开头。根目录等额外检查会限制“允许同类”的免审资格，但不会阻止关闭审批或本对话全部允许。</p>
<pre><code class="language-text">先只读列出拟删除的构建产物及完整路径，解释为何可再生成。
不要删除、提交或推送。等我确认具体范围后再处理。</code></pre>
<p>如已执行错误命令，先停止后续动作，检查已完成的文件与外部变更，再选择恢复方式；停止、拒绝下一次审批或回退对话都不等于撤销已发生的副作用。</p>
<h2 id="security-access-sessions">访问会话：查看已登录设备并下线</h2>
<p>服务端用 <code>KEEL_TOKEN</code> 启用口令认证后，<strong>设置 → 对话 → 访问会话与登录</strong>会列出当前已登录的浏览器会话；没启用认证时这一块不显示。列表标出当前设备，并显示 IP 与 User-Agent（可用时），数量就是当前有效会话数。</p>
<ol><li><strong>退出登录</strong>只结束当前这条会话：本机保存的口令被清掉，页面刷新后需要重新输入口令。</li><li>单条<strong>下线</strong>吊销对应设备；吊销当前设备等同于退出登录，其他设备下一次请求会被要求重新登录。</li><li><strong>全部下线</strong>吊销所有会话（例如怀疑口令泄露时），本机同样会清掉口令。</li></ol>
<p>列表里显示的不是主口令：浏览器持有一条随机会话 ID，公开列表只给出它的单向摘要，不会把别的设备令牌交给前端；会话随请求滑动续期（默认 7 天），数量有上限，超出时按最久未活跃淘汰。吊销的是登录凭证，不会回滚已写入的文件，也不会撤销已完成的工具调用。</p>
<p>凭据保险库是另一套边界：内置浏览器保存的密码、TOTP 与 Passkey 既不是这里的登录会话，也不随「全部下线」被清除，见<a href="#builtin-browser-and-vault">内置浏览器与凭据保险库</a>。</p>
<h2 id="six-security-boundaries">逐层核对边界</h2>
<div class="doc-table-wrap"><table><thead><tr><th>边界</th><th>实际作用与限制</th></tr></thead><tbody><tr><td>服务访问</td><td>监听地址、访问口令、Host / Origin 控制谁能连接；不限定模型可修改哪些文件。</td></tr><tr><td>项目与账户</td><td>根目录用于定位；绝对路径可到项目外，最终受操作系统账号权限约束。</td></tr><tr><td>工具预设与模式</td><td>过滤可用工具或操作；应核对引擎和当前模式，不等于系统级隔离。</td></tr><tr><td>审批规则</td><td>按当前匹配规则询问或阻断；放行后仍需审阅实际结果。</td></tr><tr><td>插件与 MCP</td><td>代码与外部服务有自己的权限和数据流；安装、连接、工具执行不是一次统一授权。</td></tr><tr><td>浏览器控制</td><td>AI 控制、目标 origin、脚本和截图各有前提，不能由工具加载自动授予。</td></tr></tbody></table></div>
<p><strong>没有弹窗：</strong>检查当前引擎、总开关、会话放行和规则。<strong>已允许仍失败：</strong>检查账号权限、依赖、网络及工具返回，不要把审批当作认证。部署访问设置见<a href="#plugin-sdk-and-deployment">SDK 与部署</a>，插件授权见<a href="#plugins-marketplace">插件管理</a>。</p>
`,
  contentEn: `
<h2 id="why-security-matters">Identify the executor and active rules</h2>
<p>Files and commands use the server or SSH account's permissions; external tools use their configured accounts. Project roots, tool allowlists, and approvals control different layers. Verify engine, project path, account, and target before execution.</p>
<div class="doc-callout"><strong>Approval behavior differs by chat engine</strong><p>The tool approval rules on this page primarily apply to standard pi. The Claude chat driver skips its CLI permission prompts by default. The Codex chat driver uses no-approval and workspace-write sandbox arguments. They are not protected by pi's tool approval dialogs; inspect their CLI configuration and actual launch arguments.</p></div>
<p>The <a href="#native-cli-workbench">native CLI workbench</a> opened through <strong>New CLI conversation</strong> retains the program's own permission interactions. This entry does not add permission-bypass arguments or use Pi tool approvals. SSH CLIs use the remote account's permissions; verify the host, path, and CLI authorization scope before acting.</p>
<h2 id="three-tier-approval">Configure rules and inspect an approval</h2>
<ol><li>Check the tool execution approval switch under <strong>Settings → Tools</strong>. Revoke conversation-wide permission when you want prompts again.</li><li>Configure ask, deny, or allow under <strong>Settings → Approval rules</strong>. Verify matching with a small task without side effects.</li><li>Read the tool name, command, path, and reason in a prompt. Approve, reject, or edit before allowing. Choose similar-operation or conversation-wide allowance only when you understand its scope.</li><li>Inspect the actual result. Approval does not imply success or provide automatic undo.</li></ol>
<p>deny rules block before prompt suppression is considered. Conversation allowances live in memory and expire on restart or in a new conversation. Saved rules and session memory are separate. Do not assume another engine uses the same protections.</p>
<h2 id="high-risk-bash-alerts">Inspect the full scope of a command</h2>
<p>Deletion, overwrites, pushes, installations, deployments, and network calls can affect state beyond the project. Check variable expansion, working directory, wildcards, and target service rather than only the command prefix. Extra checks for root paths and similar risks limit eligibility for similar-operation allowance; they do not prevent disabling approval or allowing all in the conversation.</p>
<pre><code class="language-text">First list the proposed generated build files for deletion, with full paths, read-only. Explain why each can be regenerated.
Do not delete, commit, or push. Wait for confirmation of the specific scope.</code></pre>
<p>After an incorrect command, stop further actions, inspect completed file and external changes, then choose a recovery method. Stopping, rejecting the next prompt, or rolling back history does not undo existing side effects.</p>
<h2 id="security-access-sessions">Access sessions: review signed-in devices and revoke them</h2>
<p>When the server enables token auth with <code>KEEL_TOKEN</code>, <strong>Settings → Conversation → Access sessions &amp; sign-in</strong> lists the browser sessions currently signed in; the section is hidden when authentication is off. The list marks the current device and shows IP and User-Agent when available; the count is the number of active sessions.</p>
<ol><li><strong>Sign out</strong> ends only the current session: the token stored in this browser is cleared, and a reload asks for the token again.</li><li>Revoking a single entry signs that device out. Revoking the current device behaves like signing out; other devices are asked to sign in on their next request.</li><li><strong>Sign out all</strong> revokes every session, for example when you suspect the token leaked, and clears the token in this browser too.</li></ol>
<p>The list never exposes the master token: the browser holds a random session ID, the public list carries only a one-way digest of it, and other devices' tokens are never sent to the frontend. Sessions slide forward on each request (seven days by default) and have a count cap that evicts the least recently active entry. Revocation covers sign-in credentials only; it does not roll back files already written or undo completed tool calls.</p>
<p>The credential vault is a separate boundary: passwords, TOTP secrets and passkeys stored by the built-in browser are not these sign-in sessions and are not cleared by signing out all. See <a href="#builtin-browser-and-vault">Built-in Browser &amp; Credential Vault</a>.</p>
<h2 id="six-security-boundaries">Check each boundary separately</h2>
<div class="doc-table-wrap"><table><thead><tr><th>Boundary</th><th>Effect and limit</th></tr></thead><tbody><tr><td>Service access</td><td>Listen address, token, and Host / Origin control connections, not which files the model can edit.</td></tr><tr><td>Project and account</td><td>Roots locate work; absolute paths can leave the project, subject to operating-system permissions.</td></tr><tr><td>Tool presets and modes</td><td>Filter tools or operations. Verify engine and mode; this is not OS-level isolation.</td></tr><tr><td>Approval rules</td><td>Ask or block according to matching rules. Inspect results after allowing.</td></tr><tr><td>Plugins and MCP</td><td>Code and external services have their own permissions and data flows. Installation, connection, and tool execution are separate authorizations.</td></tr><tr><td>Browser control</td><td>AI control, target origin, scripts, and screenshots have separate prerequisites that tool loading cannot grant.</td></tr></tbody></table></div>
<p><strong>No prompt:</strong> inspect engine, master switch, conversation allowance, and rules. <strong>Allowed but failed:</strong> check account permissions, dependencies, network, and tool errors; approval is not authentication. See <a href="#plugin-sdk-and-deployment">SDK &amp; Deployment</a> for access settings and <a href="#plugins-marketplace">Plugin Management</a> for plugin authorization.</p>
`,
};
