export const ch07 = {
  id: "attachments-and-vision",
  group: "workspace",
  badge: "Chapter 07",
  icon: "📎",
  navTitle: "附件与预览",
  navTitleEn: "Attachments & Previews",
  title: "附件与预览",
  titleEn: "Attachments & Previews",
  summary: "引用文件与行号，了解文档预览和视觉桥边界。",
  summaryEn:
    "Reference files and line ranges, with document preview and vision bridge limits.",
  contentZh: `
<h2 id="zero-pollution-reference">按任务选择附件</h2>
<p>对话附件适合交给 AI 分析的材料，文件树上传适合放入项目的文件。普通附件保存在服务端，消息会提供路径，模型再按需读取；图片会根据模型和视觉配置走相应输入处理。附上文件不代表模型已经读过全部内容。</p>
<ol><li>从输入区选择附件，或拖入文件，等待上传完成。</li><li>核对附件名称，写清要查找、比较或提取的内容，再发送。</li><li>查看工具记录与答复引用；缺少依据时要求指出实际读取的位置。</li></ol>
<pre><code class="language-text">读取附件中的需求文档，提取登录流程的验收条件。
用“原文位置、条件、待确认问题”三列整理；没有写明的内容标为待确认，不要补成既定要求。</code></pre>
<p>后续读取仍占用上下文，也可能受大小与格式限制。大材料先限定章节或问题，不能据附件路径推断固定费用节省。</p>
<h2 id="line-range-quote">用行号引用缩小范围</h2>
<p>在文件预览中选中需要的行，通过引用入口加入输入框，检查文件路径和范围后发送。引用传递定位信息，正文仍需要模型读取。文件被修改后行号可能偏移，最好再注明函数名或关键文本。</p>
<pre><code class="language-text">检查引用范围中的 validateEmail 函数。
解释它为何接受空字符串，并提出最小修改。先阅读当前文件确认行号仍对应这个函数。</code></pre>
<p>普通文本里写“文件:行号”不保证成为结构化附件；需要可靠定位时使用界面的引用入口。</p>
<h2 id="office-pdf-preview">先预览，再决定如何处理</h2>
<p>点击文件或附件卡打开预览，按类型查看文本、Office、PDF 或媒体。Office 转为 Markdown 供阅读，不保证原版式；只有符合条件的文本文件提供编辑入口。预览支持与 AI 工具能否完整读取是两个问题，应以读取结果为准。</p>
<p>复杂表格、扫描件、公式或版式敏感内容，应在原应用中核对。若预览失败，先检查格式与大小，必要时从原应用导出所需章节的文本或图片，再重新附上。</p>
<h2 id="vision-bridge">为不支持图片的主模型配置视觉桥</h2>
<p>在模型相关设置中启用视觉桥，选择可用的视觉模型并配置认证，再发送一张图片测试。视觉桥会将图片转述为描述供主模型使用；它针对图片输入，不等于通用文档解析器。</p>
<pre><code class="language-text">描述这张界面截图的布局与可见错误文字。
请区分直接看见的内容和推测；模糊的数字标为无法确认。</code></pre>
<p><strong>图片无描述：</strong>检查视觉桥开关、视觉模型是否可用及认证。<strong>细节不准确：</strong>提供更清晰的局部图片并核对原图；转述会增加一次模型处理，可能遗漏文字或空间细节。下一步阅读<a href="#dual-engines-and-presets">模型与提供商</a>，了解主模型和视觉配置。</p>
`,
  contentEn: `
<h2 id="zero-pollution-reference">Choose attachments for the task</h2>
<p>Chat attachments supply material for AI analysis; file-tree uploads place files in a project. Ordinary attachments are stored on the server and referenced by path for the model to read as needed. Images follow the input handling configured for the model and vision settings. Attaching a file does not mean its entire contents have been read.</p>
<ol><li>Select an attachment in the input area or drag in a file, and wait for upload completion.</li><li>Verify its name, explain what to find, compare, or extract, then send.</li><li>Inspect tool records and cited evidence. Ask for the actual location read if the answer lacks support.</li></ol>
<pre><code class="language-text">Read the attached requirements and extract acceptance criteria for login.
Use columns for source location, condition, and open question. Mark unspecified details as open questions instead of inventing requirements.</code></pre>
<p>Subsequent reads still use context and may encounter size or format limits. Narrow large materials to relevant chapters or questions; a path reference does not guarantee a fixed cost reduction.</p>
<h2 id="line-range-quote">Narrow the scope with line references</h2>
<p>Select relevant lines in a file preview and use the quote action to add them to the input. Verify the path and range before sending. References provide locations; the model still needs to read the content. Edits can move lines, so include a function name or distinctive text.</p>
<pre><code class="language-text">Inspect validateEmail in the quoted range.
Explain why it accepts an empty string and propose a minimal change. Read the current file first to confirm the range still matches that function.</code></pre>
<p>Typing “file:line” in plain text does not guarantee a structured attachment. Use the interface's quote action for reliable location metadata.</p>
<h2 id="office-pdf-preview">Preview before choosing how to process a file</h2>
<p>Click a file or attachment card to preview supported text, Office, PDF, or media content. Office content is converted to Markdown for reading, without a guarantee of original layout. Only eligible text files have an edit action. Preview support does not guarantee that an AI tool can read the entire file; inspect its result.</p>
<p>Check complex tables, scans, formulas, and layout-sensitive material in the original application. If preview fails, check format and size, or export the relevant section as text or images and attach that instead.</p>
<h2 id="vision-bridge">Configure a vision bridge for a text-only main model</h2>
<p>Enable the vision bridge in model-related settings, select a working vision model, configure its authentication, and test with one image. The bridge produces a description for the main model. It handles image inputs rather than acting as a general document parser.</p>
<pre><code class="language-text">Describe this interface screenshot's layout and visible error text.
Separate direct observations from guesses; mark blurry numbers as unconfirmed.</code></pre>
<p><strong>No description:</strong> check bridge enablement, vision-model availability, and authentication. <strong>Incorrect details:</strong> provide a clearer crop and verify the original image. The additional model processing may omit text or spatial details. Next, read <a href="#dual-engines-and-presets">Models &amp; Providers</a> for main-model and vision configuration.</p>
`,
};
