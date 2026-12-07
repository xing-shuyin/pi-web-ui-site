/** MCP & Page Actions */
export const ch14 = {
  id: "mcp-and-browser",
  group: "agent-modes",
  badge: "Chapter 14",
  icon: "🔌",
  navTitle: "MCP 与页面操作",
  navTitleEn: "MCP & Page Actions",
  title: "MCP 与页面操作",
  titleEn: "MCP & Page Actions",
  summary:
    "配置外部 MCP 工具，并通过 AI Browser 或 Page Picker 操作已授权页面。",
  summaryEn:
    "Configure external MCP tools and operate authorized pages through AI Browser or the Page Picker extension.",
  contentZh: `
<h2 id="what-is-mcp">把外部服务接成可调用工具</h2>
<p>MCP 用于连接外部工具服务，例如资料检索或业务系统。服务器提供的工具与权限由其实现和账号决定；连接成功不代表每个操作都有权限，也不代表数据只留在本机。先选择可信来源，了解会发送哪些内容。</p>
<p>以下 MCP 配置入口针对标准 pi。页面操作另有 AI Browser 和 Page Picker 两条路径，不需要为了读取页面先添加 MCP 服务器。桌面壳自己的浏览器、页面脚本注入、<code>.crx</code> 扩展与凭据保险库是另一套能力，见<a href="#builtin-browser-and-vault">内置浏览器与凭据保险库</a>。</p>
<h2 id="managing-mcp-servers">添加并验证一个服务器</h2>
<ol><li>打开<strong>设置 → MCP 服务器 → 添加</strong>，选择全局或项目范围。</li><li>本地 stdio 填实际命令、参数、工作目录和环境；HTTP 填服务 URL 与所需 headers。运行环境都以服务端为准。</li><li>保存后检查卡片连接状态与工具列表，再发一个范围小、只读的问题测试实际调用。</li><li>若需要 OAuth，使用服务器卡片的登录入口；远程回调可按提示粘贴完整 redirect URL。</li></ol>
<pre><code class="language-text">先列出当前已连接的 MCP 服务器和可用工具。
选择资料检索工具，只查询“开发环境准备”的说明并引用来源；不写入外部系统，不发送项目源码。</code></pre>
<p>项目 <code>.pi/mcp.json</code> 覆盖同名全局配置，实际路径以面板显示为准。无变化的服务不会无故重启；坏 JSON 会保留已有实例，但新配置仍需修正。HTTP OAuth 要求服务支持 discovery / registration，地址为 HTTPS 或 loopback HTTP。</p>
<h2 id="public-mcp-registry">从目录发现，按服务说明配置</h2>
<p>MCP 市场提供本地目录卡片搜索，选中后仍要核对命令、端点、账号与服务依赖。不要把目录卡当作已验证可用的远端服务，也不要把 token 写进可公开的项目配置。连接失败先检查进程、日志、URL 与认证，再检查工具是否被当前预设过滤。</p>
<h2 id="browser-page-control">选择一种页面操作方式</h2>
<div class="doc-table-wrap"><table><thead><tr><th>方式</th><th>准备步骤</th><th>工具目标</th></tr></thead><tbody><tr><td>AI Browser</td><td>在浏览器设置填写 Agent 服务地址并连接，开启“允许 AI 控制浏览器”，打开目标普通标签页。</td><td>先 pages，再用返回的 tabId；无需扩展。</td></tr><tr><td>Page Picker 扩展</td><td>安装扩展，在 keel 页面把它设为服务地址并授权宿主；在扩展选项“AI 操作页面”开启总开关、授权目标 origin，并保持目标页打开。</td><td>先 pages，再用已授权的 origin。</td></tr></tbody></table></div>
<p>Page Picker 的普通页面配对表不参与 AI 路由，不需要为 AI 操作做普通配对。截图、页面脚本与 <code>.crx</code> 安装各有独立开关与前提，属于内置浏览器那一页的范围；本页只讲如何选到一个可操作的页面。</p>
<pre><code class="language-text">只读取我已打开并授权的产品帮助页。先用 browser_page 的 pages 列出可访问页面。
选择返回的 tabId 或 origin，再读取标题与正文；不要提交表单或执行页面脚本。</code></pre>
<p><strong>pages 没有目标：</strong>检查连接、AI 控制开关、授权 origin 和标签页状态。<strong>同站多个标签页：</strong>AI Browser 用 tabId 区分。<strong>读取成功但截图或脚本失败：</strong>这通常是对应开关没开，去<a href="#builtin-browser-and-vault">内置浏览器与凭据保险库</a>核对截图、页面脚本与保险库各自的开关与前提，不要在本页反复重试。下一步了解<a href="#approval-and-security">审批与权限边界</a>。</p>
`,
  contentEn: `
<h2 id="what-is-mcp">Connect external services as tools</h2>
<p>MCP connects external tool services such as knowledge search or business systems. Available operations and permissions depend on the server and account. A successful connection does not authorize every action or guarantee that data stays local. Choose trusted sources and understand what will be sent.</p>
<p>The MCP settings below apply to standard pi. Page operations have separate AI Browser and Page Picker paths; reading a page does not require adding an MCP server first. The desktop shell's own browser, page-script injection, <code>.crx</code> extensions, and credential vault are a different capability; see <a href="#builtin-browser-and-vault">Built-in Browser &amp; Credential Vault</a>.</p>
<h2 id="managing-mcp-servers">Add and verify a server</h2>
<ol><li>Open <strong>Settings → MCP servers → Add</strong> and choose global or project scope.</li><li>For local stdio, enter the actual command, arguments, working directory, and environment. For HTTP, enter the service URL and required headers. Runtime paths belong to the server environment.</li><li>Save, inspect connection status and exposed tools, then test one small read-only request.</li><li>If OAuth is required, use the server card's login action. For a remote callback, paste the complete redirect URL when prompted.</li></ol>
<pre><code class="language-text">List connected MCP servers and available tools first.
Use a documentation-search tool to find development-environment preparation instructions and cite sources. Do not write to external systems or send project source code.</code></pre>
<p>Project <code>.pi/mcp.json</code> overrides same-named global entries; use the paths shown in the panel. Unchanged servers do not restart unnecessarily. Invalid JSON preserves existing instances, but the new configuration still needs correction. HTTP OAuth requires discovery / registration support and HTTPS or loopback HTTP.</p>
<h2 id="public-mcp-registry">Discover services, then follow their configuration requirements</h2>
<p>The MCP marketplace searches local catalog cards. Verify commands, endpoints, accounts, and dependencies after choosing a card. A catalog listing is not a verified live service. Keep tokens out of publicly shared project configuration. For failures, check process, logs, URL, and authentication, then whether the current preset filters the tools.</p>
<h2 id="browser-page-control">Choose a page operation method</h2>
<div class="doc-table-wrap"><table><thead><tr><th>Method</th><th>Setup</th><th>Tool target</th></tr></thead><tbody><tr><td>AI Browser</td><td>Set and connect the Agent service address in browser settings, enable “Allow AI to control the browser,” and open the target ordinary tab.</td><td>Call pages first, then use its tabId. No extension required.</td></tr><tr><td>Page Picker extension</td><td>Install it, set the keel page as the service address and authorize the host. In extension options under AI page operations, enable the main switch, authorize the target origin, and keep the target page open.</td><td>Call pages first, then use the authorized origin.</td></tr></tbody></table></div>
<p>Page Picker's ordinary pairing table does not route AI operations; ordinary page pairing is unnecessary for AI control. Screenshots, page scripts, and <code>.crx</code> installation each have their own switches and prerequisites and belong to the built-in browser guide. This page covers only choosing a page you can operate.</p>
<pre><code class="language-text">Read only the product-help page I have already opened and authorized. First call browser_page with pages to list accessible pages.
Choose the returned tabId or origin, then read the title and body. Do not submit forms or execute page scripts.</code></pre>
<p><strong>Target missing from pages:</strong> check connection, AI control, authorized origin, and tab state. <strong>Multiple tabs on one site:</strong> use tabId in AI Browser. <strong>Reads work but screenshots or scripts fail:</strong> the matching switch is usually off; check the screenshot, page-script, and vault switches in <a href="#builtin-browser-and-vault">Built-in Browser &amp; Credential Vault</a> instead of retrying here. Next, see <a href="#approval-and-security">Approval &amp; Security</a>.</p>
`,
};
