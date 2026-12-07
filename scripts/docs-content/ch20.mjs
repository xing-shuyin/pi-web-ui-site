export const ch20 = {
  id: "plugin-sdk-and-deployment",
  group: "extensibility",
  badge: "Guide",
  icon: "🚀",
  navTitle: "插件开发与部署",
  navTitleEn: "Plugin Development & Deployment",
  title: "插件开发与部署",
  titleEn: "Plugin Development & Deployment",
  summary: "使用宿主生命周期编写插件，并核对守护服务、Docker 与反向代理配置。",
  summaryEn:
    "Build plugins around the host lifecycle and configure daemon services, Docker and reverse proxies.",
  contentZh: `
<h2 id="plugin-sdk-quickstart">生成并验证最小插件</h2>
<p>先用脚手架生成当前宿主支持的结构，再扩展能力。以下命令默认写入 <code>&lt;dataDir&gt;/plugins/my-plugin</code>（<code>&lt;dataDir&gt;</code> 默认 <code>~/.keel</code>）；minimal 模板无权限，另有 ui-slot、agent-tool 和 renderer 模板。</p>
<pre><code class="language-bash">keel plugin create my-plugin --template minimal</code></pre>
<ol><li>查看生成的 README 与 <code>manifest.json</code>。API v2 需要 <code>permissions</code> 字段，即使为空数组。</li><li>服务端入口固定为 <code>index.mjs</code>，客户端入口为 <code>client/entry.mjs</code>，不是在 manifest 任意指定路径。</li><li>修改后刷新浏览器或重载插件，查看激活日志，验证启用、禁用与再次启用。</li></ol>
<p>服务端导出带 <code>activate(host)</code> 的对象；客户端导出带 <code>mount(el, ctx)</code> 的对象并返回清理函数。客户端只能使用浏览器兼容代码，SDK 与依赖需放在可访问的 client 目录内。计时器、监听器与连接都要登记清理，例如服务端：</p>
<pre><code class="language-javascript">export default {
  activate(host) {
    const timer = setInterval(() =&gt; host.log("tick"), 60000);
    host.effect("timer", () =&gt; clearInterval(timer));
  }
};</code></pre>
<p>宿主在禁用、重载或激活失败时逆序清理已登记资源；插件自建但未登记的资源仍由插件负责。先核对当前 <a href="https://github.com/xing-shuyin/keel/tree/main/plugin-sdk">SDK 文档与示例</a>，再添加所需权限。</p>
<h2 id="production-daemon">把验证过的配置安装为服务</h2>
<p>先以前台运行确认工作区、模型和认证有效，再安装服务。下面的路径是示例，替换为真实项目和数据目录：</p>
<pre><code class="language-bash">keel server install --cwd /path/to/project --data-dir /path/to/keel-data
keel server status
keel server restart</code></pre>
<p>服务数据默认在 <code>~/.keel</code>（旧 <code>~/.pi-web</code> 首次启动自动迁移）；<code>server install</code> 的 <code>--cwd</code> 只设进程工作目录，打开的项目按该数据目录上次的选择恢复，安装后在界面核对。Linux 使用系统级 systemd unit 并可能调用 sudo；macOS 使用 LaunchAgent；Windows 使用当前用户登录自启，不是系统服务。工作区没有专属环境变量：旧脚本里的 <code>PI_WEB_CWD</code> / <code>KEEL_CWD</code> 不会被服务读取，请在界面里选项目（<code>--cwd</code> 只影响进程工作目录）。</p>
<p>核对服务账户、路径、日志、模型登录与访问口令。口令通过环境变量配置，不用普通启动参数；Linux 安装会专门持久化口令，不应假定 macOS / Windows 自动继承安装 shell 的全部环境。输出配置或日志可能含凭据，分享前检查。</p>
<h2 id="production-docker">用源码 Compose 配置持久化目录</h2>
<p>先取得 keel 源码，在根目录检查 <code>docker-compose.yml</code>。把访问口令默认值 <code>change-me</code> 改成自己的值；按需把项目目录挂载到 <code>/workspace</code>，并在容器启动参数里加 <code>--cwd /workspace</code>（环境变量不设置工作区），另挂模型配置或凭据目录。然后执行：</p>
<pre><code class="language-bash">docker compose up -d --build
docker compose ps
docker compose logs --tail=100 pi-web-ui</code></pre>
<p>数据卷位于 <code>/app/.pi-web</code>，不自动包含项目或 Agent 凭据。容器需 <code>KEEL_HOST=0.0.0.0</code> 才能通过端口映射访问，运行用户为 node，挂载目录需可读写。先测试写文件和重建后的持久化，再按目录分别备份。</p>
<h2 id="production-nginx">同时代理页面与 WebSocket</h2>
<p>反向代理转发到本机服务，例如 <code>127.0.0.1:8787</code>，并配置 HTTPS。Nginx 的 location 核心配置示例如下；替换 upstream 并按实际拓扑调整：</p>
<pre><code class="language-nginx">location / {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $http_host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 3600s;
}</code></pre>
<p>使用 <code>$http_host</code> 保留端口，以便来源校验。子路径部署参照源码 <code>deploy/nginx-subpath.conf</code>，替换 LAN IP 等占位值；PROXY protocol 仅在上游确实发送时使用，不能整份照搬。</p>
<h2 id="security-best-practices">上线前做一次完整验收</h2>
<ol><li>核对监听地址、访问口令与 <code>KEEL_ALLOW_HOSTS</code>。HTTP 配置口令后可跳过 Host 限制；WebSocket 仍核对已配置的 Host 白名单以及 Origin 主机与端口。</li><li>通过对外地址测试页面、一次真实聊天、终端及所需文件操作。页面打开不代表 WebSocket 正常。</li><li>重启服务或重建容器，确认会话、插件配置和项目成果仍在，且模型认证可用。</li><li>记录备份目录和恢复步骤，做一次恢复演练；不要把仅备份数据卷当作完整项目备份。</li></ol>
<p><strong>页面有、对话断：</strong>检查 WS 升级与 Host / Origin。<strong>前台能用、服务失败：</strong>检查运行账号、CLI 登录及环境。<strong>容器不能写：</strong>检查挂载权限和 node 用户。权限选择见<a href="#approval-and-security">审批与安全</a>。</p>
`,
  contentEn: `
<h2 id="plugin-sdk-quickstart">Generate and verify a minimal plugin</h2>
<p>Start from a scaffold supported by the current host. This command writes to <code>&lt;dataDir&gt;/plugins/my-plugin</code> by default (<code>&lt;dataDir&gt;</code> defaults to <code>~/.keel</code>). The minimal template requests no permissions; ui-slot, agent-tool, and renderer templates are also available.</p>
<pre><code class="language-bash">keel plugin create my-plugin --template minimal</code></pre>
<ol><li>Read the generated README and <code>manifest.json</code>. API v2 requires <code>permissions</code>, even as an empty array.</li><li>Server and client entries are fixed at <code>index.mjs</code> and <code>client/entry.mjs</code>, rather than arbitrary manifest paths.</li><li>After editing, refresh or reload plugins, inspect activation logs, and test enable, disable, and re-enable.</li></ol>
<p>The server exports an object with <code>activate(host)</code>. The client exports <code>mount(el, ctx)</code> and returns cleanup. Client code must be browser-compatible, with SDK and dependencies inside the accessible client directory. Register cleanup for timers, listeners, and connections. For example, server-side:</p>
<pre><code class="language-javascript">export default {
  activate(host) {
    const timer = setInterval(() =&gt; host.log("tick"), 60000);
    host.effect("timer", () =&gt; clearInterval(timer));
  }
};</code></pre>
<p>The host cleans registered resources in reverse order on disable, reload, or activation failure. Plugins remain responsible for unregistered custom resources. Consult the current <a href="https://github.com/xing-shuyin/keel/tree/main/plugin-sdk">SDK documentation and examples</a> before adding permissions.</p>
<h2 id="production-daemon">Install a verified configuration as a service</h2>
<p>Verify workspace, model, and authentication in foreground mode first. Replace these example paths with your real project and data directory:</p>
<pre><code class="language-bash">keel server install --cwd /path/to/project --data-dir /path/to/keel-data
keel server status
keel server restart</code></pre>
<p>Service data defaults to <code>~/.keel</code> (a legacy <code>~/.pi-web</code> migrates on first start). For <code>server install</code>, <code>--cwd</code> only sets the process working directory, and the open project follows the last selection in that data directory; verify it in the UI after installing. Linux uses a system-level systemd unit and may invoke sudo. macOS uses a LaunchAgent. Windows uses current-user login startup rather than a system service. There is no dedicated workspace environment variable: the service ignores <code>PI_WEB_CWD</code> / <code>KEEL_CWD</code> from older scripts, so pick the project in the UI (<code>--cwd</code> only affects the process working directory).</p>
<p>Verify the service account, paths, logs, model login, and access token. Configure the token through its environment variable rather than ordinary startup flags. Linux installation explicitly persists it; do not assume macOS / Windows preserve the entire installation shell environment. Inspect configuration output and logs for credentials before sharing.</p>
<h2 id="production-docker">Configure persistent directories with source Compose</h2>
<p>Obtain the keel source and inspect <code>docker-compose.yml</code> at its root. Replace the default <code>change-me</code> access token. Mount your project at <code>/workspace</code> and add <code>--cwd /workspace</code> to the container command (environment variables do not set the workspace); mount model configuration or credentials separately. Then run:</p>
<pre><code class="language-bash">docker compose up -d --build
docker compose ps
docker compose logs --tail=100 pi-web-ui</code></pre>
<p>The data volume is mounted at <code>/app/.pi-web</code>; it does not automatically contain your project or Agent credentials. <code>KEEL_HOST=0.0.0.0</code> is required for mapped-port access. The container runs as node, so mounts need appropriate access. Test writes and persistence after recreation, then back up each directory.</p>
<h2 id="production-nginx">Proxy both pages and WebSockets</h2>
<p>Proxy to the local service, for example <code>127.0.0.1:8787</code>, and configure HTTPS. These are the core Nginx location directives; replace the upstream and adapt to your topology:</p>
<pre><code class="language-nginx">location / {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $http_host;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_read_timeout 3600s;
}</code></pre>
<p>Use <code>$http_host</code> to preserve ports for origin checks. For subpaths, consult <code>deploy/nginx-subpath.conf</code> in the source and replace LAN IP placeholders. Enable PROXY protocol only when the upstream actually sends it; do not copy the whole topology unchanged.</p>
<h2 id="security-best-practices">Verify the deployment end to end</h2>
<ol><li>Check listen address, access token, and <code>KEEL_ALLOW_HOSTS</code>. An HTTP token can bypass Host restrictions, while WebSockets still check a configured Host allowlist and Origin host/port.</li><li>Test the public address with a page load, real chat, terminal, and required file operations. A loaded page does not prove WebSocket connectivity.</li><li>Restart the service or recreate the container and verify conversations, plugin settings, project output, and model authentication.</li><li>Document backup locations and restoration, then rehearse recovery. The data volume alone is not a complete project backup.</li></ol>
<p><strong>Page works, chat disconnects:</strong> check WS upgrade and Host / Origin. <strong>Foreground works, service fails:</strong> check account, CLI login, and environment. <strong>Container cannot write:</strong> inspect mount permissions and the node user. See <a href="#approval-and-security">Approval &amp; Security</a> for permission choices.</p>
`,
};
