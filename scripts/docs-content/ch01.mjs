export const ch01 = {
  id: "overview",
  group: "getting-started",
  badge: "Chapter 01",
  icon: "🚀",
  navTitle: "工作台入门",
  navTitleEn: "Getting Started",
  title: "工作台入门",
  titleEn: "Getting Started",
  summary: "了解工作台、启动方式与首个任务。",
  summaryEn: "Explore the workspace, launch it, and start a task.",
  contentZh: `
<h2 id="what-is-pi-web-ui">先用一个小任务认识工作台</h2>
<p>pi-web-ui 把 AI 对话、项目文件、终端和 Git 放在同一工作台。你可以让 AI 阅读代码、修改文件并运行验证，再用文件差异和实际输出验收。操作发生在服务端所选的项目目录；浏览器所在电脑不一定是文件所在电脑。</p>
<div class="doc-callout"><strong>开始前</strong><p>准备一个可修改的练习目录，并配置可用的模型和认证。已有项目先保存当前成果；若要试用界面，可先做只读的项目介绍。</p></div>
<h2 id="workspace-layout">找到任务、文件与执行结果</h2>
<ol><li>从项目入口打开目录，核对根路径，再创建或选中会话。</li><li>在对话区发送任务，展开工具卡查看读了什么、执行了什么。</li><li>在文件树查看产物，在终端查看运行结果，在 Git 面板检查差异。面板位置可随布局设置变化。</li></ol>
<figure class="doc-figure"><img src="./assets/chat-prompts.jpeg" alt="工作台左侧的项目列表、中间的提示词模板与右侧的文件树" /><figcaption>左侧选择项目，中间用提示词模板开始任务，右侧浏览项目文件树</figcaption></figure>
<h3 id="demo-video">跟着演示找入口</h3><span id="demo-video-en"></span>
<div class="doc-video-card"><video controls preload="metadata" poster="./assets/demo-video-poster.png" playsinline style="width:100%"><source src="./assets/demo-video.mp4" type="video/mp4" /><a href="https://raw.githubusercontent.com/xing-shuyin/pi-web-ui/main/assets/demo-video.mp4">下载演示视频</a></video></div>
<h2 id="thirty-second-quickstart">在练习目录启动</h2>
<p>命令行安装需要 Node.js ≥ 22.19.0。在已存在的练习目录运行以下命令，按终端给出的地址打开工作台。默认本机地址为 <code>http://127.0.0.1:8787</code>；端口被占用时以实际输出为准。桌面包和完整安装步骤见<a href="#installation">安装与启动</a>。</p>
<pre><code class="language-bash">npm i -g pi-web-ui@latest
pi-web-ui --cwd .</code></pre>
<h2 id="first-ai-task">跑通“提出任务 → 检查产物 → 验证”</h2>
<p>先在练习目录发送下面的任务。它限定了产物与验收条件，便于检查 AI 是否真的完成了工作。</p>
<pre><code class="language-text">先确认当前目录。创建一个独立的 stopwatch.html，不引入外部依赖。
需要开始、暂停、重置按钮。说明如何打开预览，并列出我应手动检查的操作。</code></pre>
<p>收到结果后，打开文件检查按钮与计时行为，再提出一次明确修改，例如“暂停后继续应累计时间，重置后显示 00:00”。若已有项目适合只读熟悉，可改为“阅读 README 和目录结构，指出启动入口，不修改文件”。</p>
<h2 id="chapter-01-faq">卡住时按结果定位</h2>
<ul><li><strong>不能访问：</strong>查看启动进程、实际端口和日志；远程部署还要检查监听地址与访问配置。</li><li><strong>模型不回复：</strong>在模型配置中核对提供商、模型、端点和认证，先发一个简单文本问题。</li><li><strong>说完成但界面没变：</strong>检查目标路径、文件差异与预览是否刷新，要求给出实际验证输出。</li><li><strong>想撤销：</strong>停止只会中断后续执行。文件恢复有额外前提，先阅读<a href="#chat-and-sessions">对话与交互</a>再操作。</li></ul>
<p>完成小任务后，继续了解<a href="#cli-and-env">服务配置</a>，或直接练习<a href="#chat-and-sessions">引用、补充要求与回退</a>。</p>
`,
  contentEn: `
<h2 id="what-is-pi-web-ui">Learn the workspace with a small task</h2>
<p>pi-web-ui brings AI chat, project files, terminals, and Git into one workspace. Ask the AI to read code, edit files, and run checks, then inspect diffs and actual output. Operations use the project directory on the server; it may be on a different computer from your browser.</p>
<div class="doc-callout"><strong>Before you start</strong><p>Choose a disposable directory and configure a working model with authentication. Save existing work first. A read-only project introduction is also a useful first task.</p></div>
<h2 id="workspace-layout">Find the task, files, and results</h2>
<ol><li>Open a directory from the project entry and verify its root path. Create or select a conversation.</li><li>Send a task in chat. Expand tool cards to inspect reads and commands.</li><li>Inspect outputs in the file tree, running commands in the terminal, and changes in the Git panel. Panel positions depend on your layout.</li></ol>
<figure class="doc-figure"><img src="./assets/chat-prompts.jpeg" alt="Project list on the left, prompt templates in the center, and file tree on the right" /><figcaption>Select a project on the left, start with a prompt template in the center, and browse project files on the right</figcaption></figure>
<h3 id="demo-video">Locate the controls in the demo</h3><span id="demo-video-en"></span>
<div class="doc-video-card"><video controls preload="metadata" poster="./assets/demo-video-poster.png" playsinline style="width:100%"><source src="./assets/demo-video.mp4" type="video/mp4" /><a href="https://raw.githubusercontent.com/xing-shuyin/pi-web-ui/main/assets/demo-video.mp4">Download the demo</a></video></div>
<h2 id="thirty-second-quickstart">Start in a practice directory</h2>
<p>The CLI requires Node.js ≥ 22.19.0. Run these commands in an existing practice directory, then open the address printed by the process. The default local address is <code>http://127.0.0.1:8787</code>; use the actual output if the port is occupied. See <a href="#installation">Installation &amp; Launch</a> for desktop downloads and full instructions.</p>
<pre><code class="language-bash">npm i -g pi-web-ui@latest
pi-web-ui --cwd .</code></pre>
<h2 id="first-ai-task">Request, inspect, and verify an output</h2>
<p>Send this task in the practice directory. Its output and acceptance criteria make completion easy to assess.</p>
<pre><code class="language-text">Confirm the current directory first. Create a standalone stopwatch.html with no external dependencies.
Include start, pause, and reset buttons. Explain how to preview it and which interactions I should check manually.</code></pre>
<p>Open the file and check the buttons and timing, then request a specific refinement, such as “Resuming after a pause should accumulate time; resetting should display 00:00.” For an existing project, try “Read the README and directory structure, identify the startup entry, and do not edit files.”</p>
<h2 id="chapter-01-faq">Troubleshoot using the actual result</h2>
<ul><li><strong>Cannot connect:</strong> check the startup process, actual port, and logs. Remote deployments also require the correct listen address and access configuration.</li><li><strong>No model reply:</strong> verify provider, model, endpoint, and authentication, then test a simple text question.</li><li><strong>Reported complete, but no visible change:</strong> inspect the target path and diff, refresh the preview, and request actual verification output.</li><li><strong>Need to undo:</strong> stopping interrupts further execution. File restoration has additional requirements; read <a href="#chat-and-sessions">Chat &amp; Interaction</a> first.</li></ul>
<p>After the first task, continue with <a href="#cli-and-env">Server Configuration</a> or practice <a href="#chat-and-sessions">quoting, steering, and rollback</a>.</p>
`,
};
