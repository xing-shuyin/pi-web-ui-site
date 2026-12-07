export const ch18 = {
  id: "ui-customization-and-export",
  group: "extensibility",
  badge: "Guide",
  icon: "🎨",
  navTitle: "界面与图片复制",
  navTitleEn: "Interface & Image Copying",
  title: "界面与图片复制",
  titleEn: "Interface & Image Copying",
  summary: "调整布局、壁纸、语言和声音，将对话渲染为可复制的图片。",
  summaryEn:
    "Adjust layout, wallpaper, language and sounds, and render conversations as images to copy.",
  contentZh: `
<h2 id="ui-slots-layout">把常用入口放到顺手的位置</h2>
<p>在设置中打开布局编辑，按界面提示调整可编辑区域的按钮位置与可见性，再退出编辑查看实际效果。先调整一个常用入口，例如把文件或终端按钮放到易找到的位置；编辑器只允许调整其提供的区域。</p>
<ol><li>记录当前布局，进入布局编辑，选择目标按钮或区域。</li><li>调整排序或显示状态，退出编辑，确认入口仍可正常打开。</li><li>若隐藏了需要的按钮，重新进入编辑恢复；需要整体回到默认时使用布局重置入口。</li></ol>
<h2 id="custom-wallpapers">设置背景并检查可读性</h2>
<p>通过背景设置选择图片或当前支持的其他来源，调整界面提供的显示效果。先用本地小图片验证，再检查对话、代码块和弹窗的对比度。动态背景需浏览器支持相应媒体；插件提供的壁纸能力需要另行安装启用。</p>
<p>远程来源还受网络与浏览器媒体策略影响。背景不显示时先换成本地静态图片排查；如果输入或滚动变慢，暂停动态背景再比较。</p>
<h2 id="ui-theme-market">从社区主题商店安装主题</h2>
<p>内置默认主题是 <strong>flow-zurich</strong>（极简行文 · 苏黎世纯黑），随应用提供、不可卸载。需要更多外观时，打开<strong>设置 → 对话</strong>的「社区主题商店」区块，或从顶栏主题菜单点「获取更多主题」：商店从 <code>pi-web-ui-plugins</code> 社区清单仓库读取卡片，可按深色 / 浅色筛选，也能按名称、作者或标签搜索。</p>
<ol><li>先点「同步主题」拉取最新清单；列表为空通常只是还没同步或网络不可达。</li><li>安装前读作者、说明与色板，确认来源可信；社区主题是第三方 CSS，装进本机后会直接参与页面渲染。</li><li>安装后点「应用」即时切换，不满意就切回内置主题；自己安装的主题可以卸载，内置项没有卸载按钮。</li><li>想提交自己的主题时走商店里的「提交主题」，按社区仓库的说明提交，不要直接改内置主题。</li></ol>
<p>主题只影响外观，不改变工具权限；但第三方样式仍可能影响可读性，装完先检查对话、代码块与弹窗的对比度。内置浏览器的新标签页与主题覆盖由它自己的设计设置管理，见<a href="#builtin-browser-and-vault">内置浏览器与凭据保险库</a>。</p>
<h2 id="long-image-export">把选中的消息导出为长图</h2>
<ol><li>从消息操作栏选择<strong>复制图片</strong>，打开导出面板。</li><li>勾选需要的用户或助手消息；输出按对话时间顺序排列。</li><li>按需要启用工具调用和思考内容；默认不包含这两项。</li><li>检查预览，使用面板提供的复制或下载操作，保存后打开 PNG 核对完整性。</li></ol>
<p>先用短回复试一次。很长的对话、大图片、字体或跨域资源可能使导出失败或显示不完整；分批选择消息可以降低单次导出的负担。浏览器限制剪贴板时，使用下载入口或改为复制文本 / Markdown。</p>
<p>分享前检查预览中的文件路径、日志、附件和认证信息。导出不会自动判断哪些内容应当保密。</p>
<h2 id="ui-usage-panel">底栏用量与配额面板</h2>
<p>默认在底栏的费用格显示当前对话的累计成本，点击打开<strong>用量与上下文</strong>面板。面板按引擎汇总本会话的采样：费用、输入 / 输出 / 缓存读 / 上下文 token 与采样点数，可在「总量 / 增量」之间切换；会话跨引擎时还能只看某一个引擎。</p>
<ul><li><strong>曲线</strong>可勾选指标，每条曲线按自身峰值缩放，悬停读取真实值；数据由本机浏览器按会话采样并存在 localStorage，不写入服务端，且只保留最近几个会话，打开太旧的会话可能没有曲线。</li><li>面板为空时先发一条消息；没采样到数据不是故障。</li><li>费用格旁可能还有一个插件提供的配额格（显示已用 / 上限），那是插件读取的结果，不是宿主的计费数据。</li></ul>
<p>这些数字只反映引擎回报的用量，不等于账单：引擎不回报 usage 时面板会是空的或显示 0，供应商侧的计费、缓存折扣与配额规则以对应控制台为准，不要把它当作计费凭证或超额保护。</p>
<h2 id="i18n-and-sound-synth">语言、提示音与故障定位</h2>
<p>在设置中切换界面语言，确认按钮、提示和导航变化；语言设置不会自动翻译已有聊天记录。按需启用提示音并调节音量，浏览器通常需要用户交互后才允许播放。</p>
<ul><li><strong>布局异常：</strong>退出编辑再检查，必要时恢复默认布局。</li><li><strong>没有声音：</strong>检查设置、系统音量、标签页静音与浏览器自动播放策略。</li><li><strong>长图内容缺失：</strong>检查所选消息、工具与思考选项，并尝试分段导出。</li></ul>
<p>需要额外界面能力时，继续阅读<a href="#plugins-marketplace">插件安装与管理</a>。</p>
`,
  contentEn: `
<h2 id="ui-slots-layout">Place common controls where you need them</h2>
<p>Open layout editing in settings and follow its controls to adjust positions and visibility in editable regions. Exit editing to check the result. Start with one common entry, such as files or terminal; only regions exposed by the editor can be changed.</p>
<ol><li>Note your current layout, enter editing, and select a control or region.</li><li>Adjust order or visibility, exit, and confirm that the entry still opens correctly.</li><li>Re-enter editing to restore a hidden control, or use the layout reset option to return to defaults.</li></ol>
<h2 id="custom-wallpapers">Set a background and check readability</h2>
<p>Select an image or another supported source in background settings and adjust the available display options. Start with a small local image and check contrast in chat, code blocks, and dialogs. Animated backgrounds require browser media support. Plugin-provided wallpaper features require separate installation and enablement.</p>
<p>Remote sources also depend on networking and browser media policies. Test a static local image when a background fails. If typing or scrolling slows down, pause animation and compare.</p>
<h2 id="ui-theme-market">Install themes from the community marketplace</h2>
<p>The built-in default theme is <strong>flow-zurich</strong> (Pure Flow · Zurich Monochrome Pro). It ships with the app and cannot be uninstalled. For more looks, open the Community Themes section under <strong>Settings → Conversation</strong>, or choose <strong>Get more themes</strong> from the top-bar theme menu: the marketplace reads cards from the <code>pi-web-ui-plugins</code> community catalog repository, filters by dark / light, and searches by name, author or tag.</p>
<ol><li>Choose <strong>Sync themes</strong> first to fetch the latest catalog; an empty list usually means no sync yet or an unreachable network.</li><li>Read the author, description and swatches before installing, and confirm the source is trustworthy; a community theme is third-party CSS that renders inside this page once installed.</li><li>Choose <strong>Apply</strong> after installing to switch immediately, and switch back to a built-in theme if it disappoints. Themes you installed can be uninstalled; built-in entries have no uninstall control.</li><li>To contribute, use <strong>Submit theme</strong> in the marketplace and follow the community repository instructions instead of editing built-in themes here.</li></ol>
<p>Themes change appearance only, not tool permissions, but third-party styling can still hurt readability, so check contrast in chat, code blocks and dialogs after installing. The built-in browser manages its own new-tab page and theme overrides under its design settings; see <a href="#builtin-browser-and-vault">Built-in Browser &amp; Credential Vault</a>.</p>
<h2 id="long-image-export">Export selected messages as a long image</h2>
<ol><li>Choose <strong>Copy image</strong> in a message's actions to open the export panel.</li><li>Select the user or assistant messages to include. Output follows conversation chronology.</li><li>Include tool calls and thinking content if needed; both are excluded by default.</li><li>Inspect the preview, use the panel's copy or download action, then open the PNG to verify completeness.</li></ol>
<p>Test a short reply first. Very long conversations, large images, fonts, or cross-origin resources may cause failed or incomplete exports. Select smaller batches to reduce the load. If clipboard access is restricted, download instead or copy text / Markdown.</p>
<p>Inspect paths, logs, attachments, and authentication details before sharing. Export does not automatically identify confidential material.</p>
<h2 id="ui-usage-panel">Bottom-bar usage and quota panel</h2>
<p>The cost cell in the bottom bar (its default position) shows the current conversation's cumulative cost; click it to open the <strong>Usage &amp; context</strong> panel. The panel summarizes this conversation's samples per engine — cost, input / output / cache-read / context tokens and sample counts — and switches between total and delta views; when a conversation spans engines you can narrow the view to one engine.</p>
<ul><li>The <strong>curve</strong> lets you toggle metrics. Each curve is scaled to its own peak, so hover for real values. Samples are collected in this browser per conversation and kept in localStorage, never on the server, and only the most recent conversations are retained, so a much older conversation may have no curve.</li><li>Send one message if the panel is empty; missing samples are not a fault.</li><li>A quota cell supplied by a plugin may sit beside the cost cell (used / limit). That value comes from the plugin, not from host billing data.</li></ul>
<p>These numbers only reflect usage reported by the engine and are not a bill: when an engine reports no usage the panel stays empty or shows 0. Provider billing, cache discounts and quota rules are authoritative in the provider console; do not treat this panel as an invoice or as overage protection.</p>
<h2 id="i18n-and-sound-synth">Language, sounds, and troubleshooting</h2>
<p>Switch interface language in settings and verify controls, hints, and navigation. This does not translate existing conversation history. Enable sounds and adjust volume as needed; browsers generally require a user interaction before playback.</p>
<ul><li><strong>Unexpected layout:</strong> exit editing and inspect, then reset if needed.</li><li><strong>No sound:</strong> check settings, system volume, tab mute, and autoplay policy.</li><li><strong>Missing image content:</strong> verify selected messages and tool/thinking options, then try smaller exports.</li></ul>
<p>For additional interface capabilities, continue with <a href="#plugins-marketplace">Plugin Installation &amp; Management</a>.</p>
`,
};
