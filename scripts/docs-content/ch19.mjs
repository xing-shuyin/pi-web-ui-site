export const ch19 = {
  id: "plugins-marketplace",
  group: "extensibility",
  badge: "Guide",
  icon: "🧩",
  navTitle: "插件管理",
  navTitleEn: "Plugin Management",
  title: "插件管理",
  titleEn: "Plugin Management",
  summary: "查找、安装和管理插件，按权限与依赖选择扩展能力。",
  summaryEn:
    "Find, install and manage plugins according to their permissions and dependencies.",
  contentZh: `
<h2 id="why-plugins-matter">按任务选择可信插件</h2>
<p>插件可以增加工具、设置、界面入口和外部集成。在<strong>设置 → 界面插件</strong>查看市场与已安装列表，先读来源、系统支持、依赖与权限，再决定安装。目录里有条目不代表已经安装或启用。</p>
<p>插件运行的服务端代码与浏览器代码具有不同能力；声明权限不等于所有行为都会逐项弹窗。先在练习项目用小任务测试，不要把插件市场当作代码审计保证。</p>
<h2 id="top-featured-plugins">用一个明确需求选择扩展</h2>
<div class="doc-table-wrap"><table><thead><tr><th>需求</th><th>可查看的插件</th><th>先核对</th></tr></thead><tbody><tr><td>编辑器集成</td><td><code>vscode-editor</code></td><td>支持的平台、编辑器连接方式和项目路径</td></tr><tr><td>数据库操作</td><td><code>db-client</code></td><td>驱动、连接参数和账号权限，先试只读查询</td></tr><tr><td>远程文件传输</td><td><code>sftp</code></td><td>远端身份、路径和传输依赖，先传练习文件</td></tr></tbody></table></div>
<p>浏览器、桌面自动化或消息通道可能还需辅助进程、扩展、登录或配对；按该插件当前说明配置，不能套用同类插件的工具名。只安装本次任务需要的扩展。</p>
<h2 id="install-and-manage-plugins">完成安装、授权与验证</h2>
<ol><li>打开<strong>设置 → 界面插件 → 市场</strong>，选择安装或更新，核对仓库来源。</li><li>确认安装授权后观察后台日志。安装器需要访问 GitHub；拒绝或授权超时不会开始安装。</li><li>成功后会重新扫描插件。在<strong>已安装</strong>列表确认启用状态，填写所需配置；按提示处理重载。</li><li>确认预期入口和工具出现，再运行一个范围小的测试。可从已安装列表查看目录并撤销相关能力授权。</li></ol>
<pre><code class="language-text">检查刚启用的数据库插件暴露了哪些工具及连接状态。
先只读列出可用数据库，不创建、更新或删除记录；缺少配置时报告具体字段，不猜凭据。</code></pre>
<p>界面自定义安装来源使用 <code>owner/repo[/subdir][#ref]</code>；本地目录、指定分支或仓库内子目录也可用 CLI 安装：</p>
<pre><code class="language-bash">keel install owner/repo
keel install https://github.com/owner/repo/tree/main/sub/dir
keel install /path/to/plugin-dir --name my-plugin
keel plugins</code></pre>
<p>不要把 npm 包名当作安装来源。托管模式 <code>KEEL_MANAGED=1</code> 禁止网页安装与更新。</p>
<p>记住安装授权只对应安装器访问 GitHub 的网络权限，不等于授予插件全部能力。普通声明权限在首次激活时可能是事后通知；DOM 完全访问另有独立同意入口。</p>
<ul><li><strong>安装失败：</strong>看后台日志，检查仓库格式、ref、网络和托管限制。</li><li><strong>已安装但没入口：</strong>检查启用、重载、依赖、平台支持与工具预设过滤。</li><li><strong>连接失败：</strong>检查插件自己的账号、服务与配置，不要重复安装掩盖认证错误。</li><li><strong>停用后仍有外部进程：</strong>宿主清理已登记资源，自建或外部资源仍需按插件说明处理。</li></ul>
<p>升级前备份必要配置并阅读变更，反馈问题时移除凭据。要自己开发插件，继续阅读<a href="#plugin-sdk-and-deployment">插件 SDK 与部署</a>。</p>
`,
  contentEn: `
<h2 id="why-plugins-matter">Choose trusted plugins for a task</h2>
<p>Plugins add tools, settings, interface entries, and integrations. Browse marketplace and installed lists under <strong>Settings → UI plugins</strong>. Review source, platform support, dependencies, and permissions before installing. A catalog entry does not imply installation or enablement.</p>
<p>Server-side and browser-side plugin code have different capabilities. Declared permissions do not mean every behavior prompts individually. Test a small task in a practice project; the marketplace is not a guarantee of code review.</p>
<h2 id="top-featured-plugins">Choose an extension for a specific need</h2>
<div class="doc-table-wrap"><table><thead><tr><th>Need</th><th>Plugin to inspect</th><th>Check first</th></tr></thead><tbody><tr><td>Editor integration</td><td><code>vscode-editor</code></td><td>Platform support, editor connection, and project path</td></tr><tr><td>Database work</td><td><code>db-client</code></td><td>Driver, connection settings, and account permissions; start read-only</td></tr><tr><td>Remote file transfer</td><td><code>sftp</code></td><td>Remote identity, paths, and dependencies; start with a practice file</td></tr></tbody></table></div>
<p>Browser or desktop automation and messaging channels may require helper processes, extensions, login, or pairing. Follow the specific plugin's current instructions rather than reusing another plugin's tool names. Install only what the task needs.</p>
<h2 id="install-and-manage-plugins">Install, authorize, and verify</h2>
<ol><li>Open <strong>Settings → UI plugins → Marketplace</strong>, choose install or update, and verify the repository source.</li><li>Confirm installation authorization and inspect background logs. The installer needs GitHub access; rejection or authorization timeout prevents installation.</li><li>Success triggers a rescan. Check enablement in <strong>Installed</strong>, supply required settings, and reload if prompted.</li><li>Verify expected entries and tools, then test a small operation. The installed list also exposes directories and capability-permission revocation.</li></ol>
<pre><code class="language-text">Inspect tools and connection status exposed by the newly enabled database plugin.
List available databases read-only. Do not create, update, or delete records. Report missing configuration fields without guessing credentials.</code></pre>
<p>Custom UI installation sources use <code>owner/repo[/subdir][#ref]</code>; local directories, specific branches, or a subdirectory inside a repository can also be installed through the CLI:</p>
<pre><code class="language-bash">keel install owner/repo
keel install https://github.com/owner/repo/tree/main/sub/dir
keel install /path/to/plugin-dir --name my-plugin
keel plugins</code></pre>
<p>npm package names are not supported installation sources. Managed mode <code>KEEL_MANAGED=1</code> disables web installation and updates.</p>
<p>Remembering installation authorization grants the installer's GitHub network access, not every plugin capability. Ordinary declared permissions may produce a notification after first activation. Full DOM access has a separate consent gate.</p>
<ul><li><strong>Installation fails:</strong> inspect logs, repository syntax, ref, network, and managed-mode restrictions.</li><li><strong>Installed but absent:</strong> check enablement, reload, dependencies, platform, and tool-preset filtering.</li><li><strong>Connection fails:</strong> inspect the plugin's own account, service, and settings rather than reinstalling over an authentication error.</li><li><strong>External process survives disablement:</strong> the host cleans registered resources; follow plugin instructions for custom or external resources.</li></ul>
<p>Back up needed settings and review changes before updating. Remove credentials from issue reports. For development, continue with <a href="#plugin-sdk-and-deployment">Plugin SDK &amp; Deployment</a>.</p>
`,
};
