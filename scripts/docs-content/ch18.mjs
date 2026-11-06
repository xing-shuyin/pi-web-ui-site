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
<h2 id="long-image-export">把选中的消息导出为长图</h2>
<ol><li>从消息操作栏选择<strong>复制图片</strong>，打开导出面板。</li><li>勾选需要的用户或助手消息；输出按对话时间顺序排列。</li><li>按需要启用工具调用和思考内容；默认不包含这两项。</li><li>检查预览，使用面板提供的复制或下载操作，保存后打开 PNG 核对完整性。</li></ol>
<p>先用短回复试一次。很长的对话、大图片、字体或跨域资源可能使导出失败或显示不完整；分批选择消息可以降低单次导出的负担。浏览器限制剪贴板时，使用下载入口或改为复制文本 / Markdown。</p>
<p>分享前检查预览中的文件路径、日志、附件和认证信息。导出不会自动判断哪些内容应当保密。</p>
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
<h2 id="long-image-export">Export selected messages as a long image</h2>
<ol><li>Choose <strong>Copy image</strong> in a message's actions to open the export panel.</li><li>Select the user or assistant messages to include. Output follows conversation chronology.</li><li>Include tool calls and thinking content if needed; both are excluded by default.</li><li>Inspect the preview, use the panel's copy or download action, then open the PNG to verify completeness.</li></ol>
<p>Test a short reply first. Very long conversations, large images, fonts, or cross-origin resources may cause failed or incomplete exports. Select smaller batches to reduce the load. If clipboard access is restricted, download instead or copy text / Markdown.</p>
<p>Inspect paths, logs, attachments, and authentication details before sharing. Export does not automatically identify confidential material.</p>
<h2 id="i18n-and-sound-synth">Language, sounds, and troubleshooting</h2>
<p>Switch interface language in settings and verify controls, hints, and navigation. This does not translate existing conversation history. Enable sounds and adjust volume as needed; browsers generally require a user interaction before playback.</p>
<ul><li><strong>Unexpected layout:</strong> exit editing and inspect, then reset if needed.</li><li><strong>No sound:</strong> check settings, system volume, tab mute, and autoplay policy.</li><li><strong>Missing image content:</strong> verify selected messages and tool/thinking options, then try smaller exports.</li></ul>
<p>For additional interface capabilities, continue with <a href="#plugins-marketplace">Plugin Installation &amp; Management</a>.</p>
`,
};
