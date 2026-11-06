// The four-step guide reuses the complete reference sections from ch02.
// Existing anchor IDs remain available inside the relevant route or disclosure.
export function installationGuide(lang, reference) {
  const t = (zh, en) => (lang === "zh" ? zh : en);
  const sections = new Map(
    [
      ...reference.matchAll(
        /<h2 id="([^"]+)">([^<]+)<\/h2>([\s\S]*?)(?=<h2 id="|$)/g,
      ),
    ].map(([, id, title, body]) => [id, { title, body }]),
  );
  const get = (id) => {
    const section = sections.get(id);
    if (!section) throw new Error(`Missing installation reference: ${id}`);
    return section;
  };
  const details = (id, label) => {
    const { title, body } = get(id);
    return `<details class="install-reference"><summary>${label || title}</summary><div class="install-reference-body"><h3 id="${id}">${title}</h3>${body}</div></details>`;
  };
  const done = (text) =>
    `<p class="install-check"><span aria-hidden="true">✓</span><span><strong>${t("完成标准", "Check your progress")}</strong> ${text}</span></p>`;
  const dimensions = {
    project: [1425, 1020],
    models: [1470, 1161],
    composer: [1086, 173],
  };
  const figure = (name, alt, caption) => {
    const [width, height] = dimensions[name];
    return `<figure class="doc-figure install-figure"><img src="./assets/installation/${name}.webp" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async" /><figcaption>${caption}</figcaption></figure>`;
  };
  const releases = "https://github.com/xing-shuyin/pi-web-ui/releases/latest";

  return `<div class="install-guide" data-install-guide>
<p class="install-intro">${t("开始前，准备一个项目目录，以及可用的模型账号或 API 凭据。每一步都有完成标准，可以按自己的速度跟着做。", "Before you begin, have a project folder and a working model account or API credentials ready. Each step includes a progress check so you can work at your own pace.")}</p>
<h2 id="installation-prerequisites">${t("先选一种安装方式", "Choose your installation method")}</h2>
<div class="install-routes" role="group" aria-label="${t("安装方式", "Installation method")}">
<button type="button" class="install-route-button" data-install-route-button="desktop" aria-pressed="true"><span class="install-route-label">${t("桌面应用", "Desktop app")}<span class="install-route-tag">${t("推荐入门", "START HERE")}</span></span><span>${t("下载并打开应用，通过独立窗口使用。", "Download and open the app in its own window.")}</span><small>${t("打开主程序无需单独安装 Node.js。", "No separate Node.js install needed to open the app.")}</small></button>
<button type="button" class="install-route-button" data-install-route-button="cli" aria-pressed="false"><span class="install-route-label">${t("命令行", "Command line")}</span><span>${t("从项目目录启动，通过浏览器使用。", "Launch from your project folder and use your browser.")}</span><small>${t("需要 Node.js ≥ 22.19.0、npm 与平台依赖。", "Requires Node.js ≥ 22.19.0, npm and platform dependencies.")}</small></button>
</div>
<nav class="install-roadmap" aria-label="${t("安装步骤", "Installation steps")}">
<a href="#install-start"><span>01</span>${t("安装并启动", "Install & launch")}</a>
<a href="#install-project"><span>02</span>${t("选择项目", "Choose a project")}</a>
<a href="#first-setup-wizard"><span>03</span>${t("连接模型", "Connect a model")}</a>
<a href="#install-first-reply"><span>04</span>${t("收到首次回复", "Get your first reply")}</a>
</nav>

<h2 id="install-start">${t("01 · 安装并启动", "01 · Install and launch")}</h2>
<div data-install-route="desktop">
<h3 id="desktop-releases-download">${t("下载桌面应用", "Download the desktop app")}</h3>
<div class="install-platform-select"><label for="install-platform">${t("你的系统", "Your operating system")}</label><select id="install-platform"><option value="windows">Windows</option><option value="macos">macOS</option><option value="linux">Linux</option></select></div>
<div class="install-platform" data-install-platform="windows"><p>${t('在发布页选择 Windows 的 <code>Setup.exe</code> 安装包，下载后运行安装程序，再打开 pi-web-ui。想解压即用？查看下方的 <a href="#windows-portable-install">Windows 便携版</a>。', 'On the release page, choose the Windows <code>Setup.exe</code> installer. Download and run it, then open pi-web-ui. For an extract-and-run option, see <a href="#windows-portable-install">Windows portable</a> below.')}</p></div>
<div class="install-platform" data-install-platform="macos"><p>${t("在发布页选择适合芯片架构的 <code>.dmg</code>：Apple Silicon 选择 arm64，Intel 选择 x64。打开磁盘映像，将应用拖入「应用程序」，再打开 pi-web-ui。", "Choose the <code>.dmg</code> for your chip: arm64 for Apple Silicon, x64 for Intel. Open the disk image, drag the app into Applications, then open pi-web-ui.")}</p></div>
<div class="install-platform" data-install-platform="linux"><p>${t("在发布页选择与你系统架构匹配的 <code>.AppImage</code>。下载后赋予文件执行权限，再打开它。文件名、架构与可用格式以本次发布资产为准。", "Choose the <code>.AppImage</code> matching your architecture. Make the downloaded file executable, then open it. File names, architectures and available formats depend on the release assets.")}</p><pre><code class="language-bash"># ${t("将路径换成实际下载的文件", "Replace this path with your downloaded file")}
chmod +x ./pi-web-ui-*.AppImage
./pi-web-ui-*.AppImage</code></pre></div>
<p><a class="install-download" href="${releases}" target="_blank" rel="noreferrer">${t("打开发布下载页", "Open release downloads")} <span aria-hidden="true">↗</span></a></p>
<p class="install-note">${t("安装包按系统与架构区分。当前桌面包未签名；遇到系统拦截、Linux 依赖或启动问题，展开下面的说明。插件、Git 与外部命令可能需要额外工具。", "Choose the asset for your system and architecture. Current desktop builds are unsigned; expand the notes below for OS warnings, Linux dependencies or launch issues. Plugins, Git and external commands may require additional tools.")}</p>
<details class="install-reference"><summary>${t("安装包说明与启动排查", "Package details and launch troubleshooting")}</summary><div class="install-reference-body">${get("desktop-releases-download").body}</div></details>
${done(t("看到 pi-web-ui 应用窗口。", "You can see the pi-web-ui application window."))}
</div>

<div data-install-route="cli">
<h3 id="npm-install">${t("先检查环境，再安装", "Check your environment, then install")}</h3>
<p>${t('需要 <a href="https://nodejs.org/" target="_blank" rel="noreferrer">Node.js ≥ 22.19.0</a> 和 npm。在终端检查版本；如果版本不足，先升级 Node.js。', 'Install <a href="https://nodejs.org/" target="_blank" rel="noreferrer">Node.js ≥ 22.19.0</a> and npm. Check their versions in your terminal; upgrade Node.js first if necessary.')}</p>
<pre><code class="language-bash">node --version
npm --version</code></pre>
<p>${t("安装前准备对应平台工具：Windows 需要 Git for Windows / Git Bash；Linux 原生模块构建需要 Python 3、make 和 C++ 编译器。其他平台与完整命令见下方说明。", "Prepare your platform tools before installing: Windows needs Git for Windows / Git Bash; Linux native builds need Python 3, make and a C++ compiler. Expand the notes below for full commands and other platforms.")}</p>
${details("platform-specifics", t("查看平台前置条件与准备命令", "Platform prerequisites and preparation commands"))}
<p>${t("在准备作为工作区的<strong>项目目录</strong>中执行：", "Run these commands in the <strong>project folder</strong> you want to use as your workspace:")}</p>
<pre><code class="language-bash">npm install -g pi-web-ui@latest
pi-web-ui</code></pre>
<p>${t("启动后会尝试打开浏览器。如果没有打开，请访问终端显示的本机地址，默认是 <code>http://localhost:8787</code>。前台运行时保持终端开启，按 <code>Ctrl+C</code> 停止。", "The launcher attempts to open your browser. If it does not, open the local URL printed in the terminal; the default is <code>http://localhost:8787</code>. Keep the terminal open while running in the foreground; press <code>Ctrl+C</code> to stop.")}</p>
<details class="install-reference"><summary>${t("只想试用？查看 npx 与其他安装说明", "Just trying it out? npx and additional installation notes")}</summary><div class="install-reference-body">${get("npm-install").body}</div></details>
${details("npm-12-native-scripts", t("npm 12+ 阻止依赖脚本，或 node-pty 安装失败？", "npm 12+ blocked dependency scripts, or node-pty failed to install?"))}
${done(t("浏览器显示 pi-web-ui 工作台。", "The pi-web-ui workspace opens in your browser."))}
</div>

<h2 id="install-project">${t("02 · 选择你的项目", "02 · Choose your project")}</h2>
<p>${t("点击顶栏的「打开项目」，在「本地目录」中找到或输入项目路径，点击右上角的 ✓ 选择当前目录。如果还没有项目，先创建一个空文件夹。选择后核对当前项目路径。", "Click Open project in the top bar. In Local directory, browse to or enter your project path, then click the top-right ✓ to select the current folder. Create an empty folder first if you do not have a project. Check that the current project path matches your selection.")}</p>
<p data-install-route="cli" class="install-note">${t("命令行前台启动默认使用当前目录；如果项目不对，停止进程后进入正确目录再运行 <code>pi-web-ui</code>，也可使用 <code>--cwd</code> 指定目录。", "Foreground CLI launches use the current directory by default. If the project is wrong, stop the process, enter the correct folder and run <code>pi-web-ui</code> again, or pass <code>--cwd</code>.")}</p>
${figure("project", t("pi-web-ui 项目选择界面，显示本地项目入口与项目路径", "pi-web-ui project picker showing the local project entry and project path"), t("示例使用 hello-pi 文件夹，请选择你自己的项目；点击图片可放大。", "The example uses a hello-pi folder. Select your own project; click the image to enlarge."))}
${done(t("当前项目路径与你准备使用的文件夹一致。", "The current project path matches the folder you intend to use."))}

<h2 id="first-setup-wizard">${t("03 · 连接一个模型", "03 · Connect a model")}</h2>
<p>${t("点击输入框下方的模型名，再点「管理模型」，选择你准备使用的提供商。尚未配置时，模型按钮可能显示 <code>unknown</code>。", "Click the model name below the composer, then Manage models, and choose your provider. Before configuration, the model button may show <code>unknown</code>.")}</p>
<ul><li>${t("使用支持的官方账号：按该提供商的登录提示完成授权。", "For a supported provider account, follow its sign-in instructions to authorize access.")}</li><li>${t("使用 API 凭据：填写提供商要求的信息。接入兼容接口时，点「添加自定义服务商」，核对服务地址、接口类型和模型名称。", "For API credentials, enter the information required by the provider. For a compatible endpoint, click Add custom provider and check the service URL, API type and model name.")}</li></ul>
<p>${t("保存后回到模型选择列表，选中本次对话要使用的模型。", "After saving, return to the model picker and select the model for this conversation.")}</p>
${figure("models", t("pi-web-ui 模型配置界面，展示提供商与模型的接入位置", "pi-web-ui model configuration showing where to configure providers and models"), t("自定义服务商填写示例。地址与模型名请使用你的真实配置，认证方式取决于提供商。", "Example of a custom provider form. Use your actual service URL and model name; authentication depends on the provider."))}
<p class="install-note">${t('本机 <code>/setup</code> 用于服务访问等设置。模型接入在工作台中完成，具体字段参阅<a href="#dual-engines-and-presets">引擎与模型</a>。', 'The local <code>/setup</code> page configures service access and related settings. Connect models in the workspace; see <a href="#dual-engines-and-presets">engines and models</a> for details.')}</p>
${done(t("能选中准备使用的模型。下一步验证它是否能回复。", "You can select the model you want to use. The next step verifies that it can reply."))}

<h2 id="install-first-reply">${t("04 · 收到第一条回复", "04 · Get your first reply")}</h2>
<p>${t("在所选项目中新建对话，选好模型，输入下面这句话并发送：", "Start a conversation in your chosen project, select a model, then enter and send:")}</p>
<pre><code class="language-text">${t("请只回复：连接成功。", "Please reply only: Connection successful.")}</code></pre>
${figure("composer", t("pi-web-ui 对话输入区，展示模型选择位置与测试消息输入位置", "pi-web-ui composer showing the model selector and where to type a test message"), t("测试消息的输入位置。图中 unknown 表示尚未配置；请先选好模型，发送后以实际回复验证连接。", "Where to type the test message. The screenshot shows unknown before configuration; select a model first, then send and verify an actual reply."))}
${done(t("你发出的消息与模型回复都出现在对话中。", "Both your message and a model reply appear in the conversation."))}
<details class="install-reference"><summary>${t("没有收到回复？按这个顺序检查", "No reply? Check these items in order")}</summary><ol><li>${t("核对当前对话是否选中了可用模型。", "Check that an available model is selected for the conversation.")}</li><li>${t("检查提供商登录状态或 API 凭据，以及账号是否有权使用该模型。", "Check provider sign-in or API credentials and whether the account can use that model.")}</li><li>${t("兼容接口核对服务地址、接口类型、模型名称与网络可达性。", "For compatible endpoints, verify the service URL, API type, model name and network access.")}</li><li>${t("查看界面错误与服务日志，保留完整错误信息再排查。", "Inspect the UI error and server logs; keep the full error message for troubleshooting.")}</li></ol></details>
<div class="install-next"><strong>${t("准备好了，开始你的第一个任务", "You are ready for your first task")}</strong><p>${t("收到回复后，可以从理解项目或处理一个具体问题开始。", "Once you receive a reply, start by exploring your project or working on a specific task.")}</p><a href="#chat-and-sessions">${t("了解对话与会话", "Explore conversations and sessions")} →</a><a href="#tools-and-markers">${t("了解工具与权限", "Explore tools and permissions")} →</a></div>

<h2 id="installation-more">${t("其他安装方式与日常维护", "Other methods and maintenance")}</h2>
<p>${t('按需展开下列内容。后台服务、远程访问与完整启动参数统一参阅<a href="#cli-and-env">启动与部署</a>。', 'Expand the sections you need. See <a href="#cli-and-env">launch and deployment</a> for background services, remote access and the full set of options.')}</p>
${details("windows-portable-install", t("Windows 便携版：解压即用", "Windows portable: extract and run"))}
${details("service-install-start", t("后台服务：安装、启动与状态检查", "Background service: install, start and check status"))}
${details("termux-install", t("Android / Termux 安装", "Android / Termux installation"))}
${details("source-build-install", t("从源码构建与运行", "Build and run from source"))}
${details("docker-source-install", t("Docker / Compose 部署", "Docker / Compose deployment"))}
${details("upgrade-uninstall", t("升级、卸载与数据保留", "Upgrade, uninstall and preserve data"))}
${details("install-faqs", t("安装失败、端口冲突与其他常见问题", "Installation failures, port conflicts and other common problems"))}
</div>`;
}
