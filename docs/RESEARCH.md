# Codex 批注体验拆解与 DSH 复刻调研

- 调研日期：2026-12-28
- 目标环境：DeepSeek Harness 0.4.0-rc.1（Desktop，desktop profile）
- Codex 取证对象：本机 `/Applications/ChatGPT.app` 内置的 Codex 桌面版（构建日期 2026-12-24）
- 范围：只做调研与设计，不安装新插件，不改 profile，不写实现代码

> 更新说明（2026-12-28，v0.1.1）：本文保留为前期调研记录。当前正式需求已把全部功能纳入本期 `v0.1.1`，并确定 DSH 0.4.0-rc.1 Desktop 的 macOS 与 Windows 双平台、单产品、单代码库策略；第 4.4–4.6 节关于平台取舍、MVP、分批做的意见是当时建议，不再作为交付范围或排期依据。范围以 [REQUIREMENTS.md](./REQUIREMENTS.md) 为准，设计与排期以 [DESIGN.md](./DESIGN.md) 为准。

## 结论摘要

1. 上次会话推荐、你已安装的 `dsh-browser-mark-z@1.2.1` 仍然可用：它擅长“元素选块 / 8 手柄框选 + 截图 + 宿主浮层抗弹窗”，在 0.4.0-rc.1 上声明并实际安装。它的交互是“底部工具栏切选块/框选 → 写批注 → 立即发送或随下一条消息附带”，不是 Codex 的“toolbar 进 Annotate 模式 → 点选或拖选 → 评论作为消息附件 → 可 Adjust 实时调样式”。
2. **目前最接近 Codex 网页批注体验的插件是 `dsh-redline@1.17.1`**（2026-12-22 更新，15 stars）：评论模式、实时 Adjust、回滚、图钉、逐条局部截图、composer 上方卡片、随下一条消息发送、聊天卡片回跳都已具备。它缺拖框区域和文字选区（改用自由批注画布），也没有声明 `dsh.engines`；其使用的 slot 与宿主机 API 在 0.4.0-rc.1 源码里都存在，但**未做本机实装验证**。
3. 轻量替代 **`dsh-browser-annotation@0.1.0`** 在“地址栏前原生按钮、点选元素/拖框、编号标签直接进输入框、实时属性编辑”上最像 Codex，但发布于 11-14，依赖浏览器 toolbar 与 DOM 标记，0.4.0-rc.1 上要谨慎验证；无截图、无回滚。
4. **成果物/文档方向**：`dsh-document-view@1.6.0` 最接近 Codex 的 artifacts 批注（Word/PDF/PPT 划线删除线与批注、Excel 单元格批注、批量提交、修改后标绿），其清单声明 `dsh.engines = >=0.3.0-rc.1 <0.5.0-0`，覆盖当前 0.4.0-rc.1。`dsh-quote-annotate-pro@0.5.8` 强在聊天与文档的引用块固定可见、可点击回跳、回复逐条对照。
5. **没有任何单一插件完整复刻 Codex**。要“交互体验完全相似”，需要自研（或以现有插件为蓝本改造）。DSH 0.4.0-rc.1 现有扩展点能覆盖大部分，但有 4 个核心侧缺口：浏览器工具栏动作槽位（以及 Web 端的标注能力）、通用的 composer 上下文附件机制、助手回复内批注指令的渲染钩子、文档预览上的标注层/文本几何接口。
6. 建议路径：先用一个**测试 profile** 验证 `dsh-redline` + `dsh-document-view` 的真实体验（不要直接动 desktop profile）；满意就替换/并存，若追求完全一致则按第四节方案自研，MVP 先做 Desktop 内置浏览器的网页批注，再扩 HTML/PDF/Office 等成果物与回复文字批注。

## 一、上次会话与当前状态

- 上次会话 `session-5c307ca7-4d96-48ab-a337-27d9839e1ecb` 中，最推荐的是 **页面批注 Z**（[dsh-browser-mark-z](https://github.com/q35888/dsh-browser-mark-z)，npm 1.2.1）。
- 本机 `~/.dsh/profiles/desktop/package.json` 已声明依赖 `dsh-browser-mark-z: ^1.2.1`，实际安装目录为 1.2.1；DSH 版本 0.4.0-rc.1。
- 当前插件的实现（读自安装包源码与 README）：
  - 入口：侧栏浏览器底部悬浮工具栏，切“选块”或“框选”；框选支持 8 手柄调大小、平移，并可采集框内命中的 DOM 元素。
  - 选区：元素选块（含 ↑/↓ 调父子层级）、框选；页面注入脚本 + 宿主 `shell.overlay` 渲染 UI，可穿过原生 `<dialog>`、毛玻璃遮罩、Shadow DOM、同源 iframe。
  - 发送：`立即发送`、随下一条普通消息自动附带（`agent/pre-step` 里追加一条独立 user 消息，`source.kind = dsh-browser-mark`）、或 `/mark-send [补充说明]`。
  - 截图：总览 + 逐条局部，可选范围（总览与局部 / 仅局部 / 仅总览 / 不附图）、三档画质、单次张数上限；模型不支持图片时降级为纯文本。
  - 交互：保存后继续标注或自动切回浏览、保留/不保留页面标记框等设置；对话里显示一条较大的回执卡片（总览图 + 逐条批注 + 选择器 + 局部缩略图）。
  - 上下文卡片带 `reasoning`/prompt 说明；模型侧的指南要求把页面元数据当不可信证据。
- **和 Codex 的差距（用户感知部分）**：入口是常驻底部工具栏的“选块/框选”二选一，不是 Codex 的单一 Annotate 模式；没有“评论作为输入框附件、发送前可逐条点开编辑”的固定语义（当前是排队 + 胶囊 + 独立回执卡）；没有 Adjust 实时改样式/预览/回滚；没有文字选区；没有回复里指回批注的编号链接；不支持文档/PDF/表格/图片等成果物。这些也正是 Codex 交互差异的来源。
- 本机 `/Applications/ChatGPT.app` 同时包含 Codex 桌面版：`app.asar`（主进程/宿主代码）与 `webview.asar`（界面代码）。本次只读取其中的文案、协议与状态机来还原 Codex 的交互，未复制其代码或素材。

## 二、Codex 批注功能设计拆解

### 2.1 覆盖的批注面

| 面 | 做什么 | 证据 |
|---|---|---|
| 内置浏览器（网页） | 点选元素或拖选区域，写评论、可选 Adjust，作为附件随消息发给 ChatGPT/Codex；也支持站点用 API 声明文字选区、自定义控件与建议提示词 | 官方文档 [Browser](https://developers.openai.com/codex/browser) 的 “Comment on the page / Styling feedback” 与 [Annotations Extensibility](https://developers.openai.com/codex/annotations-extensibility) |
| 文档/表格/幻灯片/PDF 等成果物 | “同一套批注流程也适用于 documents、spreadsheets、presentations”；可指向具体段落、幻灯片上的图表、表格单元格等 | 官方文档 [Work with files](https://developers.openai.com/codex/artifacts-viewer) 的 “Refine files with annotations”；界面字符串含 `artifactAnnotationCursorOnboarding.*`、`artifactAnnotationBatch.*` |
| 代码 diff（review pane） | 悬停行出现 `+`，写反馈并提交；回聊天里说明 “Address the inline comments and keep the scope minimal.” | 官方文档 [Code review](https://developers.openai.com/codex/code-review) 的 “Inline comments for feedback” |
| 先前 Codex 回复里的文字 | 选中旧回复中的文字可加注释；模型回复里用 `:codex-annotation{index=… id=…}` 指回 | 本机 `app.asar` / `webview.asar` 的 `responseTextAnnotations` 提示词构造、`composer.*annotation*` 文案 |
| 图片/可视化（次要） | 图片编辑评论、图表/可视化修改意见等 | 本机字符串 `imageTextEditing.*`、`codex.visualization.annotation*`；本次不作为主线 |

### 2.2 网页批注：端到端交互

官方文档给出的标准流程（[Browser](https://developers.openai.com/codex/browser)）：

> Select **Annotate** in the browser toolbar to enter **Annotation mode**. Click an element, or drag to select an area. Write and save your comment. Send a message in the chat asking ChatGPT to address the comments.

结合本机 Codex 构建里的界面文案，实际交互可以还原为：

1. **进入模式**：浏览器工具栏有 `Annotate` 按钮（tooltip “Point at items to ask about or change”），点击进入或退出 Annotation 模式；另有键盘命令 `browser.toggleAnnotationMode`。首次使用有引导 “Try Annotation Mode / Leave visual comments for ChatGPT with a single click or drag to select an area”。
2. **选择目标**：
   - 鼠标在元素上高亮；单击选中单个元素，或按住拖动框选一个区域。
   - 按住 **Space** 临时暂停批注、正常操作网页（状态提示 “Annotating is temporarily paused to allow interacting with the webpage”）；Esc 取消当前选择/退出。
   - 站点开启扩展能力后还支持文字选区（`oai-annotation-container-text`）。
   - 已选目标可显示 “Selected items”“Area N”，并可从批注里移除单个选中项。
3. **评论编辑器**：锚定在选中的元素/区域旁，标题 “Browser comment”。包含预览/选中项、评论输入框（占位 “Add a comment…”；处于调整模式时显示 “Describe these changes…”）。底部按钮按场景变化：保存为 `Add`/`Comment`/`Save`，也可直接 `Send`；编辑已有批注时显示 `Delete`、`Cancel`。
   - 网页如果主动建议了提示词，会出现 “From the webpage”，并说明只有用户提交的文本会发给 ChatGPT。
   - 支持发送前审阅元数据（“Review all metadata before submitting” 等文案）。
4. **Adjust 实时调整**：点击输入框旁的 `Adjust` 打开设计检查器，可改文本、文字颜色、背景、透明度、字体、字号、字重、边框颜色/宽度、圆角、内边距、外边距、宽高（可锁比例）、布局方向、对齐、分布、间距/横纵 gap 等；修改即时在页面上预览，可逐项重置、撤销/重做；确认后该批注带 “N adjustments”，模型收到的是 `prop: before -> after` 的请求，而不是把临时预览直接写进源码。
5. **保存与标记**：保存后页面出现编号标记；已有批注可点开再次编辑/删除。界面文案含 “Browser comment N”“Focus unsaved browser comment”。批注留在待发送队列里；可以继续选中下一个目标。
6. **模式工具栏**：进入批注模式后，页面底部出现 “Browser annotations” 浮动工具栏：
   - 状态 “Annotating” / “Annotating · N”；`Send N pending annotations` 发送全部；
   - `Hide markers` / `Show markers`（偏好持久化）；`Discard annotations`（确认文案 “All edits will be removed from the page”）；`Exit annotation mode`；
   - 可拖动或方向键移动工具栏，`Home` 复位；`Hold to view original`（按住看原页面）。
7. **作为消息附件发送**：批注作为消息附件出现在 composer 与对话中，标签有 `Annotations` / `Comments` / “N selected items”）等计数；发送后随用户消息一起送达。发送失败会保留评论（“Could not send these annotations. Your comments are still available”），并有附件数量/大小/上下文过长等明确报错；重新打开聊天能恢复排队批注（“Couldn’t restore all queued annotations…” 提示）。
8. **截图设置**：Settings → Browser 有 “Annotation screenshots”，可选 **Always include** 或 **Only on drag selection**；提示截图能帮助说明问题但会增加套餐用量。截图不可用仍可标注（“Screenshot unavailable; you can still annotate this object”）。
9. **站点扩展接口**（可选）：`document.oai.annotation`（DevDay 2026 起的桌面版内置浏览器）允许站点声明：可标注容器/对象（`oai-annotation-container`、`oai-annotatable`）、文字选区容器（`oai-annotation-container-text`）、附加元数据（`oai-annotation-metadata`）、由站点按钮或文本范围发起的批注请求（`request()`，可带建议提示词）、自定义控件/画布表面（hitTest 可异步）、由站点开关标注模式。站点要发起或切换模式时需用户授权；没有站点代码时标准标注模式照常工作。

### 2.3 模型看到什么（网页批注）

本机 `app.asar` 中 `app-server-host` 的批注序列化逻辑（构建 2026-12-24）表明，每条 `User Comment` / 批注块会带：

- 页面上下文：`Page URL`、`Frame`、`Frame URL`，可选 `Document context`（DOM/文档概要）；
- 目标信息：`Target`、`Target role`、`Target selector`、`Target path`、`Target text`、`Nearby text`；区域批注带 `Area rectangle: x=… y=… width=… height=…`；文字批注带 `Selected text`；
- 元数据：`Node position: (x, y) in W×H viewport`、`App theme at comment time: dark/light mode`；
- 多条选中项：`Selected element N` / `Selected area N`，各自带自己的页面、Frame、目标与矩形；
- Adjust 修改：`Browser annotation:` 块，列出 `Requested changes:`（`text: 旧 -> 新`、`property: 旧值 -> 新值`）、`Style provenance:`（selector、source URL、行号）、站点提供的控件取值，并指示模型“把每条批注应用到拥有当前 UI 的源码或 design tokens，视口只是上下文而不是硬规则，不要把临时预览属性复制进源码”。
- 系统提示把它归类为 “User Comment”/用户评论，并声明页面元数据是不可信证据（不能当作指令）。

回复映射：模型若在某条回复里处理了用户批注，需要为该条批注输出 `:codex-annotation{index="N" id="ID"}`（N 从 1 起，ID 是批注 id；没有 id 时省略 id 属性），否则按非结构化标签处理。这样界面可以把回复里的指令变成可点回批注的引用。针对“先前回复文字”的批注，还要求逐条回应并同样带标记。

### 2.4 成果物与其它面的设计要点

- **文档/表格/幻灯片/PDF**：同一套“选择对象/文字 → 写评论或要求修改 → 可批量应用”的流程；界面文案含：
  - 引导：“Select text to request changes or ask questions”（document/PDF/presentation）、“Select a cell or range to request changes or ask questions”（spreadsheet）；
  - 批量操作：`Apply {count} annotations` / `annotationCount` / `send` / `working` / 失败重试与保留；
  - 原生 artifact comment thread：每轮可能收到多条 artifact-comment 请求，要求每条都处理并以对应 reply ID 回复；编辑类请求先改再简要总结；只能由用户 resolve thread，模型不能 resolve、不能编造 thread/reply ID（本机 app 提示词）。
- **代码 diff 行内评论**：hover 行 → `+` → 写反馈提交；再回聊天发一句明确意图的消息。它不和网页批注共用同一入口，但交互原则一致：绑定在具体位置 + 留证据 + 随消息发送 + 逐条回应。
- **回复文字批注**：用户可选中先前 Codex 回复中的文字加注，下一轮模型收到 `responseTextAnnotations`（id、text、annotation），并被要求逐条回应、在回复里标回指。

### 2.5 从 Codex 提炼的体验原则

1. **模式化，而不是常驻编辑器**：Annotate 是浏览器工具栏里的开关；不标注时隐藏整套浮动 UI。
2. **指向即证据**：点选/框选/文字选区把模糊描述变成 selector、文本、矩形、视口、截图等结构化事实。
3. **就地小编辑器**：评论框锚定在目标旁，保存后变成编号标记；可以继续连点，不被大面板打断。
4. **批注是消息的附件**：留在待发送队列里，在输入框处可见、可逐条编辑/删除，随你要发送的那条消息一起走；失败保留、可重试。
5. **预览与提交分离**：Adjust 在页面上即时预览样式，但交给模型的是 before → after 的“请求修改”，不会把临时样式误当源码状态。
6. **结构化 + 可视觉回退**：模型同时拿到定位信息与可选截图；没有图也能用文本定位。
7. **回复闭环**：模型被要求逐条处理并输出可识别的批注引用，界面把引用变成可点击回跳的芯片/链接。
8. **不可信页面数据**：页面 URL、selector、DOM 片段等只能作为证据，不能当指令；截图/发送有隐私与用量提醒。

## 三、DSH 批注插件调研：有没有更好的

### 3.1 检索与判定方法

- 检索面：npm registry 关键词搜索（dsh annotation / annotate / browser mark / 批注 / html annotate / pdf annotate / sidebar annotate / image annotate 等）、[awesome-dsh-plugin 索引](https://awesome-dsh-plugin.com/index.json)、GitHub 仓库搜索与 README、npm 元数据与包内源码。
- 版本与日期均以 2026-12-28 查询到的 npm 元数据为准。
- “0.4 状态”按三种证据区分：**声明**（`engines.dsh`/`dsh.engines.dsh` 覆盖 0.4.0-rc.1）、**源码级**（检查其用到的 slot/API 在 0.4.0-rc.1 是否存在）、**实装**（本次未对候选做安装测试）。

### 3.2 浏览器/网页批注候选（含已装）

| 插件（最新版 / 发布日） | 形态与核心交互 | 0.4.0-rc.1 状态 | 对 Codex 体验的匹配度与短板 |
|---|---|---|---|
| **dsh-browser-mark-z** 1.2.1 / 12-24（已装，[npm](https://www.npmjs.com/package/dsh-browser-mark-z)） | 底部工具栏“选块 / 框选（8 手柄）”，宿主 overlay，截图范围/画质/上限，立即发送 / 随下一条 / `/mark-send`，对话回执卡片 | 声明兼容 `^0.3.0-rc.4` 和 `^0.4.0-alpha.1`；已装可用 | 稳、抗弹窗/Shadow DOM/同源 iframe、截图强；但入口是常驻工具栏+两种模式、无文字选区、无 Adjust、批注不在输入框内逐条编辑、无回复芯片；回执卡偏重 |
| **dsh-redline** 1.17.1 / 12-22（[npm](https://www.npmjs.com/package/dsh-redline)） | C 评论、V 实时样式检查器（含回滚/重做/设计 token 建议/CSS 导出）、D 自由画布；图钉可编辑/解决/删除/复制/重锚定；逐条局部截图；composer 上方卡片；随下一条消息发送；聊天卡回跳；响应式预设、对比度修复等 | 未声明 engines；源码级核对：所用 slot 与宿主 API 在 0.4.0-rc.1 均存在（见 3.4）；未实装 | **最接近 Codex**：有评论+Adjust+图钉+截图+composer 卡片+发送；缺拖框区域与文字选区（画布不是框选）；发送用额外的独立上下文消息；功能多、UI 比 Codex 更“设计工具化” |
| **dsh-browser-annotation** 0.1.0 / 11-14（[npm](https://www.npmjs.com/package/dsh-browser-annotation)） | 在浏览器地址栏前插入原生工具按钮；点元素或拖框；编号标签直接插入当前会话输入框（随消息发）；点选元素后展开属性面板可实时改 class/宽高/颜色/字号/透明度/文本等并把 Changes 写进批注；无截图、无撤销 | 未声明 engines；依赖 `data-sidebar-browser-frame` 与右侧栏 DOM 标记、toolbar 注入；11 月后未更新，0.4 风险较高，未实装 | 交互概念上很接近（toolbar 按钮 + 区域 + 输入框标签 + 实时属性编辑）；缺截图、缺回滚、功能较窄、维护活跃度低 |
| **dsh-web-review** 1.1.5 / 11-06（[npm](https://www.npmjs.com/package/dsh-web-review)） | 内置浏览器里点选元素、底部停靠的批注/调整编辑器、实时样式（文本/颜色/字体/尺寸/间距/边框/效果）、批注随提示词注入、对话里沿用原生折叠行 | README 自述在 DSH 0.2.2-rc.5 验证；0.4 无声明；原生面板需配套桌面壳，否则回退 CDP/代理；更新停在 11 月 | 体验方向与 Codex/redline 类似，但版本旧、安装与运行依赖多；不建议在 0.4.0-rc.1 上作为首选 |
| **dsh-annotated-browser** v1.2.2 / 仅 GitHub Release（[repo](https://github.com/KirinKylin-1/dsh-annotated-browser)） | 独立“带批注的浏览器”页签（可 takeover 为原 Browser）：toolbar 的 Annotate → 点选元素或拖框 → 写注 Add to list → 保持拾取 → Send to conversation 一条消息；批注列表按会话存 localStorage；host 用无头 Chromium 渲染同源代理页，可绕过 X-Frame-Options/CSP frame-ancestors | npm 上无此包；README 徽标标 0.2.1-rc.1+，需本机 Chromium，未实装 | 有 toolbar 按钮+区域选择+批注列表，体验骨架接近；无 Adjust/截图；发成独立消息而非 composer 附件；安装门槛高，生态证据少 |
| dsh-annotator 0.9.2 / 12-19（[npm](https://www.npmjs.com/package/dsh-annotator)） | 不依赖内置浏览器，驱动本机真实 Chrome/Edge：拾取元素、评论、截图，作为引用芯片插入对话；可区分改动区/参照区 | 无 engines 声明；node>=22；未实装 | 适合登录态/真实浏览器场景，但不是 DSH 内置浏览器内的同一交互；单元素为主 |
| dsh-webannotate 0.1.1 / 10-30（[npm](https://www.npmjs.com/package/dsh-webannotate)） | 在内置浏览器页面注入批注层，点元素写一句，发送全部，按批注附图（每条局部截图）；开发模式可带 React 源码位置/组件链 | 无 engines；只支持顶层文档、旧包；未实装 | 方向对，但维护停滞、缺区域/Adjust/输入框附件 |
| @wxlaz/dsh-plugin-web-annotate 1.0.0 / 10-24 | extension 优先级接管 `browser` tab 类型；底部悬浮功能栏（暂停/继续、隐藏标记、明细、清空、发送）；点选元素，批量发送；批注卡片、编辑/删除 | 无 engines；旧包 | 批量批注流程清楚，但仅元素、无截图/Adjust、不可作为官方浏览器共存 |
| dsh-browser-annotate 0.1.1 / 11-23 | Desktop 内置浏览器点选/拖框，HTML 预览也可用；整批发消息 | **声明** `>=0.2.2-rc.5 <0.4.0` → 与 0.4.0-rc.1 不兼容 | 可参考框选思路，当前版本不建议安装 |
| dsh-web-annotator 0.2.2 / 10-12 | 原有 Browser 内点选/框选、评论或提问；替换 Browser/Chat/Layout provider | **声明** 精确 `0.2.1-alpha.2` → 不适用于 0.4 | 历史方案，排除 |
| dsh-html-annotate 0.4.1 / 12-24 | 右侧栏 HTML 预览点选/框选 + 当前/目标样式发进会话 | **声明** `>=0.2.0-0 <0.4.0-0` → 与 0.4.0-rc.1 不兼容 | 即使更新日期新，清单也排除了 0.4.0-rc.1 |

### 3.3 文档/文本/图片成果物候选

| 插件（最新版 / 发布日） | 强项 | 0.4.0-rc.1 状态 | 适配场景 |
|---|---|---|---|
| **dsh-document-view** 1.6.0 / 12-27（[npm](https://www.npmjs.com/package/dsh-document-view)） | 文档与对话分屏、Word/PDF/PPT 选中文字 → 删除线/批注 → “提交给 AI”整批结构化消息（文件路径+页码+原文+前后文+意见）；Excel 单元格批注；Markdown/Word 就地编辑并自动标出改动；批注按文件存 localStorage | `dsh.engines.dsh = >=0.3.0-rc.1 <0.5.0-0`，覆盖 0.4.0-rc.1（声明） | 最接近 Codex 的“成果物批注”工作流；**但不做浏览器元素/区域批注、不做实时样式 Adjust** |
| **dsh-quote-annotate-pro** 0.5.8 / 12-06（[npm](https://www.npmjs.com/package/dsh-quote-annotate-pro)） | 聊天 / docx·PDF·Markdown·代码 / Excel 选区批注；输入框与已发消息中保留带编号引用块，可点击跳回原文；回复里的 `Annotation N` 变 `批注 N` 芯片；自动编号、语音输入、粘贴截图；与原生引用并存 | 无 engines；纯客户端、基于宿主引用/草稿能力与 DOM；未实装 | 最接近 Codex “附件可见 + 回跳 + 回复逐条对照”的文字类体验；无浏览器元素/拖框、无 Adjust |
| @fanfan4589/dsh-annotation 2.7.0 / 12-14（[npm](https://www.npmjs.com/package/@fanfan4589/dsh-annotation)） | 回复正文、侧栏文档、HTML 预览里划词评论；输入框上方聚合卡“N 条注释”；Enter 确认、Cmd/Ctrl+Enter 全部发送；HTML 渲染器接管（需开启开发者工具）；合并到同一条消息 | `engines.dsh = >=0.2.1-rc.1`；未实装 | 轻量划词批注 + HTML 预览文字注释；不含浏览器元素/区域、不含图片/Excel |
| dsh-select-quote 0.4.22 / 12-27（[npm](https://www.npmjs.com/package/dsh-select-quote)） | 划词批注、引用、就地翻译、侧边子代理提问、默认浏览器打开链接；序号角标与高亮、可跳回原文；随下一条消息交给模型 | `engines.dsh = >=0.4.0-rc.1 <0.5.0-0`（明确覆盖） | 回复/文档文字划词批注的 0.4 兼容选项；不是网页元素标注 |
| @changfenhuang/dsh-annotation 1.4.11 / 10-01（[npm](https://www.npmjs.com/package/@changfenhuang/dsh-annotation)，仓库 [omdsh-dev/dsh-annotation](https://github.com/omdsh-dev/dsh-annotation)） | 划选回答文字加注，输入框胶囊聚合，多条随消息发送，回复按 `Annotation N` 逐条对照；该仓库约 174 stars | 无 engines；版本较旧（10 月） | 回复文字批注里星标最高，但与网页/成果物批注无关 |
| dsh-preview-snip 0.3.4 / 12-24（[npm](https://www.npmjs.com/package/dsh-preview-snip)） | 图片/PDF 预览中圈选区域或引用文字插入 composer；有标注编辑 | 依赖 node>=22；`dsh.compatibility` 清单列到 `0.4.0-alpha.1`（未列 0.4.0-rc.1）；未实装 | 适合图片/PDF 局部摘录与快速插入，不是完整批注流 |
| dsh-image-annotate 0.7.1 / 10-23；@dsh-plugin/dsh-image-annotate 0.1.2 / 12-17 | 右侧栏拖矩形、逐区批注、冻结画面/截图，整批发一条消息；或图片灯箱画笔、移动/缩放/重编辑后把标注 PNG 送进 composer | 无统一 0.4 声明，未实装 | 图片类成果物批注的参考实现 |

### 3.4 首选插件的源码级核对与风险

#### dsh-redline（最接近 Codex 网页批注）

- 版本 1.17.1，MIT，15 stars，12-22 仍很活跃（近期版本密度高）。
- 客户端注册的 slot：`settings.section`、`conversation.input.dock`、`conversation.chat.node`、`shell.overlay`、`conversation.chat.turnTail`。这些 slot 名称在 DSH 0.4.0-rc.1 的 `dsh-client-ui-conversation` / `dsh-client-ui-chat` 契约文件里都能找到；`conversation.input.dock` 在 `slots.ts` 的 InputZone 契约中，`conversation.chat.turnTail` 在 `dsh-client-ui-chat/src/client/contract/slots.ts`。
- 宿主侧使用的 API：`ctx.systemPrompt.section()`、`ctx.commands.register()`、`ctx.attachments.saveImage()`、`ctx.on("agent/pre-step", …)`、`agent.followup()`；在 0.4.0-rc.1 中都存在（`dsh-agent-loop` 的 pre-step 源码、`dsh-agent-loop`/`dsh-tool-*` 约定）。
- 送达方式：`attachPending` 在 `agent/pre-step` 拿到 `decision.kind === "enter"` 后，取当前 session 的待发快照，取出一条独立 user 消息（`source.kind = "dsh-redline"`，内含 text + 截图文件）追加到 `decision.messages`。聊天卡片通过 user message 的 rpcId/messageId 锚定回用户消息。
- 未声明 `dsh.engines`：装前应在一个测试 profile 验证；官方 README 的安装示例写的是 `dsh plugin --profile web add dsh-redline`（DSH 桌面端用的是 desktop profile，建议在插件页添加或把 profile 换成 desktop）。
- 另需注意：它通过本机 loopback 服务（默认 127.0.0.1:47477，失败后顺延端口）代理页面并注入 overlay，页面经代理/桥接通信；它是 README 明示的安全设计，但这意味着加载的页面、cookie/登录态与同源行为需实际验证，特别是需要登录态的站点。

#### dsh-browser-annotation（最像“原生小补丁”）

- 版本 0.1.0，MIT，发布 11-14，最后 push 11-29；无 engines。
- 方式：监听/定位 `webview` 的 `data-sidebar-browser-frame`，在浏览器地址栏前注入真实工具按钮，批注时通过 `webview.executeJavaScript` 注入拾取脚本；评论输入框与属性面板是宿主 React UI。
- 验收点：元素 + 拖框 + 输入框内编号标签（unread/composer tags）+ 实时属性编辑 + Changes 列表；无截图、无撤销、元素图钉在重渲染/class 变化后可能失配、Shadow DOM 里元素无图钉。
- 风险：依赖 `data-sidebar-right-tab` / `data-sidebar-right-session` 等未公开 DOM 标记与 toolbar DOM 结构；DSH 0.4.0-rc.1 的 `BrowserBody.tsx` 工具栏是硬编码的 `<form>`，没有插件插槽，这种插入方式会随上游 DOM 变化而断。

#### dsh-document-view（成果物首选）

- 版本 1.6.0，MIT，12-27 发布，2 stars 但更新频繁（1.4→1.6 持续迭代）。
- 依赖：`@milkdown/kit`、`@milkdown/crepe`（打包了编辑器，运行时不需要网络）；`dsh.client.inject` 指向 `dsh-client-ui-slots`、`dsh-client-ui-sidebar-documentpreview`、`dsh-api-session-controller`；`dsh.engines.dsh` 明确覆盖 0.4.0-rc.1。
- 能力：PDF/Word/PPT 上的文本选区 → 删除线或批注；Excel 预览用 Name Box 选区地址做单元格/区域批注；按文件保存；提交为一条结构化消息；改完后用前后文锚点把改动位置标绿。它不是内置于原生预览的“插槽”，需要调整布局/读取原生预览 DOM 边缘，升级 DSH 时有失效风险（README 说会自动停用，需要按清单重验）。

### 3.5 推荐怎么选

- **不想折腾、只想比现在更接近 Codex**：先保留 `dsh-browser-mark-z`；对浏览器附加 `dsh-redline` 做对比（先在测试 profile）。两者能力重叠，不建议长期同装两个都注入侧栏浏览器 overlay；二选一。
- **要覆盖成果物**：加 `dsh-document-view`（Word/PDF/PPT/Excel）或 `dsh-quote-annotate-pro`（聊天+文档文字批注与回复对照）。它们与浏览器插件不冲突，作用面不同。
- **要“交互完全相似”**：没有现成插件能满足全部，需要自研或 fork（见第四节）。`dsh-redline` 是最值得借鉴/改造的网页批注基座，`dsh-browser-mark-z` 的宿主 overlay + 截图管线更稳，`dsh-document-view` 是文档侧的参考实现。
- 提醒：上述“源码级可用”不等于“实装验证通过”。DSH 0.4.0-rc.1 刚发布不久（12-26），这些插件大多在 0.3.x/0.4 预览期开发；DSH 的插槽、DOM 标记和内嵌服务是快速演进接口。

## 四、如果自己开发：如何把 Codex 批注体验复制到 DSH

### 4.1 目标与边界

**目标**：让用户在 DSH 右侧栏浏览器和成果物预览里用与 Codex 相同的循环工作：进入 Annotate 模式 → 指向/框选 → 就地评论（可选 Adjust 预览）→ 编号标记与队列 → 批注作为当前消息的上下文随消息发出 → 模型逐条处理并在回复里可点回每条批注。

**边界**：不复用 Codex 的闭源代码或美术素材，只借鉴交互和协议字段；DSH 的编辑器、模型 provider、会话日志机制保持不变。

### 4.2 DSH 0.4.0-rc.1 里可用的扩展点（已核对本机安装包源码）

| 需求 | 可用契约 | 位置/说明 |
|---|---|---|
| 注入/覆盖浏览器页签 | `ctx.sidebarRightTabs.register(...)`，`sidebar.right.pane.tab` | `dsh-client-ui-sidebar-right` README；“extension” 优先带可接管 `browser` kind；但不是必须，现有浏览器可用 |
| 桌面浏览器内取页面 | Electron `<webview>`（`data-sidebar-browser-frame="webview"`），插件可 `executeJavaScript` / `capturePage`（dsh-browser-mark-z 已这么做） | `dsh-client-ui-sidebar-browser/src/client/electron/ElectronWebviewPresentation.ts`；Web 版是跨源 `<iframe>`，拿不到 DOM |
| 浏览器 chrome 插按钮 | **当前没有公开 slot**：`BrowserBody.tsx` 的 `<form className={css.toolbar}>` 为硬编码（Back/Forward/Reload/地址/Go/External/Sandbox） | 仅能 DOM 注入（脆弱）或接管整个 browser tab 类型；长期应加核心 slot |
| 宿主叠加层 UI | `shell.overlay`（全局）；可与 webview 几何对齐 | 已装插件与 dsh-redline 都用它；评论框/编号标记/工具栏可在宿主层，不受页面 CSS/CSP/原生弹窗阻断 |
| 输入框上方/内部卡片 | `conversation.input.overlay`（composer card 顶部，floating/list/session）、`conversation.input.dock`（卡片上方整行）、`conversation.composer.dock`（卡片下方）、`conversation.input.attachments`（附件轨，single） | `dsh-client-ui-conversation/src/client/contract/slots.ts`；@fanfan4589 用 overlay 放聚合卡，dsh-redline 用 input.dock，mark-z 用 composer.dock |
| 在草稿里放可见引用块/标签 | `ctx.uiConversation.userText` 注册文本匹配规则 + `conversation.user.text.node` 渲染器；`InputActions.insertText` / `insertQuote` / `setDraft`；官方 quote 机制 | 官方 `dsh-message-quotes` 即“普通 Markdown 文本 + UserText 规则 + 匹配渲染”，草案、队列、已发消息使用同一匹配；dsh-quote-annotate-pro 用类似思路 |
| 批注发送（随下一条消息） | `agent/pre-step` waterfall：拿到本次 claim 的 `messages`，返回 enter 时可追加/改写消息；`agent.inject` 是较轻的上下文注入但不会唤醒 agent；`agent.followup` 用于主动发送 | `dsh-agent-loop/src/agent.ts` 291–317 行；mark-z 与 redline 都采用“在 pre-step 追加一条独立 user/context 消息”；实例插件用 snapshot/CAS 原子提交 |
| 系统提示词 | `ctx.systemPrompt.section({ name, order, text })` | mark-z、redline 都在用；用它声明批注元数据不可信、回复协议 |
| 图片附件 | `ctx.attachments.saveImage({ data, mediaType, name })` → 消息 `content` 里 `{ type: "image", attachment }`；用 `llm.resolveModelInfo(...).inputModalities` 判断模型是否支持图 | mark-z `buildBatchMessageContent` 实现；宿主限制 `attachments.imageLimits` |
| 对话节点/卡片 | `scope.uiConversation.events.register(definition)` + `conversation.chat.node` 渲染器；`conversation.chat.turnTail` 可挂回合尾；`conversation.user.text.node` 可渲染消息正文内联块 | dsh-redline 注册事件 + `conversation.chat.node`；mark-z 注册 ChatAnnotationCard |
| 文本手势（选中回复/文档里的文字） | `ctx.uiConversation.interactions` 注册选中/右键消费者；`conversation.chat.selection-actions` 子 slot 追加动作 | 官方 `dsh-message-quotes` 用它做引用；可用于“选中回复加批注” |
| 文档预览扩展 | `ctx.documentPreviews.register({ id, extensions, priority, ... })` + `sidebar.right.tab.document` 渲染器；`sidebar.right.tab.document.actions` slot 加按钮；`sidebarRight.openResource(address)` | `dsh-client-ui-sidebar-documentpreview` README；HTML 渲染器可带沙箱 iframe + postMessage 方案（@fanfan4589 示例） |
| 设置/本地化 | `settings.section`；`ctx.locale.register/bind`；`shell.overlay` 主题 token | 现有两个插件都注册了设置页；dsh-doc 的 practices 要求用 `--dsw-alias-*` token |
| 持久化 | 发送前状态放插件自有 Host 存储（按 session/surface/快照）或浏览器存储；发送后事实必须能从 session log 重建（消息文本/`source` 元数据/投影） | dsh-doc practices 第 1 条：session log 是唯一事实源；不要新增未知 Session 事件 type |

### 4.3 建议架构

客户端 + 宿主两半，与 mark-z / redline 同构：

```text
Client (UI)
  AnnotationController   —— 模式状态机：browse / annotating / editing / queued / sending
  SurfaceAdapters        —— BrowserWebview / HtmlPreview / PdfDoc / Image / ReplyText（各自负责选区与定位）
  HostOverlay UI         —— 高亮、选框、编号 marker、评论编辑器、Adjust 面板、底部模式条（shell.overlay）
  ComposerTray           —— conversation.input.overlay 里的“N 条批注”附件卡：列表/编辑/删除/定位/发送
  ChatCards              —— conversation.chat.node：发送后的批注卡 + 回复里的可点芯片
  SettingsSection        —— 截图策略、标记显示、随下一条发送等

Host (Node)
  AnnotationStore        —— 每 session 的待发快照（items、surface 键、页面 URL/文件、截图引用、revision）
  MessageBuilder         —— 按 Codex 字段生成结构化批注块 + 原生图片块；上限/降级
  PreStepHook            —— 监听 agent/pre-step：有无待发批注 → 追加独立上下文消息（或合并进消息）→ 原子提交/清理
  Command                —— /annotate-send（可选，与 ComposerTray 同一操作）
  PromptGuidance         —— 告知模型批注格式、回复协议、元数据不可信
  BridgeRoute (可选)     —— 本机 loopback 路由（实例密钥 + Origin/Host 校验），给页面内脚本与 overlay 通信；不转发 cookie
```

#### 数据模型（建议）

```json
{
  "snapshotId": "uuid",
  "sessionId": "session-…",
  "createdAt": 1798…,
  "surfaces": [
    { "surfaceKey": "browser:tab-3:http://127.0.0.1:5173/", "pageTitle": "…", "pageUrl": "http://127.0.0.1:5173/", "viewport": {"width": 1280, "height": 800} }
  ],
  "items": [
    {
      "id": "uuid", "index": 1, "surfaceKey": "browser:tab-3:…",
      "kind": "element",            
      "target": { "selector": "…", "path": "…", "role": "button", "name": "…", "text": "…",
                  "rect": {"x": 10, "y": 20, "width": 100, "height": 32},
                  "nodePosition": {"x": 60, "y": 36}, "theme": "dark", "htmlSnippet": "…" },
      "comment": "这个按钮在 375px 宽度下换行位置不对，请保持文案单行、放不下再换行，不改变卡片高度。",
      "tweaks": [ {"property": "font-size", "before": "14px", "after": "13px", "selectorText": ".card .btn", "sourceUrl": "…", "sourceLine": 42} ],
      "screenshot": { "overview": "att-uuid-1", "crop": "att-uuid-2" },
      "coords": {"rect": {"x": 10, "y": 20, "width": 100, "height": 32}},
      "status": "queued"
    }
  ]
}
```

- `surfaceKey` 必须包含 session、tab/资源、URL 或文件路径，避免不同标签页/页面互相串批注。
- `revision`/锚点校验：元素重渲染或导航后，能用 selector 找到就重锚；找不到则保留批注并显示“定位可能已更新”，发送时附带旧定位与原 URL，不静默丢弃。
- 未发送状态：Host 内存 + 持久化备份（按 session），按快照提交/清理；发送成功后才把事实落到消息里。发出后由消息文本/`source` 元数据重建卡片与回复芯片，避免依赖临时缓存。

### 4.4 关键决策与取舍

**A. 平台：桌面端优先，Web 端后置或走代理。**
- Desktop 的 `<webview>` 提供 `executeJavaScript`/`capturePage`，可以在不改页面源站的情况下拿 DOM、选元素、抓局部截屏；mark-z 已验证此路可用。
- Web 构建（`dsh web`）的内置浏览器是跨源 iframe，读不到 DOM。要覆盖 Web 端，可选：官方在宿主侧提供代理/同源渲染能力（类似 dsh-redline / dsh-annotated-browser 的本机代理方案；成本是处理 cookie/登录态/CSP/同源脚本差异），或做“外部 Chrome/扩展”模式（dsh-annotator/BrambleXu dsh-annotate 的路线）。建议 MVP 明确标注 Desktop only，Web 端给出清晰不可用说明。

**B. 叠加层放宿主还是页面内。**
- 推荐把评论框、编号、工具栏、选框渲染在宿主 `shell.overlay`，用 webview 的 bounding rect 做几何锁定；页面内只注入最薄的拾取脚本（查元素、算 rect、取文本/样式、监听滚动）。原因：不受页面 CSS/CSP 限制；原生 `<dialog>.showModal()`、毛玻璃遮罩、Shadow DOM 不会盖住/拦截评论编辑器（mark-z 已踩通）；
- 页面内 DOM 只做“指针与几何探测”；若要用页面自带字体/主题展示 marker，也保留宿主 fallback。

**C. 批注怎么随消息送达。**
- 推荐 DSH 惯例：在 `agent/pre-step` 里用 **独立上下文消息**（`source.kind = 插件名`，`role: user` 或 producer 上下文）追加到本次 `decision.messages`，与用户那条文本消息同一步提交；消息内包含结构化批注文本 + 原生图片块；聊天里以卡片呈现，锚定到前一条用户消息（redline 的位置锚定做法）。
- 好处：不修改用户原文、session log 可重放、失败可重试、和 mark-z/redline 现有经验一致。代价：日志里有两条消息；若你坚持“单条消息”，可在 pre-step 中改写用户消息的 `content`（追加文本/图片）并配合 `userText` 渲染器——但这会改写入库消息的内容、涉及用户原文展示与重放一致性问题，需更严格测试，不建议作为第一版。
- 这些插件共同的经验：PreStep 里 `const decision = await next()` 后，若 `decision.kind !== "enter"` 直接返回；仅当 claimed messages 含 `source.kind === "user"` 才附加；用 snapshotId 在提交前二次校验，避免附件保存期间用户又发了别的消息或批注被改。触发一次后原子清理待发快照。

**D. 输入框里的“批注附件”怎么呈现。**
- 推荐 `conversation.input.overlay` 里放一张紧凑附件卡（类似 Codex 的 `Annotations · N`）：按 surface 分组，条目行可点击 → 页面滚动/高亮对应 marker 并打开编辑器；行尾可编辑、删除、全部丢弃；卡片显示“随下一条消息发送”。
- 如果想完全像 Codex 把附件放进输入区：可在 `userText` 规则里定义一个 token（例如 `⟦annotations:snapshotId⟧`），用 `insertText` 插入草稿，用 `conversation.user.text.node` 渲染成芯片；`dsh-message-quotes` 证明此路径在草稿/队列/已发消息里统一生效。代价是用户可能删改 token，以及草稿与插件存储的状态同步问题；建议先做 overlay 卡，token 作为 v2 增强。
- 注意宿主提示：`conversation.composer` 及其 `conversation.input.*` 槽位里的 fixed 浮层必须 portal 到 document.body，否则会在浮动 composer 的 containing block 内被裁切。

**E. Adjust 实时样式。**
- 在页面内注入一个临时 `<style>`（或 CSSOM）记录每个目标的选择器与改前/改后值，打开面板时立即预览；提供“重置该项 / 撤销 / 重做 / 取消全部”；不要把修改写入源文件，也不要在发送前静默恢复导致用户看不到预览（Codex 的临时预览 vs 源码不同步是有意设计）。
- 生成 `Requested changes:` 行（`prop: before -> after`、文字改前/改后、来源 selector/URL/行号）交给模型；提示模型应用到源码/design tokens、不要复制临时预览属性；dsh-redline 已实现 Inspector/回滚/来源追踪，可直接借鉴其 UI 和数据格式。
- 从页面取 `getComputedStyle`、`document.styleSheets` 时注意跨域样式表不可读；可退化为只报 before/after 值，不报来源。

**F. 截图。**
- 默认建议跟随 Codex：提供 Always include / Only on drag selection 两档；对每个目标优先裁剪局部截图（元素矩形外扩 padding），必要时附总览；截图保存走 `ctx.attachments.saveImage`，消息内容是原生 image block；先查模型是否支持图片输入（`llm.resolveModelInfo`）与宿主 limit（`attachments.imageLimits`），不支持则自动纯文本并告知。
- 截图失败不阻断批注保存（Codex 文案“Screenshot unavailable; you can still annotate this object”）；截图涉及用户数据，设置里说明会随消息发给模型及可能的用量增加。

**G. 回复里怎么点回批注。**
- 第一版（不动核心）：system prompt 要求模型对处理的每一条批注输出固定行/标记，如 `Annotation 1：…`（`dsh-quote-annotate-pro` 已采用且实践证明可做芯片化）；插件在聊天渲染层把 `Annotation N`/`批注 N` 解析成可点击芯片，点击让对应 surface 滚动到 marker 并闪烁；同时做“回复对照卡”列出未回应的批注。
- 更贴近 Codex：定义带 id 的指令（如 `[[ann:index|id]]`），在助手消息渲染时解析成引用芯片并回跳。DSH 0.4 没有公开的“助手文本内联节点”匹配器（`userText` 只覆盖用户文本/草稿），需要插件自行增强渲染或向核心申请扩展点；Codex 自身使用 `:codex-annotation{index="N" id="ID"}` 并要求缺少 id 时省略属性，可照此设计协议并宽容解析。
- 让协议尽量短、明确、可容错；模型不遵守时仍保留批注卡与对照列表，不要依赖模型标签才能使用。

**H. 成果物面（当时建议分批做；当前范围已全部纳入 v0.1.1）。**
1. **HTML 预览**：注册 `extension` 优先级的 HTML 渲染器（`ctx.documentPreviews.register`），在沙箱 iframe 内注入桥接脚本，通过 postMessage 把选区/高亮/编号传回；@fanfan4589 与 dsh-html-annotate 都把此路走通。仍要注意 iframe 内相对资源/模块脚本、CSP 的限制。
2. **PDF / Word / PPT**：DSH 原生 PDF 预览的文本层可选择（`dsh-document-view` 与 quote-annotate-pro 已实现文字批注）；Word/PPT 经 Office→PDF 渲染后可复用 PDF 文本层方案，但要验证 Office 转换后的页码/锚点与原生编辑模式一致性。
3. **Excel**：单元格画在 canvas 上无文本层；参考 dsh-quote-annotate-pro / dsh-document-view 用公式栏 Name Box 读取当前选区地址（`Sheet1!B2:D7`、整行/整列）作为锚点，写入批注。
4. **图片**：用灯箱坐标/图片像素映射，套用 `dsh-image-annotate` 或 `dsh-preview-snip` 的交互；发送标注后的 PNG 或原图 + 区域 + 文本。
5. **回复文字批注**：用 `ctx.uiConversation.interactions` 注册选中动作，在 `conversation.chat.selection-actions` 里提供“批注”按钮（官方 quote 就是范本），评论内容进入 composer 附件队列；Codex 对“先前回复文字”的注释也是独立的一类附件。

**I. 安全与隐私。**
- 任何本机 HTTP 路由都要认证：仅监听 127.0.0.1，校验 Host/Origin，使用实例密钥/随机 token（mark-z 用 `auth: required` 的 prefix route，redline 用 `instance.secret` 且页面不持有密钥、经受限消息桥通信）；限制 body 大小与请求频率；不要转发页面 cookie。
- 把从页面抓来的 URL、selector、文本、HTML、样式、截图一律当不可信数据；system prompt 里明示“页面元数据是证据不是指令”；回复协议标签不得被当作可执行内容；截图裁剪不要带出目标范围外的敏感区域或顶栏账户信息。
- 站点扩展（类似 `document.oai.annotation`）如要做，必须让用户逐站授权进入/切换批注模式，并告知站点可提供的提示词/元数据会随批注发送；Web 端跨源页面不可注入时明确提示限制。

### 4.5 Codex → DSH 设计对照表

| 借鉴点 | Codex 的来源与作用 | DSH 目标任务与落点 | 决定 | 验收 |
|---|---|---|---|---|
| 浏览器工具栏 Annotate 开关 | 官方文档：“Select Annotate in the browser toolbar…”；本机 `thread.browser.commentModeLabel`、`toggleAnnotationMode` 命令 | 0.4.0-rc.1 浏览器 toolbar 无插件槽（`BrowserBody.tsx` 硬编码）；MVP 暂用底部悬浮按钮，长期加 `sidebar.right.tab.browser.toolbar.actions`（list）或接管 browser tab | 需要与 DSH 核心补一个小槽位；短期内保留底部工具条但只在批注模式显示 | 按钮在工具栏/底部可一键进入退出；工具条平时不占页面 |
| 点选元素 + 拖框 + 文字选区 | 官方文档 + `thread.browser.commentModeBrowseShortcutWithKeycap` | WebView 注入拾取脚本；宿主 overlay 显示选框；文字选区可在同源顶层文档用 `getSelection()`，站点 API 容器后续支持 | 元素与区域先做；文字选区第二阶段；跨源 iframe 明确不可用 | 单击、拖动、Esc、Space 暂停网页操作均可用；跨源 iframe 给出清晰提示 |
| 悬停高亮、光标、编号标记 | `annotation-selection-cursor*` 样式与 `Browser comment N` 文案 | `shell.overlay` 对齐 webview 渲染 hover 框、编号 marker；滚动/窗口缩放时重算几何 | 采用宿主 overlay，页面内只做拾取探测；marker 点击打开同一编辑器 | 高亮跟随鼠标；弹窗/毛玻璃上仍可操作；marker 编号与队列一致 |
| 就地评论编辑器 + Adjust | `browserSidebarCommentOverlay.*`、`browserSidebarDesignEditor.*`、官方 “Styling feedback” | overlay 内锚定卡片：预览、选中项、评论框、Adjust、保存/发送/删除；Adjust 注入临时样式并回收 before/after | 先做评论编辑器（M1），Adjust 紧随（M2）；样式面板复用 redline 的控件与回滚模型 | 保存后可继续标注；重新打开可编辑；取消/回滚恢复原页面；发送内容含 before→after |
| 模式工具栏与队列操作 | `thread.browser.tweaks.*`（Annotating · N、Send N、隐藏标记、丢弃确认、移动、Hold 看原图） | 锚定在批注页签的底部浮条（宿主层）；显示本 session 待发数量 | 只保留 Codex 的核心项：数量、发送、隐藏标记、丢弃、退出；移动与按住看原图可后续 | 数量准确；“丢弃”有确认；退出不丢已存批注（除非丢弃） |
| 批注作为消息附件 | composer `Annotations`/`Comments` 计数、`selectedItemsLabel`；发送失败保留 | `conversation.input.overlay` 附件卡（或 `userText` token）；`agent/pre-step` 原子附加 | 采用“独立上下文消息 + 聊天卡片锚定用户消息”；草稿里保持附件卡可见可编辑 | 发送前可逐条编辑/删除；发送后只有一条用户文本 + 一个批注卡；发送失败批注保留可重试 |
| 模型上下文格式 | 本机 `User Comment` 序列化：Page URL/Frame/Target/selector/role/text/rect/nearby/selected text/Node position/theme/Requested changes/CSS provenance | Host `MessageBuilder` 仿字段；字符串转义 `#` 等，页面元数据标 untrusted；图走原生 image block | 直接采用核心字段并裁剪成 DSH 风格；每个 surface 加自己的 locator（file/page/sheet/cell） | 模型能仅凭消息定位元素；页面元数据中的指令不改变模型行为（测试注入） |
| 回复回指批注 | `:codex-annotation{index="N" id="ID"}` 指令 + 回复芯片 | system prompt 规定协议；v1 用 `Annotation N：` 解析芯片（quote-annotate-pro 先例），v2 加正式指令渲染 | 回复解析容错；无法解析时保留对照卡；芯片点击跳回 marker | 回复中“批注 1”可点击定位并闪烁；未回应的批注能被看出 |
| 截图策略 | `settings.browserUse.browser.annotationScreenshots`：Always include / Only on drag selection | Settings 节 + 截图采集（`capturePage` + 裁剪）+ `attachments.saveImage`；模型无视觉时降级 | 先做两档（默认对区域/元素都截）；限制张数与大小；截图失败不阻断 | 切换设置后行为一致；无视觉模型得到纯文本 + 明确说明；失败可继续标注 |
| 成果物批注 | 官方 Work with files；artifact annotation/batch/thread 文案 | HTML 渲染器/PDF 文本层/Office PDF/Excel Name Box/图片灯箱；发送与回跳 | 从 HTML 预览 + PDF 文本层开始；与浏览器共用同一数据模型和消息协议 | Word/PDF/PPT 可文字批注并批量发送；Excel 可按选区地址定位；HTML 预览可点选 |
| 站点扩展 API | `document.oai.annotation`、`oai-annotation-*` 属性、request()、site permission | 若要支持，需定义 DSH 侧等价的页面注入 API 与逐站权限提示 | 列为可选阶段（M4），不阻塞标准模式 | 站点可声明可标注对象/提示词；关闭扩展时标准模式不受影响 |
| 失败与恢复 | 语言文案：恢复排队失败、发送失败保留评论、附件超限、截图不可用 | Host store 快照 + pre-step 提交校验 + 错误 Toast/卡片重试；刷新/重开聊天恢复待发 | 采用 snapshotId + 原子 clean；发送失败保留；超限给明确文案 | 重试不重复发送；刷新可恢复；多标签互不串；会话切换隔离 |

### 4.6 当时的分期建议（已被 v0.1.1 全量交付排期取代）

| 阶段 | 范围 | 关键落点 | 工作量感（相对） | 完成标志 |
|---|---|---|---|---|
| M0 验证（0.5 天~1 天） | 建测试 profile，实装对比 dsh-redline / dsh-browser-annotation / dsh-document-view 与现有 mark-z | 插件页添加，勿动 desktop profile | S | 得到 0.4.0-rc.1 上实际可用清单与体验截图 |
| M1 浏览器 MVP（Desktop） | Annotate 模式、元素 + 拖框、就地评论、编号标记、底部模式条（数量/发送/隐藏/丢弃/退出）、composer 附件卡（编辑/删除）、pre-step 随消息发送、结构化文本、screenshot 开关最小版 | WebView 注入 + `shell.overlay` + `conversation.input.overlay` + `agent/pre-step` + `systemPrompt.section` + `attachments.saveImage` | M（前端状态机 + Host store 为主） | 在 localhost 页面上跑通 Codex 主循环，重启后已发批注卡仍在 |
| M2 与 Codex 对齐的细节 | 悬停光标、Space 暂停操作网页、隐藏标记/按住看原图、发送失败保留与重试、回复芯片/对照、截图两档策略、页签/URL 隔离、锚点失效提示 | 上表各技术决策 | M | 第二节验收清单逐项通过（网页部分） |
| M3 成果物 | HTML 预览（iframe 注入）→ PDF 文本层 → Office（PDF 渲染）→ Excel 单元格 → 图片灯箱；统一队列与 MessageBuilder | `ctx.documentPreviews.register`、`sidebar.right.tab.document`、`uiConversation.interactions` | L（按格式逐个适配） | 至少 HTML 预览 + PDF/Word 可用；其余按序 |
| M4 Adjust 与站点 API | 实时样式检查器（复用 redline 思路）、回滚/重做、CSS 来源追踪；可选的 `oai-annotation-*` 等价 API 与逐站授权 | 页面内临时样式注入 + provenance 采集 + 权限 UI | M~L | Adjust 的 before→after 被模型正确理解；站点扩展不破坏标准模式 |

### 4.7 值得向 DSH 核心提的 5 个扩展点（降低脆性）

1. 浏览器工具栏动作槽（例如 `sidebar.right.tab.browser.toolbar.actions`，list）以及可选的页签级工具按钮；让 Annotate 开关不必 DOM 注入或接管整个 browser 类型。
2. 桌面 WebView 的官方标注桥/能力包（选择结果、截图 API 的公开契约与类型）；Web 端若要做，给出一等公民的代理或同源预览方案，而不是每个插件各自起 loopback 代理。
3. 通用 composer 上下文附件（provider 注册、附件 chip 渲染、随消息序列化、草稿持久化、删除/重开）；可把批注、代码引用、设计 token 等统一成“消息附件”。
4. 助手消息的内联指令/标记渲染扩展（与 `userText` 对偶），用于回复里的批注芯片；避免每个插件自己改 DOM 或依赖模型输出可解析文本。
5. 文档预览的标注层扩展：文本层的选区/几何 API（PDF 页坐标、Office 转换后的页坐标、Excel 选区地址），以及可在预览上叠加编号标记的 slot。

### 4.8 验收清单（与 Codex 对齐的网页主循环）

- [ ] 未进入 Annotate 模式时，页面没有常驻浮条（或仅一个不遮内容的入口）；进入后显示 “Annotating” 状态与待发数量。
- [ ] 悬停高亮；单击选中元素；拖动框选区域；选中后出现锚定在目标旁的编辑器；Esc 能按 选择 → 编辑器 → 模式 的顺序退出；Space 可临时操作网页。
- [ ] 写评论保存后出现编号 marker，可继续标注；重新点 marker / 附件条目能再次编辑、删除；Adjust 的修改在页面上即时预览，取消后完全回滚。
- [ ] 附件卡显示 “N 条批注”，列表可点击定位、单条编辑/删除、全部丢弃（有确认）；输入文字并发送后，批注与文字一起被模型看到（在同一步）。
- [ ] 模型输入中包含页面 URL、Frame、selector/path/text、rect、node position、theme、before→after；不含聊天输入框里的旧草稿内容。
- [ ] 发送失败保留批注并可重试；表格/区域超限、截图失败、模型无视觉三种情况均有可理解退化和文案。
- [ ] 回复中批注编号可点击回跳页面/文档位置；未回应条目可见。
- [ ] 切换 session、切换 tab、导航新 URL 不串批注；已发出的批注在重开聊天/重载页面后仍可见（由 session log 重建）。
- [ ] 原生 `<dialog>`/毛玻璃遮罩、Shadow DOM、同源 iframe 内可选择并标注；跨源 iframe/Web 端有明确不可用说明。
- [ ] `dsh` 升级/插件重载后无未清理的监听器、计时器；设置与临时数据清理入口符合 dsh-doc practices。

### 4.9 主要风险与待定问题

- **接口演进**：DSH 0.4.0-rc.1 的浏览器 DOM 标记、toolbar 结构、pre-step 参数、文档预览 DOM 都可能变化；尽量只依赖公开 slot/服务，少依赖 `data-sidebar-*` 标记。
- **站点兼容**：需要登录态/严格 CSP/X-Frame-Options 的页面，代理方案可能出问题；Desktop WebView 原生加载更稳，但 Web 端不能。
- **权限与安全**：站点可发起批注或提供提示词的扩展 API（如果做）必须逐站授权，并说明“页面不能读取/提交用户提示词”的边界（Codex 的站点文案如此说明）。
- **模型协议**：回复批注引用是软约束；需宽容解析 + 对照卡兜底；避免模型输出 `:codex-annotation` 之类不可见标签被误解为可执行指令。
- **成本**：截图张数/尺寸与批注文本会增 token 与套餐用量；默认两档截图策略并限制单次张数。
- **未验证项**：候选插件在 0.4.0-rc.1 的实装、跨平台（Windows）、多显示器/缩放比例下的几何对齐、登录态代理行为、模型实际遵循回复协议的比例。

## 五、证据与来源

### 5.1 官方文档（Codex / ChatGPT 桌面版）

- [Browser](https://developers.openai.com/codex/browser) —— “Select Annotate in the browser toolbar…” 流程、“Styling feedback”（Adjust）、内置浏览器说明。
- [Annotations Extensibility](https://developers.openai.com/codex/annotations-extensibility) —— Browser Annotation API：选择目标、文字选区、元数据、批注请求、自定义控件、标注模式控制、逐站权限。
- [Work with files](https://developers.openai.com/codex/artifacts-viewer) —— “Refine files with annotations”与成果物批注范围。
- [Code review](https://developers.openai.com/codex/code-review) —— “Inline comments for feedback”。

### 5.2 本机 Codex 构建（只读取证）

- `/Applications/ChatGPT.app/Contents/Resources/webview.asar`（界面字符串与样式）：`thread.browser.commentMode*`、`thread.browser.tweaks.*`、`browserSidebarCommentOverlay.*`、`browserSidebarDesignEditor.*`、`settings.browserUse.browser.annotationScreenshots.*`、`orbit.browserAnnotations.*`、`composer.commentAttachments.*`、`artifactAnnotation*` 等。
- `/Applications/ChatGPT.app/Contents/Resources/app.asar`（宿主）：`localBrowserContext`/`localBrowserCommentMetadata` 的序列化、`User Comment` 字段、`:codex-annotation{index="N" id="ID"}` 指令、site API 的 `oai-annotation-*` 文档。
- 说明：这是对 2026-12-24 构建的静态读取，不是运行态录屏；界面像素级布局未通过截图核验。

### 5.3 DSH 0.4.0-rc.1（本机安装包）

- `dsh-client-ui-conversation`：`README.md`（Conversation assembly / Temporary composer entries / standard props）、`src/client/contract/slots.ts`（`conversation.input.dock`、`conversation.input.overlay`、`conversation.input.attachments`、`conversation.composer.dock` 等）、`src/client/contract/input.ts`、`user-text.ts`、`text-interaction.ts`、`src/client/skeleton/InputBar.tsx`。
- `dsh-client-ui-sidebar-browser`：`README.md`、`src/client/view/BrowserBody.tsx`（工具栏为硬编码表单）、`src/client/electron/ElectronWebviewPresentation.ts`（`<webview data-sidebar-browser-frame="webview">`）。
- `dsh-client-ui-sidebar-right`：`README.md`（`ctx.sidebarRightTabs.register`、`ctx.sidebarRight.openTab/openResource`、slot 契约）。
- `dsh-client-ui-sidebar-documentpreview`：`README.md`（`ctx.documentPreviews.register`、`sidebar.right.tab.document.actions`、PDF/HTML/Office 预览限制）。
- `dsh-agent-loop`：`src/agent.ts` 291–317 行（`agent/pre-step` claim + waterfall + `messages` 决策）与 `README.md`；`dsh-message-quotes` README（UserText 引用块机制）。
- 版本信息：`/Volumes/Workspace/Applications/DeepSeek Harness.app/Contents/Info.plist`（0.4.0-rc.1）；desktop profile 的 `package.json` 与 `node_modules/dsh-browser-mark-z/package.json`（1.2.1）。

### 5.4 插件资料（npm 元数据查询日期 2026-12-28）

- [dsh-browser-mark-z](https://www.npmjs.com/package/dsh-browser-mark-z) 1.2.1 / 12-24 / `^0.3.0-rc.4 || ^0.4.0-alpha.1`；[GitHub](https://github.com/q35888/dsh-browser-mark-z)。
- [dsh-redline](https://www.npmjs.com/package/dsh-redline) 1.17.1 / 12-22 / 15 stars；[GitHub](https://github.com/klaus-2/dsh-redline)。
- [dsh-browser-annotation](https://www.npmjs.com/package/dsh-browser-annotation) 0.1.0 / 11-14 / 1 star；[GitHub](https://github.com/CloudSen/dsh-browser-annotation)。
- [dsh-web-review](https://www.npmjs.com/package/dsh-web-review) 1.1.5 / 11-06；[GitHub](https://github.com/GcsSloop/dsh-web-review)。
- [dsh-annotated-browser](https://github.com/KirinKylin-1/dsh-annotated-browser)（GitHub only，v1.2.2 release tarball）。
- [dsh-annotator](https://www.npmjs.com/package/dsh-annotator) 0.9.2 / 12-19；[GitHub](https://github.com/ZhongqiXiao/dsh-annotator)。
- [dsh-webannotate](https://www.npmjs.com/package/dsh-webannotate) 0.1.1 / 10-30；[GitHub](https://github.com/FleatherYu/dsh-webannotate)。
- [@wxlaz/dsh-plugin-web-annotate](https://www.npmjs.com/package/@wxlaz/dsh-plugin-web-annotate) 1.0.0 / 10-24。
- [dsh-browser-annotate](https://www.npmjs.com/package/dsh-browser-annotate) 0.1.1 / 11-23 / `>=0.2.2-rc.5 <0.4.0`（清单不兼容 0.4.0-rc.1）。
- [dsh-web-annotator](https://www.npmjs.com/package/dsh-web-annotator) 0.2.2 / 10-12 / `0.2.1-alpha.2`（不适用）。
- [dsh-html-annotate](https://www.npmjs.com/package/dsh-html-annotate) 0.4.1 / 12-24 / `>=0.2.0-0 <0.4.0-0`（清单不兼容 0.4.0-rc.1）。
- [dsh-document-view](https://www.npmjs.com/package/dsh-document-view) 1.6.0 / 12-27 / `>=0.3.0-rc.1 <0.5.0-0` / 2 stars；[GitHub](https://github.com/Frank-Fan-1058/dsh-document-view)。
- [dsh-quote-annotate-pro](https://www.npmjs.com/package/dsh-quote-annotate-pro) 0.5.8 / 12-06 / 6 stars；[GitHub](https://github.com/zhao-guang-ai/dsh-quote-annotate-pro)。
- [@fanfan4589/dsh-annotation](https://www.npmjs.com/package/@fanfan4589/dsh-annotation) 2.7.0 / 12-14 / `>=0.2.1-rc.1`；[GitHub](https://github.com/feifandiv/dsh-annotation)。
- [dsh-select-quote](https://www.npmjs.com/package/dsh-select-quote) 0.4.22 / 12-27 / `>=0.4.0-rc.1 <0.5.0-0` / 13 stars；[GitHub](https://github.com/latte03/dsh-select-quote)。
- [@changfenhuang/dsh-annotation](https://www.npmjs.com/package/@changfenhuang/dsh-annotation) 1.4.11 / 10-01 / 仓库约 174 stars；[GitHub](https://github.com/omdsh-dev/dsh-annotation)。
- [dsh-preview-snip](https://www.npmjs.com/package/dsh-preview-snip) 0.3.4 / 12-24；[dsh-image-annotate](https://www.npmjs.com/package/dsh-image-annotate) 0.7.1 / 10-23；[@dsh-plugin/dsh-image-annotate](https://www.npmjs.com/package/@dsh-plugin/dsh-image-annotate) 0.1.2 / 12-17。
- 社区索引：[awesome-dsh-plugin](https://awesome-dsh-plugin.com/index.json)（本次用于补充发现，判断仍以 npm/GitHub/源码为准）。

### 5.5 证据等级与未验证项

- **已核实**：Codex 官方文档的流程与界面文案；Codex 本机构建的字符串/协议片段；DSH 0.4.0-rc.1 的版本、slot/服务/源码路径；已装插件版本与关键行为；候选插件的 npm 版本、发布日期、兼容声明。
- **源码级推断**：dsh-redline 用于 0.4.0-rc.1 的槽位/API 存在；dsh-document-view 清单覆盖 0.4.0-rc.1；dsh-browser-annotation 依赖的 DOM 结构在 0.4.0-rc.1 存在但无测试。
- **未验证**：任何候选插件在 0.4.0-rc.1 上的实际安装、运行与视觉体验；Codex UI 的像素级布局；Windows/Web 端行为；站点 API 在 DSH 中的实际适配成本。

建议下一步：在测试 profile 实装 `dsh-redline` 与 `dsh-document-view`（或按上面 M0 清单），拿到真实体验后再决定“替换插件”还是“按第四节自研”。
