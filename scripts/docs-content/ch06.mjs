export const ch06 = {
  id: "file-tree-and-transfer",
  group: "workspace",
  badge: "Chapter 06",
  icon: "📁",
  navTitle: "文件与传输",
  navTitleEn: "Files & Transfer",
  title: "文件与传输",
  titleEn: "Files & Transfer",
  summary: "浏览文件、上传目录、打包下载与解压归档。",
  summaryEn:
    "Browse files, upload directories, download bundles, and extract archives.",
  contentZh: `
<h2 id="file-tree-overview">先定位，再操作文件</h2>
<p>从工作台文件树展开目录，点击文件打开预览；文件或目录的菜单提供上传、下载、重命名等可用操作。先确认当前项目根目录和选中路径，尤其是在 SSH 项目或多根目录之间切换后。</p>
<ol><li>在练习项目中新建一个目录，例如 <code>samples</code>。</li><li>打开该目录的菜单，选择上传，或把一个小文本文件拖入文件树并确认目标。</li><li>等待完成后展开目录、打开文件核对内容，再尝试下载这一文件。</li></ol>
<h2 id="drag-drop-upload">上传文件与文件夹</h2>
<p>上传文件夹请右键目标目录，选择<strong>上传文件夹</strong>，再选择本机文件夹并确认；拖放入口只处理文件，不递归上传目录。文件夹上传保留顶层目录和层级，遇到同名文件不覆盖；空目录是否保留取决于浏览器的文件夹选择能力。</p>
<p>普通文件上传与文件夹逐文件上传有独立大小设置，可在<strong>设置 → 显示</strong>核对；文件树上传与对话附件也不能互相套用限制。失败后先查看已写入部分，再处理剩余内容，不能假定整批自动回滚。大目录宜拆分，避免上传依赖缓存或构建产物。</p>
<h2 id="archive-and-unarchive">压缩、下载与解压</h2>
<p>右键文件或目录选择压缩、解压或压缩并下载，核对输出位置。压缩生成 <code>tar.gz</code>；临时“压缩并下载”的包大小有上限，它不是普通文件下载的上限，原地压缩也有独立限制。过大时先拆分内容。解压目标须为已存在目录，建议用单独目录，完成后检查文件列表。</p>
<p>本地解压支持 ZIP、TAR、TGZ 和 GZ，并检查冲突、大小及符号链接等条件。远端依赖已安装的命令：ZIP 使用 <code>unzip -o</code>，会覆盖同名文件；其他归档交给 <code>tar -xf</code>，具体格式支持取决于远端工具。失败可能留下部分文件。</p>
<h2 id="root-and-multiroot">根目录、路径与常见问题</h2>
<p><code>@root</code> 与多根入口可用于浏览其他目录，虚拟根自身不能执行文件操作，也不是操作系统沙箱；实际访问仍受运行账号权限约束。让 AI 处理跨目录文件时应写完整路径，不能仅用同名文件作定位。</p>
<pre><code class="language-text">检查当前项目的 samples/notes.txt，确认编码和行数。
只读取这个文件，不修改或扫描其他目录。若路径不存在，报告当前项目根路径。</code></pre>
<ul><li><strong>上传了却找不到：</strong>核对目标目录、项目根和上传结果，再刷新树。</li><li><strong>不能编辑：</strong>检查预览类型、文件大小和目录写权限；不是所有预览都有编辑入口。</li><li><strong>远端解压失败：</strong>先检查命令依赖、磁盘空间与目标权限，再检查部分输出。</li></ul>
<p>下一步：用<a href="#attachments-and-vision">附件、行号引用与文档预览</a>把需要的材料交给 AI。</p>
`,
  contentEn: `
<h2 id="file-tree-overview">Locate files before acting</h2>
<p>Expand directories in the workspace file tree and click a file to preview it. File and directory menus expose available actions such as upload, download, and rename. Verify the project root and selected path, especially after switching SSH projects or roots.</p>
<ol><li>Create a directory such as <code>samples</code> in a practice project.</li><li>Use its upload menu, or drag a small text file into the tree and confirm the destination.</li><li>After completion, expand the directory, open the file to verify its contents, and try downloading it.</li></ol>
<h2 id="drag-drop-upload">Upload files and folders</h2>
<p>For a folder, right-click the target directory, choose <strong>Upload folder</strong>, select a local folder, and confirm. Drag-and-drop handles files without recursive folder traversal. Folder upload preserves the top-level directory and hierarchy and does not overwrite existing files. Empty-directory preservation depends on the browser's folder-selection capabilities.</p>
<p>Ordinary file uploads and per-file folder uploads have separate size settings under <strong>Settings → Display</strong>; chat attachments have separate limits too. After failure, inspect completed entries before handling the rest; do not assume automatic batch rollback. Split large folders and avoid dependency caches or build outputs.</p>
<h2 id="archive-and-unarchive">Compress, download, and extract</h2>
<p>Right-click a file or directory to compress, extract, or compress and download, and verify the output location. Compression creates <code>tar.gz</code>. Temporary archive downloads have a package-size limit, separate from ordinary file downloads; in-place compression has its own limit too. Split oversized content first. Extraction requires an existing destination directory; use a separate one and inspect the resulting file list.</p>
<p>Local extraction supports ZIP, TAR, TGZ, and GZ with checks for conflicts, size, and symlinks. Remote extraction depends on installed commands: ZIP uses <code>unzip -o</code>, which overwrites matching files; other archives use <code>tar -xf</code>, with format support determined by the remote tool. Failed extraction can leave partial output.</p>
<h2 id="root-and-multiroot">Roots, paths, and troubleshooting</h2>
<p><code>@root</code> and multiple-root entries can expose other directories. The virtual root itself cannot be a file-operation target and is not an OS sandbox; actual access remains subject to the running account's permissions. Give the AI full paths for cross-directory work instead of relying on ambiguous filenames.</p>
<pre><code class="language-text">Inspect samples/notes.txt in the current project and report its encoding and line count.
Read only this file. Do not edit or scan other directories. If it is missing, report the current project root.</code></pre>
<ul><li><strong>Uploaded file is missing:</strong> check the destination, project root, and upload result, then refresh the tree.</li><li><strong>No edit action:</strong> check preview type, file size, and write permissions; some previews are read-only.</li><li><strong>Remote extraction fails:</strong> check command dependencies, disk space, target permissions, and partial output.</li></ul>
<p>Next: pass selected material to the AI with <a href="#attachments-and-vision">attachments, line references, and document previews</a>.</p>
`,
};
