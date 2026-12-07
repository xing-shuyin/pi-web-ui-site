# keel 官网与文档

[在线官网](https://xing-shuyin.github.io/pi-web-ui-site/) · [使用文档](https://xing-shuyin.github.io/pi-web-ui-site/docs.html) · [主项目](https://github.com/xing-shuyin/keel)

本仓库维护 keel 的产品网站和使用文档，采用原生 HTML、CSS 与 JavaScript，可直接部署到 GitHub Pages。**要安装和运行 keel，请阅读[安装指南](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#installation)，而不是运行本仓库的预览脚本。**

在项目目录中安装并启动：

```bash
npm install -g keel-agent@latest
keel .
```

产品名为 keel，npm 包为 `keel-agent`，主命令为 `keel`，并兼容 `pwu`、`piwebui`、`pi-web-ui` 旧命令别名。默认监听 `http://127.0.0.1:8787`，数据目录为 `~/.keel`（旧 `~/.pi-web` 自动迁移）。

## 官网首页

首页采用 Studio 的暖白、石墨与留白排版，以真实工作台、画布与七个引擎的切换展示产品，再通过可操作的画布 / 群组示例讲解协作。示例由用户启动，支持暂停、查看角色、切换协作方式，并在人工验收前停止；逐项确认后才结束示例。

顶部搜索支持 `Ctrl K` / `⌘ K`，统一查找文档、工具、插件、主题和启动配置。文档搜索数据在首次打开搜索时加载。安装命令可复制，产品截图支持原始尺寸查看，手机菜单和对话框支持键盘操作。首页与文档共享语言偏好，产品版本、Node 要求及搜索使用的产品目录来自 `site-data.js`。

## 浏览文档

- [安装与首次使用](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#installation)：先选桌面或命令行，按安装、项目、模型、首次回复四步完成设置；便携、Termux、源码与 Docker 按需展开。
- [安装并启动后台服务](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#service-install-start)：平台差异、状态验证和日常启停。
- [常用启动参数](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#cli-options)：项目、端口、数据目录、引擎与环境变量。
- [本机 /setup](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#setup-page)：访问口令、监听地址、白名单、保存和重启。
- [随手问与安静模式](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#quick-ask-and-quiet-mode)：选中文字随手提问、翻译与追问；安静模式只保留每轮最终回复。
- [内置浏览器与凭据保险库](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#builtin-browser-and-vault)：桌面壳三模式、网页脚本、`.crx` 安装、自定义新标签页，以及密码 / TOTP / Passkey 与自动填充。
- [设备中心与远程桌面](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#devices-and-remote-desktop)：配对与手机客户端、远程桌面的画质与剪贴板、文件传输和 Hub 在线升级。
- [语音、画布触发与无人值守](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#voice-and-canvas-automation)：统一 TTS 与音色、语音输入、画布 speech 节点、触发器与 `alwaysOn` 执行者。
- [技能、提示词文件与工具可见性](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#skills-and-tool-visibility)：技能目录、全局 / 项目指令文件、工具开关与工具桥、按需加载。
- [工作流](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#modes-guide)、[插件](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#plugins-marketplace)与[部署](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#plugin-sdk-and-deployment)。

文档按任务组织中英文指南，覆盖「开始使用、使用指南、协作实战、进阶工作流、扩展与定制、参考」；两种语言的章节与锚点保持等价。三栏阅读界面支持手机导航、全文搜索、正文目录、命令复制、截图放大及独立深浅主题。

「协作实战」提供可复制的完整练习：

- [画布使用教程](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#canvas-guide)：四节点发布说明流程、人工审批、节点配置、运行日志、工作树与常见问题。
- [群组使用教程](https://xing-shuyin.github.io/pi-web-ui-site/docs.html#groups-guide)：本机 Bot、@ 派发、主 Bot 与 AI Router、计划审批、工单、群画布、交付验收与跨设备连接。

首页、文档首页和侧栏均提供教程入口。文档阅读器支持中英文、独立深浅主题和章节搜索。新增指南在源模块中声明 `source`，供「编辑此页」链接和源文件校验使用。

## 本地开发

需要可运行项目脚本的 Node.js 环境。本静态站不依赖前端框架，也不需要打包后才能部署。

```bash
git clone https://github.com/xing-shuyin/pi-web-ui-site.git
cd pi-web-ui-site
npm run dev
```

浏览 `http://127.0.0.1:4173`；文档入口为 `/docs.html`。预览服务仅监听本机。

| 命令                 | 作用                                             |
| -------------------- | ------------------------------------------------ |
| `npm run dev`        | 启动本地静态预览                                 |
| `npm run build:docs` | 从章节源文件生成 `docs-data.js`                  |
| `npm run sync`       | 从同级 `../pi-web-ui` 同步产品元数据、目录与截图 |
| `npm run check`      | 检查脚本语法、资源、导航、双语锚点和内部链接     |

## 文件与事实源

| 文件                                                         | 维护职责                                                                                                                         |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`、`app.js`、`styles.css`、`homepage.css`         | 正式首页、共享交互与 Studio 布局                                                                                                 |
| `homepage-flow.js`、`homepage-flow.css`                      | 画布 / 群组协作示例、暂停与人工验收                                                                                              |
| `homepage-gallery.js`                                        | 真实产品截图的原始尺寸查看与焦点管理                                                                                             |
| `docs.html`、`docs.js`、`docs.css`                           | 文档页面骨架、路由、搜索和样式                                                                                                   |
| `scripts/docs-content/*.mjs`                                 | 中英文正文：`ch01`—`ch20`、安装 / 画布 / 群组教程，以及随手问、内置浏览器、设备与远程桌面、语音与画布、技能与工具可见性 5 篇专题 |
| `scripts/docs-content/installation.mjs`                      | 安装教程四步布局与双语文案，复用 ch02 参考说明                                                                                   |
| `assets/installation/`                                       | 安装教程实拍图及素材维护说明                                                                                                     |
| `scripts/docs-content/canvas-guide.mjs` / `groups-guide.mjs` | 画布与群组实操教程，按双语小节编写                                                                                               |
| `scripts/docs-content/tutorial.mjs`                          | 将教程小节转换为统一文档数据的辅助函数                                                                                           |
| `scripts/build-docs-data.mjs`                                | 按任务组织的导航与文档数据生成器                                                                                                 |
| `scripts/sync-data.mjs`                                      | 共享产品数据的生成与映射逻辑                                                                                                     |
| `docs-data.js`、`site-data.js`                               | 已提交的生成结果，不直接修改                                                                                                     |
| `assets/`                                                    | 截图、图标和演示视频                                                                                                             |
| `proposals/`                                                 | 设计探索与预览，独立于正式页面及正文事实源                                                                                       |
| `scripts/check-home-browser.py`                              | 首页交互、响应式、搜索与协作示例浏览器回归                                                                                       |

正文中的 CLI、工具与快捷键表使用共享数据渲染。修改正文后运行 `npm run build:docs`；修改目录数据后运行 `npm run sync`。生成结果也要提交，托管平台不会代替你生成。

## 安装教程维护

安装页保留桌面应用与命令行两条路线，记住用户主动选择的路线和系统。正文依次完成安装启动、项目选择、模型接入和首次回复；每一步提供完成标准。`ch02.mjs` 保存完整安装参考，`installation.mjs` 将它组织为四步教程与可展开说明，保留旧章节锚点。点击旧深链接、搜索结果或跨语言链接时，会自动显示对应路线并展开目标说明。

新增或更新安装方式时，修改对应参考说明与四步文案，保持中英文等价。不要把模型设置截图替换成系统提示词或服务 `/setup` 页面。截图使用独立演示工作区，拍摄版本、入口与替换方法见 `assets/installation/README.md`。模型可选、凭据已保存与实际收到回复分别代表不同的验证阶段。

## 内容修改与验证

1. 对照主项目当前代码核实命令、默认路径、权限和能力，不能仅按功能名推测。
2. 同步修改中文与英文，保留章节 ID 和已有段落锚点；新增章节的标题锚点使用章节前缀（如 `qa-`、`browser-`、`vault-`、`device-`、`voice-`、`skills-`），保证全站唯一。需要篇幅的安装说明应完整给出前置条件、命令和验证步骤。
3. 新增指南时在 `scripts/docs-content/` 建立源模块，并在 `scripts/build-docs-data.mjs` 中声明章节 `source` 与所属分组；锚点跨语言一一对应。
4. 生成相关数据，用 Prettier 格式化修改文件，再运行 `npm run check`。
5. 预览涉及的页面，检查手机布局、内部链接和可复制命令。

检查脚本以当前 Git HEAD 为兼容性基线，验证旧章节和锚点未丢失。它不能自动判断产品行为是否正确；核验依据与边界见 [DOCS-REVIEW.md](./DOCS-REVIEW.md)。

可选浏览器回归：本地预览设为 4198 端口，启动带 CDP 9333 端口的 Chrome，并安装 Python `websocket-client` 后执行：

```bash
python scripts/check-docs-browser.py
```

脚本使用自己的临时标签页，检查双语阅读、搜索、目录、主题、图片预览及桌面/手机布局。它依赖本机工具，不是部署前必需的运行时组件。

首页浏览器回归使用独立 Chrome 的 CDP 端口（默认 `19439`），需要 `uv` 与可访问的本地预览：

```bash
npm run check:home -- --url http://127.0.0.1:4173/ --cdp-port 19439 --output E:/tmp/pi-home-check
```

它只关闭自己创建的临时标签页，检查中英文及多种屏宽、截图对话框、键盘搜索、画布与群组切换、暂停 / 继续、人工验收门禁和减少动态效果，并将截图与检查结果写入指定目录。

## 部署到 GitHub Pages

仓库的 [.github/workflows/deploy-pages.yml](./.github/workflows/deploy-pages.yml) 在推送到 `main` 时运行 `npm run check` 并部署静态文件。仓库 **Settings → Pages → Source** 应选择 **GitHub Actions**。

也可以选择分支根目录直接托管，但该方式不会自动执行上述校验。`.nojekyll` 用于关闭 Jekyll 处理。页面资源采用相对路径，文档章节使用 `docs.html#章节或段落ID` 深链接。

## 相关项目

- [keel](https://github.com/xing-shuyin/keel)：产品源码与问题反馈。
- [插件社区目录](https://github.com/xing-shuyin/pi-web-ui-plugins)。
- [设置预设社区](https://github.com/xing-shuyin/pi-web-ui-presets)。

站点包声明为 MIT；产品许可证见[主项目 LICENSE](https://github.com/xing-shuyin/keel/blob/main/LICENSE)。
