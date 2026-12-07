export const ch05 = {
  id: "remote-ssh-projects",
  group: "workspace",
  badge: "Chapter 05",
  icon: "🌐",
  navTitle: "SSH 远程项目",
  navTitleEn: "SSH Projects",
  title: "SSH 远程项目",
  titleEn: "SSH Projects",
  summary: "连接远程目录，了解能力依赖与凭据保存方式。",
  summaryEn:
    "Connect remote directories and understand dependencies and credential storage.",
  contentZh: `
<h2 id="why-remote-ssh">把远端目录作为项目打开</h2>
<p>SSH 工作区让文件树、AI 文件操作、终端和 Git 面向远端目录，无需在远端另装 pi 代理。需要可登录的 SSH 服务、SFTP、可用 shell 及任务依赖；并非所有操作都要求远端安装 Node.js。</p>
<div class="doc-callout"><strong>先检查入口与身份</strong><p>这里的项目入口由聊天引擎的远程 SSH 能力决定；标准 pi 支持，其他引擎以实际能力为准。连接由 keel 服务端发起，私钥路径、SSH agent 和主机信任记录都属于服务运行账户。</p></div>
<h2 id="connect-ssh-workspace">连接并打开一个目录</h2>
<ol><li>先用可信渠道核验服务器主机密钥，使服务运行账户的 <code>~/.ssh/known_hosts</code> 中已有对应记录。环境变量登记表里有 <code>KEEL_SSH_KNOWN_HOSTS</code>，但当前服务端没有读取它的代码，只使用默认路径；不要依赖自定义位置生效。</li><li>打开项目或点击当前目录，在目录选择器切到<strong>远程 SSH</strong>。填主机、端口（默认 22）和用户，选择密码、服务端私钥路径或 SSH agent。</li><li>连接并查看探测结果，再浏览或输入远端目录。只有需要复用时才勾选保存配置。</li><li>点击<strong>打开远程工作区</strong>，核对 <code>ssh://user@host:port/path</code> 与文件树，然后先做只读检查。</li></ol>
<pre><code class="language-text">确认当前 SSH 项目的主机和工作目录。
只读取 README，概括项目的启动步骤与缺失依赖，不安装软件、不修改文件。</code></pre>
<p>当前表单没有私钥口令输入框。加密私钥无法直接使用时，先检查服务端 agent 是否已加载；不要把本机浏览器的文件路径误填为服务端私钥路径。</p>
<h2 id="remote-capabilities">从只读验证过渡到执行</h2>
<p>打开一个已知文件，运行只读目录检查，再查看 Git 状态，确认都指向正确远端。之后再安装项目依赖、运行构建或修改文件；涉及上传时还依赖 SFTP 与远端相应命令。预览服务还需要单独处理端口可达性。</p>
<p>依赖探测中的一键安装会真实调用远端包管理器。Linux 通常需要 root 或可非交互执行的 <code>sudo -n</code>；先阅读安装内容和错误输出，避免在错误主机上重试。</p>
<h2 id="ssh-native-cli">在远端运行原生 CLI</h2>
<p>标准 Pi 聊天引擎宿主中的原生 CLI 工作台，也可在 SSH 项目中启动。它复用已保存的 SSH 配置、认证与主机信任记录，支持 POSIX 远端（如 Linux、macOS）；远端 Windows 暂不支持，不会改在本机执行。</p>
<ol><li>先按上文打开 SSH 工作区，核对主机和项目目录。</li><li>在左侧顶部的加号菜单选择<strong>新建 CLI 对话</strong>，或使用新建对话按钮展开的终端图标。弹窗显示远端主机、目录及 CLI 检测结果；选择可用程序。不可用时，先在远端安装程序与依赖，再重新检测。</li><li>查看启动输出，在 CLI 内输入任务；登录沿用远端配置，或按程序首次运行的提示完成。切换项目不会改变已经启动的 CLI 工作目录。</li></ol>
<p>自定义可执行文件填写远端命令名或路径，不能使用本机的可执行文件路径。启用模型继承时，模型服务地址必须从远端可达；<code>localhost</code> 指向远端主机，不会自动建立模型代理隧道。模型、附件与重连说明见<a href="#native-cli-workbench">原生 CLI 工作台</a>。</p>
<h2 id="security-encryption">信任记录、保存配置与排错</h2>
<p>未知、变更或撤销的主机密钥会在认证前被拒绝，不会自动信任；仅有 CA 条目的主机信任方式不受支持。主机密钥变更时先向管理员核验，再更新记录。</p>
<p>勾选保存后，连接配置写入数据目录的 <code>global-hosts.json</code>，密码类字段加密，密钥材料位于 <code>.remote-ssh.key</code>；私钥保存的是路径。备份与迁移时按凭据保管这些文件，本机账户访问权限仍然重要。</p>
<ul><li><strong>没有 SSH 入口：</strong>检查当前引擎能力。</li><li><strong>认证前失败：</strong>检查服务账户的主机信任记录、主机和端口。</li><li><strong>能连接但目录打不开：</strong>检查远端路径、SFTP、账号权限及依赖。</li><li><strong>断线后：</strong>重连并检查已执行命令和已写文件，不假设任务已自动撤销。</li></ul>
<p>下一步：阅读<a href="#terminal-and-bash">终端与命令</a>及<a href="#file-tree-and-transfer">文件传输</a>的远端限制。</p>
`,
  contentEn: `
<h2 id="why-remote-ssh">Open a remote directory as a project</h2>
<p>An SSH workspace directs the file tree, AI file operations, terminals, and Git to a remote directory without a separate pi agent on that host. It requires SSH access, SFTP, a usable shell, and task-specific dependencies. Node.js is not required for every operation.</p>
<div class="doc-callout"><strong>Check capability and identity first</strong><p>This project entry depends on the chat engine's remote SSH capability. Standard pi supports it; check other engines' actual capabilities. Connections originate from the keel server: private-key paths, SSH agents, and host trust records belong to its running account.</p></div>
<h2 id="connect-ssh-workspace">Connect and open a directory</h2>
<ol><li>Verify the server host key through a trusted channel and ensure the service account has a matching <code>~/.ssh/known_hosts</code> record. <code>KEEL_SSH_KNOWN_HOSTS</code> is listed in the environment registry, but the current server has no code that reads it and uses only the default path, so do not rely on a custom location taking effect.</li><li>Open a project or click the current directory and select <strong>Remote SSH</strong> in the directory picker. Enter host, port (default 22), user, and password, server-side private-key path, or SSH agent.</li><li>Connect and inspect the probe results, then browse or enter a remote directory. Save the profile only if you need to reuse it.</li><li>Choose <strong>Open remote workspace</strong>, verify <code>ssh://user@host:port/path</code> and the file tree, and start with a read-only check.</li></ol>
<pre><code class="language-text">Confirm the host and working directory of this SSH project.
Read only the README, summarize startup steps and missing dependencies, and do not install software or edit files.</code></pre>
<p>The current form has no private-key passphrase field. If an encrypted key cannot be used directly, check whether the server-side agent has loaded it. A path on the browser's computer is not necessarily a valid server-side key path.</p>
<h2 id="remote-capabilities">Verify reads before executing changes</h2>
<p>Open a known file, run a read-only directory check, and inspect Git status to confirm the correct remote target. Then proceed with dependencies, builds, or edits. Uploads also depend on SFTP and relevant remote commands. Preview services require separately reachable ports.</p>
<p>One-click dependency installation really invokes the remote package manager. Linux generally requires root or noninteractive <code>sudo -n</code>. Inspect the proposed installation and error output before retrying, and verify the host.</p>
<h2 id="ssh-native-cli">Run a native CLI remotely</h2>
<p>The native CLI workbench hosted by the standard Pi chat engine can also run in an SSH project. It reuses saved SSH profiles, authentication, and host trust records. POSIX hosts such as Linux and macOS are supported; remote Windows is currently unsupported and never falls back to local execution.</p>
<ol><li>Open the SSH workspace as above and verify the host and project directory.</li><li>Choose <strong>New CLI conversation</strong> from the top-left plus menu, or use the terminal icon revealed by the new-conversation button. The dialog shows the remote host, directory, and CLI discovery results. Select an available program. For unavailable programs, install the CLI and its dependencies remotely, then retry detection.</li><li>Inspect startup output and enter tasks directly in the CLI. Authentication uses the remote configuration or the program's first-run login flow. Switching projects does not change an already running CLI's working directory.</li></ol>
<p>A custom executable must be a remote command or path, not a local executable path. With model inheritance enabled, the model endpoint must be reachable from the remote host. <code>localhost</code> refers to that host; no model proxy tunnel is created automatically. See <a href="#native-cli-workbench">Native CLI Workbench</a> for models, attachments, and reconnection.</p>
<h2 id="security-encryption">Trust, saved profiles, and troubleshooting</h2>
<p>Unknown, changed, or revoked host keys are rejected before authentication rather than trusted automatically. CA-only host trust entries are unsupported. Verify a changed key with the administrator before updating records.</p>
<p>Saved profiles go to <code>global-hosts.json</code> in the data directory. Password fields are encrypted using key material in <code>.remote-ssh.key</code>; private keys are saved as paths. Treat these files as credentials during backup and migration; local account permissions still matter.</p>
<ul><li><strong>No SSH entry:</strong> check engine capabilities.</li><li><strong>Failure before authentication:</strong> inspect the service account's trust record, host, and port.</li><li><strong>Connected but cannot open a directory:</strong> check the path, SFTP, account permissions, and dependencies.</li><li><strong>After disconnection:</strong> reconnect and inspect completed commands and files; do not assume automatic rollback.</li></ul>
<p>Next: read the remote limitations in <a href="#terminal-and-bash">Terminal &amp; Commands</a> and <a href="#file-tree-and-transfer">File Transfer</a>.</p>
`,
};
