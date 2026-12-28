# 验证记录（v0.1.1）

本文件记录 `dsh-pinpoint` 的实际验证结果。未执行的场景保持未验证，不以代码审查、DOM 源码核对或平台推断代替真实交互验收。

## 1. 环境

| 项 | 值 |
|---|---|
| 验证主机 | macOS 27.3（Build 26C62），arm64 |
| Node / pnpm | Node v24.19.0 / pnpm 11.28.11 |
| DSH | `0.4.0-rc.1`（本机 Desktop 安装包） |
| 插件版本 | `v0.1.1`（`package.json` `0.1.1`） |
| 隔离 Web profile | `.pinpoint-test-home`（`pinpoint-mac`，通过 Plugins → Add plugin 安装） |
| 隔离 Desktop profile | `.pinpoint-desktop-home`（早期 Desktop 验证）；`.pinpoint-goal-home` + `.pinpoint-goal-userdata`（Codex 风格 UI 与成果物补充验证）；`.pinpoint-verify-home` + `.pinpoint-verify-userdata`（停用、卸载与 Office 原生恢复验证）；`.pinpoint-send-home` + `.pinpoint-send-userdata`（浏览器/回复文字批注本地模拟模型发送）；`.pinpoint-artifact-send-home` + `.pinpoint-artifact-send-userdata`（成果物批注本地模拟模型发送）；`.pinpoint-pdf-home` + `.pinpoint-pdf-userdata`（多页 PDF 验证）；`.pinpoint-static-home` + `.pinpoint-static-userdata`（静态安全 HTML 预览验证）；`.pinpoint-error-home` + `.pinpoint-error-userdata`（模型错误与重试验证）；`.pinpoint-textmodel-home` + `.pinpoint-textmodel-userdata`（纯文本模型降级验证）；`.pinpoint-remain-home` + `.pinpoint-remain-userdata`（PDF/DOCX/HTML 批注发送验证） |

所有隔离实例都使用同一安装包和独立数据目录，未改动用户的 `~/.dsh/profiles/desktop` 或正在使用的 DSH 进程。

## 2. 范围与限制

- 用户于 2026-12-28 明确指示：**Windows 端验证测试先不做，先自测 macOS**。因此 Windows 实机安装、A1–A24 双端矩阵及 Windows 路径/缩放/IME 记录均为未验证；FR-21 与 DoD 中 Windows 验证要求未勾选，不宣称双平台已验收。插件仍保持同一产品、同一代码库、同一份纯 JS/TS 包。
- 用户要求参照 Codex 重做批注 UI 后，尝试通过 Computer Use 访问 Codex 应用时授权超时（`APP_ACCESS_TIMED_OUT`），没有实际驱动或修改 Codex，也没有发送任何 Codex 消息。本轮视觉与交互对齐依据是用户提供的三张 Codex 截图，以及 Pinpoint 自身在隔离 DSH Desktop 中的实机截图与 DOM/几何测量。
- 隔离实例未配置真实外部模型凭据，也没有向真实外部模型服务发送请求。为验证发送管线，在单独的 `.pinpoint-send-home` profile patch 中临时加入了本地 `openai-completions` 路由 `mock-local`（`mock-1`，声明支持 text+image），启动时仅向隔离进程传 `MOCK_LOCAL_API_KEY=dummy-key`，并运行一个本地模拟 HTTP 服务返回固定回复；用户 profile 与凭据未改动，测试后该 profile 与模拟服务均已删除。该验证覆盖 DSH 实际发送管线与界面，不等同于真实外部模型的网络与格式兼容性验收。
- 本轮 macOS 交互由隔离 Desktop 的 CDP 可信输入（`Input.dispatchMouseEvent`、`Input.insertText`、按键事件）和截图/DOM 测量完成；不是 Codex 应用操作。

## 3. 自动化测试与构建

| 检查 | 结果 |
|---|---|
| `node node_modules/typescript/bin/tsc --noEmit` | 通过，0 error |
| `node scripts/build.mjs` | 通过；构建输出 `client.js` 399.9 KB，`index.js` 838.9 KB |
| `node scripts/test.mjs` | 77 tests / 77 pass / 0 fail（client 30、host 20、html-bridge 3、metadata 7、platform 4、shared 13） |
| `node scripts/verify.mjs` | 通过（manifest、产物格式、locale、图标与测试） |

`client.js` 为 399.9 KB，仍在 400KB 参考目标以内但余量很小。构建仅对嵌入的 CSS 文本做 esbuild 压缩（挂载后的 `#dsh-pinpoint-styles` 为 27,496 字符），客户端 JavaScript 保持可读；随后在隔离 Desktop 中做了冒烟测试：编辑器圆角/内边距/颜色、模式条白字蓝底圆钮、待发胶囊 36px 高度与 13px 圆角、蓝色圆形 marker、待发弹层 18px 圆角与阴影均正常，并保留真实截图。

测试覆盖：协议校验与截断、编号重排、PendingStore CAS/并发/重开持久化/内存降级/存储提升、ShotStore magic/宽高/路径安全/孤儿清理、MessageBuilder 字段与截图策略/无视觉降级、pre-step 单次附带/CAS/失败保留、认证路由契约、站点授权与声明校验、Adjust 历史/回滚、聊天卡事件注册、API 错误与 CAS、HTML postMessage 桥（令牌、方法白名单、脚本语法）、平台路径/原子写入、Codex 类型 chip 映射、IME 组合态判定、回复节点选择器（assistant 与 assistant-step）、文档与版本一致性、插件可见性及夹具。

## 4. 真实 macOS 宿主验证（隔离 profile）

### 4.1 安装与元数据（A24 部分）

- 在 macOS Desktop 隔离实例中通过 **插件 → 添加插件** 输入项目本地目录，安装成功；提示“已安装 / 版本 0.1.1”，点击“立即启用”后插件页显示 **运行中**。
- 插件名称“Pinpoint 页面批注”、v0.1.1、描述、原创图标与单图详情页（`docs/preview.svg`）在真实 Desktop 插件页可见。
- 同一目录在隔离 DSH Web profile 中也通过 Plugins → Add plugin 成功安装并启用；插件页显示同样元数据与描述。
- 停用/卸载清理与停用后 Office 原生预览恢复已在新的隔离 profile 中补测，见 4.5。

### 4.2 Codex 风格界面与浏览器批注（本轮补充）

- **入口**：`http://127.0.0.1:4173/browser/main.html` 加载后，官方浏览器工具栏在刷新按钮后出现 28×28 的圆形气泡图标按钮，`aria-label` 为“进入批注模式”；进入模式后 `aria-pressed=true`，显示为蓝底白色图标。
- **模式条**：底部出现紧凑圆角浮动条，包含拖拽点、“正在批注 · 3/4”、元素/区域/文字三个圆钮（当前工具为蓝底圆形）、隐藏标记眼睛、站点扩展地球、垃圾桶与关闭 X。在 1280×781 视口、右侧栏打开时，模式条宽约 363 px，固定在预览 pane 底部（y=725..769），水平中心 980.25 与预览 pane 中心一致；图片预览模式下同样固定在 pane 底部，不再被图片评论框遮挡。
- **模式条操作**：垃圾桶打开“丢弃全部 N 条待发送批注？此操作不可恢复。”确认弹层，取消后弹层关闭且队列不变；隐藏标记后页面 marker 从 1 个变为 0 个，再点显示后恢复为 1 个；关闭 X 后模式条消失。本轮补测实际确认丢弃：3 条待发（PPTX、Excel、图片）时确认“丢弃”，胶囊、marker 均变为 0，模式条显示“正在批注 · 0”，磁盘 pending 清空。
- **模式条拖动与 Home**：在图片批注模式记录拖动前模式条 `(x=842.59, y=725)`、样式 `left: 992.25px; bottom: 12px; transform: translateX(-50%)`；拖动拖拽点向左上约 (-220, -90) 后变为 `(x=622.59, y=635)`、`left: 622.594px; top: 635px; bottom: auto; transform: none`；按 Home 后恢复 `(x=842.59, y=725)` 与默认居中样式。
- **元素批注**：进入模式后以可信鼠标点击“开始试用”按钮，悬停标签显示“开始试用”，目标蓝色选框 `(733.5, 295.19, 100×47.59)` 与页面按钮重合；编辑器头部为等宽 chip `button` 与目标“开始试用”，底部调整/取消/保存（绿色）显示正常。输入评论“把这个按钮改成绿色，并放大主行动按钮。”并保存，页面出现蓝色圆形编号 3 marker，待发队列变为 4 条。
- **区域批注**：切换区域模式，在页面上拖出 280×90 px 选框；编辑器 chip 为 `region`，目标摘要为 `280 × 90 px`，蓝色选中框与拖框范围一致；随后按 Esc 取消，未保存。
- **文字批注**：切换文字模式，在页面拖选标题片段“把想法放在”；编辑器 chip 为 `text`，引用与选区一致，保存为编号 4，页面 marker 变为 3、4。
- **待发胶囊与列表**：胶囊通过 portal 进入 `[data-composer-card]` 附件流内部，1 行高度约 39 px；空会话页面标题在 y=265..297，输入卡片在 y=357..524，胶囊在 y=365..404，不再压住标题。最多显示最新的 2 条评论胶囊与圆形 `…` 按钮（4 条待发时显示编号 3、4 对应评论）。
- **列表弹层**：点击 `…` 打开深色圆角列表；4 条待发时面板最终为 x=296.5、y=8、宽 360.5、高 341，面板底部紧贴输入卡片上方，列表主体 scrollHeight=483、clientHeight=290，超出的行在弹层内部滚动，顶部不再超出视口。每行可见缩略图/占位图、类型 chip、评论、目标摘要、状态标签、编辑与删除图标；底部为“随下一条消息发送”和“全部移除”。
- **编辑联动**：在列表中点击 PDF 行编辑图标后，列表弹层自动关闭，聚焦到 PDF 页签并打开编辑器；编辑器锚定在选中文本下方、仍在预览 pane 内。
- **编辑已有 PDF 文本**：页面瞬时滚动到目标页并按当前 textLayer 重新计算选区后，蓝色选中框 `(759.77, 178.86, 215.48×18.5)` 与当前文本 span `(759.78, 181.86, 307.83×13.06)` 的“Conversion rate increased by 14 perc”对齐，编辑器位于选区下方 `(759.77, 211.36)`。
- **删除与清空**：删除第 4 条后列表行由 4 变为 3，胶囊更新为 DOCX 与按钮批注两条；点击“全部移除”出现确认条，确认按钮使用危险色，取消后确认关闭且列表保持打开。
- **站点扩展弹层**：未授权时地球按钮弹层显示 origin、`站点扩展尚未授权` 与绿色“对本网站启用批注扩展”；点击授权后显示站点声明 `Fixture 站点扩展示例`、模式（标准/套餐区域）与对象（开始试用按钮/团队版卡片），地球按钮出现绿色在线点。

### 4.3 持久化、会话隔离与站点扩展（此前记录，仍有效）

- **A6 部分**：早期 3 条待发批注在重启隔离 Desktop 后恢复，浏览器 Tab 显示“恢复页面”；恢复页面后 3 个标记按选择器重新出现，附件行显示“页面已变化”状态标签。本轮 `.pinpoint-goal-home` 重启后同样恢复了待发队列：磁盘 `dsh_pinpoint.json` 中当前 3 条待发包含 `sample.pdf`（`surfaceKind=pdf-text`，page 1）、`sample.docx`（`office-text`，page 1）与 `#try-free`（`browser-element`）；随后列表与胶囊均按恢复数据重建。
- **A7 部分**：通过工作区选择器添加 `test/fixtures/artifacts` 并切到新会话后，不显示旧会话的待发批注；旧会话数据仍保存在 storage 中。真实发送只带当前会话内容的端到端隔离未执行。
- **A8 部分**：导航到 `main.html?dialog=1` 时批注模式自动退出，待发条目保留并标“页面已变化”，旧标记不挂到新 URL；返回/恢复页面后选择器可命中的标记恢复，同时保留“页面已变化”提示。
- **A21 站点扩展部分**：早期测试已验证 Host 保存 `127.0.0.1:4173` 授权、授权后才注册声明、模式条显示声明模式与对象、点击声明对象可创建带 `siteExtension` 的批注，重启后授权与声明仍在；撤销授权未实机执行。

### 4.4 成果物预览（A17/A18/A19/A20 部分）

- **HTML 预览（A17）**：在隔离 Desktop 打开 `sample.html`，DSH 交互式预览是 blob URL + `sandbox="allow-scripts"` iframe。适配器保持 sandbox 不变并注入带随机令牌与白名单的 postMessage 桥；真实 UI 中批注入口可用，进入模式后点击“查看明细”打开编辑器并显示目标，保存为 `surfaceKind = "html-element"`、`selector = "#artifact-cta"` 与 `filePath = ".../test/fixtures/artifacts/sample.html"`，并记录 `screenshotError = "artifact-preview"`。本轮另补测静态安全预览：在隔离 profile 的全局设置中关闭“显示代码工作视图”（驱动 `interactivePreview`），打开 `sample.html` 后获得 `iframe[data-html-preview]` 且 `sandbox=""`；`.pin-artifact-annotate` 为 disabled，title 与 `.pin-unsupported-inline` 均显示“当前预览为静态安全模式，无法批注”，预览 iframe 正常渲染。
- **PDF（A18）**：`sample.pdf` 经可信鼠标拖选文本并保存，磁盘记录 `surfaceKind=pdf-text`、`artifact.kind=pdf`、`filePath`、`resourceAddress`、`pageNumber=1`、`selectedText="Conversion rate increased by 14 perc"`、`prefix/suffix`、`rects` 与 `screenshotError="artifact-preview"`；页面出现蓝色圆形 marker 与蓝色文本选中线。本轮重新验证了编辑态实时候选文本对齐（见 4.2）。
- **多页 PDF**：用 `cupsfilter` 临时生成 2 页 PDF 并放入夹具目录；DSH 渲染出 2 个 `.page`（`data-page-number=1/2`）与各自文本层。将第 2 页滚动到视口后在“Quarterly”上拖选，编辑器目标为“第 2 页 · Quarterly”；保存后磁盘记录 `artifact={kind:"pdf", filePath:".../pinpoint-multipage.pdf", pageNumber:2, pageCount:2}`、`textAnchor.pageNumber=2`、`selectedText="Quarterly"`、前后文与 rects；蓝色 marker `(1239.5, 74)` 位于第 2 页（页 rect y=76）右上角。测试后临时 PDF 与隔离 profile 已删除。
- **Word（A18）**：`sample.docx` 在 DSH 官方回退下打开为 PDF 文本预览（页面可读到 17 个以上文本 span）；拖选“本”后打开编辑器并保存，磁盘记录 `surfaceKind=office-text`、`artifact.kind=office`、`filePath`、`pageNumber=1` 与评论“Word 转换预览中的文字批注测试。”。
- **PowerPoint（A18）**：启用 OfficeFallback 覆盖并干净重启隔离 Desktop 后，`sample.pptx` 不再进入原生 FrameForwarding 预览，而是经 DSH 官方回退显示为 PDF：1 页、17 个文本 span、1 个 canvas、页面完整渲染，批注入口可用。本轮补测了真实保存：拖选“季度运营报告”后编辑器 chip 为 `pptx`、目标“第 1 页 · 季度运营报告”，保存后磁盘记录 `surfaceKind=office-text`、`artifact.kind=office`、`filePath=.../sample.pptx`、`pageNumber=1`、`pageCount=1`、`selectedText="季度运营报告"`、`comment="PPTX 文本保存验证批注。"`，页面出现 marker 1，待发胶囊更新。未发送。
- **Office 回退桥**：实现为 `sidebar.right.tab.document.office.native` 的 `priority: -1` 注册；组件挂载时调用 `onNativeUnavailable()` 一次，让 DSH 使用 PDF（Word/PPT）或 FortuneSheet（Excel）回退。PPTX 的回退切换及停用后的原生预览恢复均已实机验证，见 4.5。
- **Excel（A19）**：打开 `sample.xlsx` 时出现 `[data-excel-preview]`、`.fortune-name-box`、`.luckysheet-sheets-item-active`（Sheet1），初始选区 A1；进入模式后在画布上拖选 A1:B2，公式栏显示 `A1:B2`，编辑器打开且 chip 为 `range`、目标为 `Sheet1!A1:B2`。蓝色选中框 `(724, 123.5, 149×43)` 与 `.luckysheet-cell-selected` 完全重合，编辑器放在选区右侧 `(887, 123.5)`；模式条位于 pane 底部。本轮补测真实保存（选中 A1:A2）：编辑器 chip 为 `range`、目标 `Sheet1!A1:A2`，保存后磁盘记录 `surfaceKind=excel-range`、`kind=cell-range`、`artifact={kind:"excel", sheetName:"Sheet1", range:"A1:A2"}`、`screenshotError="artifact-preview"`，出现 marker 2 与待发胶囊；未发送。
- **图片（A20）**：`sample.png` 以 `[data-image-preview]` 打开（显示尺寸 575.5×323.72）；进入模式后模式条在 pane 底部（y=725..769），包含框选与画笔圆钮。拖出图片区域时编辑器 chip 为 `image`、摘要 `178 × 122 px`，蓝色选中框与拖选区域重合；画笔拖出 `155 × 55 px` 范围同样打开编辑器。本轮补测区域保存：编辑器 chip 为 `image`、目标 `186 × 128 px`，保存后磁盘记录 `surfaceKind=image-region`、`kind=region`、`artifact={kind:"image", imageRect:{x:97,y:54,width:186,height:128}, naturalWidth:640, naturalHeight:360}`、`screenshotError="artifact-preview"`，出现 marker 3 与待发胶囊；未发送，未验证原图或标注后 PNG。
- **成果物截图中限制**：PDF/Office/Excel/图片预览当前没有接入受限截图接口，保存时记录 `screenshotError="artifact-preview"` 并在列表显示“未附图”，不阻断保存；列表使用占位图标。

### 4.5 停用、卸载与 Office 原生预览恢复（A11/A24 补充）

- 使用全新的隔离 `.pinpoint-verify-home` 与 `.pinpoint-verify-userdata`，通过插件页 **添加插件** 输入项目绝对路径完成安装（提示版本 0.1.1），点击 **立即启用** 后插件显示运行中，`#dsh-pinpoint-styles` 已挂载。
- **Office 原生包开关**：DSH 的 **Office 只读预览** 内置插件在该 fresh profile 中默认关闭；此时停用 Pinpoint 后刷新 PPTX 仍显示 DSH 自己的 PDF 回退（17 个文本 span），因为原生预览根本未启用。随后在插件页启用 **Office 只读预览**（v0.4.0-rc.1，运行中）：
  - Pinpoint 已停用、Office 原生包启用：刷新 `sample.pptx` 后为原生预览，可见 1 个 `<video>`（539×404.26），无 `[data-pdf-preview]`、无文本 span；
  - 重新启用 Pinpoint 并刷新：切回 PDF 回退，1 页、17 个文本 span、canvas 可见、`.pin-artifact-annotate` 存在、video 可见数 0；
  - 再次停用 Pinpoint 并刷新：恢复原生 `<video>`（539×404.26），PDF 元素消失；
  - 完整卸载 Pinpoint、重启隔离 Desktop 后再打开该标签：仍为原生 `<video>`，`#dsh-pinpoint-styles` 与 Pinpoint DOM 均为 0。
- **运行时停用清理**：先在浏览器夹具创建 1 条元素批注（观测到 marker=1、胶囊“停用清理验证用批注”、工具栏按钮、模式条、样式均存在）；随后在插件页点击“停用插件”，`#dsh-pinpoint-styles` 立即移除，`[data-pinpoint-ui]`、marker、胶囊、工具栏批注按钮与模式条计数全部为 0；返回会话后仍为 0。停用下，当前 PPTX 标签保留 PDF 回退状态，刷新预览后恢复原生 `<video>`。
- **真实卸载**：停用后在插件详情“更多 → 卸载”确认；插件从插件列表消失，`profiles/desktop/package.json` 的 bundles 不再包含 `dsh-pinpoint`，`cordis.patch.yml` 不含 `pinpoint`，pnpm 日志记录 `- dsh-pinpoint link:/Volumes/.../dsh-pinpoint`。重启后插件不再加载（无样式/Pinpoint DOM）。
- **卸载残留观察**：卸载并重启后，隔离 profile 的 `node_modules/dsh-pinpoint` 本地目录符号链接仍然存在（package.json、pnpm-lock 与 `.modules.yaml` 均已不含 dsh-pinpoint）；该残留属于 DSH 插件管理器/pnpm 对本地目录链接的清理行为，Pinpoint 未被加载。待发存储 `storages/dsh_pinpoint.json` 按设计保留（含测试批注），需由用户另行清除。

### 4.6 设置、浅色主题与英文界面（A5/A12 补充）

- **截图策略设置**：在隔离 profile 的 **设置 → Pinpoint 页面批注** 中，将“批注截图”从“始终包含”切换为“仅框选区域”，界面显示“已保存”。`GET /api/pinpoint/settings` 返回 `{"ok":true,"settings":{"version":1,"screenshotPolicy":"region-only","highlightPins":false}}`，磁盘 `storages/dsh_pinpoint.json` 的 `default` 同样记录 `screenshotPolicy:"region-only"`。按设计截图在保存时采集、发送时按最新策略筛选；切换后保存的元素批注仍显示截图缩略图；发送时筛除已在 4.8 用本地模拟模型补测。
- **浅色主题**：在 DSH 全局设置中把外观从“跟随系统”切到“浅色”，根节点 `data-ds-theme-source=light`、`color-scheme: light`，Pinpoint `--pin-surface` 解析为 `#fff`。在浅色主题下真实创建并保存浏览器元素批注，编辑器为白底深字（文字 `rgb(15,17,21)`）、灰色类型 chip、绿色保存按钮、蓝色选中框，模式条白底深字，蓝色圆形 marker 为白字蓝底，待发弹层为白底深字并有可读截图缩略图；GUI 截图目视无不可读区域。浅色主题仅验证了浏览器批注界面，未逐项覆盖 PDF/Excel/图片预览。
- **英文界面**：通过全局设置把语言从中文切到 English，`<html lang="en">`。已实测 Pinpoint 待发弹层显示 `Page annotations · 1 · Sent with your next message`、`Sent with your next message`、`Remove all`，无障碍标签为 `Collapse annotations`、`Annotation 1 · …`；模式条显示 `Annotating · 1` 与英文提示。用户评论与页面内容保持原文。未逐项遍历所有弹层、编辑器错误与 Adjust 文案，也未验证英文下的全部快捷键提示。

### 4.7 DSH Web 与禁用路径（A10 部分）

- 隔离 DSH Web 实例中插件已安装启用，`client.js` 的 `dsh-pinpoint-styles` 样式已挂载；打开 PDF 成果物预览时未注册可用的批注入口，界面显示禁用说明“批注仅支持 DSH Desktop（macOS / Windows）”。
- Web profile 的 `/api/pinpoint/health` 返回 `{"ok":true,"version":"0.1.1","storage":"durable"}`；插件宿主持久化领域文件真实落盘。
- 未单独打开 DSH Web 的内置浏览器 Tab（Web profile 默认未启用该 bundle），因此 Web 内置浏览器 iframe 的禁用状态未逐项实测；未注入任何页面脚本。

### 4.8 发送、已发送批注卡、回复芯片与回复文字批注（本地模拟模型端到端）

- **隔离模拟模型**：在 `.pinpoint-send-home` 的 profile patch 中插入 `@deepseek-ai/dsh-llm-pi-ai/provider`（路由 `mock-local`、`api: openai-completions`、`baseURL: http://127.0.0.1:4899/v1`、模型 `mock-1`，`input: [text, image]`）；启动隔离 Desktop 时仅通过进程环境传入 `MOCK_LOCAL_API_KEY=dummy-key`。本地 Node 模拟服务记录请求并按 Chat Completions SSE 返回固定文本“批注 1：已按评论处理。”。选择 Mock One 后发送“你好，这是一条模拟测试消息。”，界面收到回复并显示用量，模拟服务日志含 `model=mock-1`、`auth=Bearer dummy-key` 与 33 个工具定义，证明 DSH 真实 Agent 发送链路已走通。
- **页面批注发送**：保存浏览器元素批注“把按钮文案改成‘立即开始’，并放大按钮。”后发送“请处理这条批注并给出确认。”。模拟模型收到的请求中出现独立 user block `## Page annotations（dsh-pinpoint）`，含 `### Annotation 1 [element]`、Page、Target `<button> "开始试用"`、Selector `#try-free`、User note 与截图行 `pinpoint-1-element.jpg`（264×160）及对应 image 内容块。界面出现已发送批注卡：标题“页面批注 · 1 条”、状态“已随消息发送”、“附图 1 张”，行内 `#1`、`button`、评论文本、目标“开始试用”与“定位”；Host 的 `tables.pending` 变空、`pinpoint/shots` 目录文件数变为 0。随后普通消息不再生成新的批注上下文，pending 为空。
- **发送后待发 UI 清理（修复）**：首次发送后发现 Host 已清空数据但输入卡片仍残留待发胶囊。修复为在已发送批注卡挂载时调用 `controller.refreshSession` 并 600ms 后重试一次，覆盖 pre-step 与首读之间的竞态。修复后再次保存并发送第二条页面批注，观测到发送后 `pills=0`、`markers=0`、`chatCards=2`，模拟日志新增一条带新 User note 的批注上下文请求。
- **回复芯片与回跳（修复）**：DSH 0.4.0-rc.1 的已落定助手流程节点使用 `data-chat-flow-kind="assistant-step"`（不是 `assistant`）。将回复芯片增强与回复文字定位的选择器更新为同时支持 `assistant` 与 `assistant-step` 后，助手回复中的“批注 1：”均渲染为 `.pin-reply-chip`（会话内最终观测 6 个）。点击回复文字芯片会高亮目标段落 `批注 1：已按评论处理。` 并提示“已定位回复文字”；点击指向已发送浏览器批注的芯片会在 `#try-free` 上显示短暂蓝色描边 `.pin-sent-flash`，其宿主矩形 `(757.5, 295.19, 100×47.59)` 与页面按钮一致。
- **回复文字批注**：用可信鼠标拖选最新助手回复中的“已按评论处理”，DSH 选区操作条显示内置“引用文本”与 Pinpoint“批注”两个动作；Pinpoint 动作通过公开子槽 `conversation.chat.selection-actions` 渲染（原有的 `uiConversation.interactions` 注册保留为回退）。点击“批注”打开编辑器，chip 为 `reply`、引用“已按评论处理”；输入评论“回复文字批注验证：请保留处理结果。”并保存，磁盘待发条目为 `kind="reply-text"`、`surfaceKind="reply-text"`、`replyText={sessionId:"session-63b2ccdb-da8a-4431-bf84-033686cdf6ae", messageId:"14:assistant-step4:1", blockIndex:4, selectedText:"已按评论处理", prefix:"批注 1：", suffix:"。"}`。发送“请处理这条回复批注。”后，模拟请求含 `## Reply annotations（dsh-pinpoint）`、`### Annotation 1 [reply-text]`、Reply anchor 的 session/message/block/text/prefix/suffix 与 User note；界面出现已发送卡片“页面批注 · 1 条 / 已随消息发送”，行内 chip 为 `reply` 并带“选中文字”标签，Host pending 清空。
- **截图策略发送筛除**：将隔离 profile 的设置切换为 `region-only` 后，保存元素批注“截图策略发送筛选验证。”并发送。已发送卡片显示“已省略 1 张”；模拟请求中该批注上下文的 user message 仅含一个 `type="text"` 内容块（`hasImage=false`），文本不含 `Screenshot for annotation`，确认 Host 在发送时按最新策略排除了元素截图。
- **已发送卡片缩略图（修复）**：发送成功后截图缓存被删除，但已发送批注卡仍按 `/api/pinpoint/shots/:id` 加载缩略图，截图检查发现破图图标。修复为已发送卡片统一使用占位图标；随后重启隔离 Desktop，观测到 3 张已发送卡片对应 `cardImages=0`、`placeholders=3`（之后新增的卡片同样使用占位）。
- **模型错误与重试**：在可切换模式的隔离模拟服务中设为 `fail`（HTTP 400 `invalid_request_error`）后发送带批注的消息，界面显示“处理失败 / 已注入上下文 / 本轮运行失败 400: … / INVALID_REQUEST”；已发送批注卡仍在（chatCards=1），待发胶囊 0、Host pending 0，模拟日志共 2 次 fail 请求（标题与主请求）。将模式切为 `ok` 后再次发送普通消息“重试：请继续处理。”，收到模拟回复且 `replyChips` 出现；成功请求共 8 条消息，其中含 `## Page annotations` 的 user message 仍只有 1 条，未重复附带批注上下文，chatCards 仍为 1、pills 仍为 0。DSH 的错误 UI 未提供独立重试按钮，因此以再次发送普通消息验证重试去重。
- **纯文本模型降级**：在 `.pinpoint-textmodel-home` 的隔离 provider patch 中仅声明模型 `mock-text` 的 `input: [text]`（默认截图策略仍为始终包含）。保存并发送浏览器元素批注后，已发送卡片显示“已省略 1 张”；模拟请求中该批注上下文只含 1 个 `type=text` 内容块（`hasImage=false`），文本不含 `Screenshot for annotation`，界面仍收到模拟回复并显示回复芯片；发送后待发胶囊为 0。
- **PDF / DOCX / HTML 批量发送**：在 `.pinpoint-remain-home` 中保存 `sample.pdf` 文本“Conversion rate increased by 14 percent this quarter.”、`sample.docx` 文本“季度运营报告”、互动式 `sample.html` 按钮“查看明细”三条批注并一起发送。已发送卡片显示“页面批注 · 3 条 / 已随消息发送”，三行依次为 `pdf`（sample.pdf · 第 1 页）、`docx`（sample.docx · 第 1 页）、`button`（查看明细）；待发胶囊为 0。模拟请求的 `## Artifact annotations（dsh-pinpoint）` 中：Annotation 1 为 `[text]`、`Artifact: kind=pdf`、sample.pdf 路径/资源地址、`Page: 1 / 1`、选中文字、前后文与 User note；Annotation 2 为 `[text]`、`kind=office`、sample.docx 路径/资源地址、`Page: 1 / 1`；Annotation 3 为 `[element]`、Target `<button> "查看明细"`、Selector `#artifact-cta`、`Artifact: kind=html`、sample.html 路径/资源地址与 MIME `text/html`。
- **成果物批量发送与图片画笔保存**：在 `.pinpoint-artifact-send-home` 中保存 4 条待发批注：`sample.pptx` 文本“季度运营报告”、`sample.xlsx` 选区 `A1:A2`、`sample.png` 区域 `186×128` 与图片画笔区域 `162×58`。退出批注模式后发送“请处理这些成果物批注。”，界面出现 1 张已发送卡片“页面批注 · 4 条 / 已随消息发送”，4 行依次显示 `pptx`（sample.pptx · 第 1 页）、`range`（Sheet1!A1:A2）、`image`（186 × 128 px）与 `image`（162 × 58 px），无破图；待发胶囊为 0、Host pending 为 0。模拟模型请求包含 `## Artifact annotations（dsh-pinpoint）`，逐条带 `### Annotation 1 [text]`（Artifact: kind=office、File path、Resource address、Page: 1 / 1、Selected text 与 User note）、`### Annotation 2 [cell-range]`（kind=excel、Sheet: "Sheet1"、Range: "A1:A2"）、`### Annotation 3/4 [region]`（kind=image、File path、Resource address、Image rectangle 与 Natural dimensions: 640×360）；本次请求只有 text 内容块（成果物预览按设计无截图）。图片画笔保存也实测成功（编辑器与发送卡片均显示 `162 × 58 px`）。

## 5. 逐项验收状态（A1–A24）

| 场景 | macOS | Windows | 证据/备注 |
|---|---|---|---|
| A1 元素批注 | 通过（主流程） | 未验证（用户暂后） | 真实点选、编辑器、保存、marker、胶囊/列表与持久化；本轮验证 Codex 风格界面与 #3 保存 |
| A2 区域批注 | 通过（主流程） | 未验证（用户暂后） | 早期保存 218×90 px 区域；本轮新 UI 拖框 280×90 px 打开编辑器并核对蓝色选中框后取消 |
| A3 连续批注与编辑 | 通过（主流程） | 未验证（用户暂后） | 3 条连续批注、编辑、删除后重排早期已验证；本轮验证 4 条队列的删除与胶囊更新 |
| A4 发送 | 部分通过（本地模拟模型） | 未验证（用户暂后） | 本地 OpenAI 兼容模拟模型验证完整 DSH 发送管线：用户原文 + 独立批注上下文 + 截图 image 块；界面展示已发送批注卡；Host pending 与截图缓存清空，后续普通消息不重复附带。模型 HTTP 400 错误时界面显示处理失败与已注入上下文，待发已清空；再次发送消息的成功请求中批注上下文仍仅 1 份。未验证真实外部模型服务与真实供应商错误分类 |
| A5 截图策略 | 部分通过 | 未验证（用户暂后） | 默认策略真实采集到 JPEG 并落盘；设置 UI 切换为 region-only 并持久化已验证；本地模拟模型发送时确认仅剩 text 内容块、无图片与截图行，卡片显示“已省略 1 张”；纯文本模型（`input:[text]`）发送也确认自动省略图片且模型仅收到文本；真实外部模型集成未验 |
| A6 持久化 | 部分通过 | 未验证（用户暂后） | 重启后待发与标记恢复、磁盘 PDF/Office/browser 字段已验证；本地模拟模型发送成功后 Host pending 与 shots 清理、已发送卡从会话数据重建已验证；发送失败/重试保留分支仅单测 |
| A7 会话隔离 | 部分通过 | 未验证（用户暂后） | 切换工作区新会话不显示旧会话待发；真实发送归属性未验 |
| A8 页面变化 | 部分通过 | 未验证（用户暂后） | 导航自动退出模式、待发保留、旧标记不误挂新 URL；恢复页面后选择器可命中标记恢复并显示页面已变化 |
| A9 弹层、Shadow DOM、iframe | 部分通过 | 未验证（用户暂后） | 原生 dialog 弹层内成功批注；开放 Shadow DOM 与同源/跨源 iframe 未真实逐项验证 |
| A10 Web 构建禁用 | 部分通过 | 不适用 | Web 端样式已加载、工具栏/批注入口不激活、成果物显示禁用说明；Web 内置浏览器 Tab 未启用实测 |
| A11 卸载清理 | 部分通过 | 未验证（用户暂后） | 真实停用后样式、浮层、工具栏按钮、marker、待发胶囊与模式条均移除；真实卸载后插件页/包清单/patch 清除；Office 原生预览在启用内置 Office 只读预览时恢复。监听器/定时器未逐项探测；profile `node_modules` 本地目录符号链接残留；Windows 未验证 |
| A12 可访问性与 i18n | 部分通过 | 未验证（用户暂后） | 中文实机：AX 名称/aria-pressed、Enter/Esc/Space、编辑器焦点；浅色主题与英文界面在 Pinpoint 批注界面已验证；IME、完整英文文案遍历与 Cmd/Ctrl 快捷键显示未实机逐项验证 |
| A13 Adjust | 部分通过 | 未验证（用户暂后） | 真实 UI：字号预览、撤销/重做/逐项重置、保存回滚与 tweaks 落盘；其他属性及来源提示未逐项点击 |
| A14 文字选区 | 通过（主流程） | 未验证（用户暂后） | 真实拖选文字、编辑器、保存入队（浏览器与 PDF/Office）；跨源 iframe 不支持仅单测/代码核对 |
| A15 回复点名 | 部分通过（主流程已实测） | 未验证（用户暂后） | 本地模拟模型回复“批注 1：…”渲染为可点击芯片；点击可高亮回复文字并提示“已定位回复文字”；指向已发送浏览器批注的芯片可让 `#try-free` 短暂描边。外部真实模型格式兼容与模型未按协议回复时仅保留卡片的路径未实测 |
| A16 模式细节 | 部分通过 | 未验证（用户暂后） | 隐藏/显示标记、Esc、Space 暂停恢复、退出、模式条拖动与 Home、实际丢弃全部已实测；截图设置实时生效未实机切换 |
| A17 HTML 预览 | 部分通过 | 未验证（用户暂后） | 交互式沙箱 HTML 预览经保持 sandbox 的桥接成功保存元素批注并通过模拟模型发送（上下文含 kind=html、filePath、selector、MIME）；静态安全预览 `sandbox=""` 已验证批注按钮禁用并提示原因、预览不受破坏；HTML 区域/文字发送未逐项验证 |
| A18 PDF / Word / PPT | 部分通过 | 未验证（用户暂后） | PDF、DOCX 与 PPTX 文本保存及字段落盘、PDF 编辑态实时选区对齐、多页 PDF 第 2 页保存与页码 2/2 已验证；PDF、DOCX、PPTX 均已通过本地模拟模型发送并带 Artifact/页码字段；Office 多页/缩放与 Windows 未验 |
| A19 Excel | 部分通过 | 未验证（用户暂后） | FortuneSheet 实际加载；A1:A2 选区真实保存为 `excel-range` / `Sheet1!A1:A2` 并落盘，编辑器、蓝色选中框与锚定已验证；已通过本地模拟模型发送，确认上下文含 Sheet/Range 与已发送卡片；整行/整列与 Windows 未验 |
| A20 图片灯箱 | 部分通过 | 未验证（用户暂后） | 实际区域拖框与画笔打开编辑器、区域与画笔保存并落盘（image-region，imageRect）已验证，已通过本地模拟模型发送并带 imageRect/natural dimensions 上下文；模式条底部定位与拖动/Home 已测；未验证原图或标注后 PNG、编辑/删除、Windows |
| A21 回复文字与站点扩展 | 部分通过 | 未验证（用户暂后） | 站点逐站授权、声明、对象选择、弹层 UI 已实测（持久化为此前记录）；回复文字选择条“引用文本/批注”、保存、发送上下文（Reply anchor）、已发送卡与回跳高亮已实测；站点撤销与外部真实模型未验 |
| A22 双平台一致性 | 部分（仅 macOS 部分） | 未验证（用户暂后） | 共用同一代码/产物/协议；Windows 实机未执行 |
| A23 版本与文档一致性 | 通过 | 不适用 | 自动化 metadata 测试：版本 0.1.1/v0.1.1、FR-01～FR-21、A1–A24、本地链接、图标/详情、无两段式项目版本 |
| A24 安装与插件元数据 | 部分通过 | 未验证（用户暂后） | macOS Desktop 与 Web 隔离 profile 均通过 UI 本地目录安装、启用、显示元数据/图标/详情、运行中；Desktop 停用与卸载已验证，Web 未执行卸载 |

## 6. 未验证项与诚实结论

- Windows 实机验证按用户要求押后。FR-21 与 DoD 的 Windows 部分**未完成**。
- macOS 未验证项：接入真实外部模型服务/凭据与真实供应商错误分类（本地 OpenAI 兼容模拟模型已验证成功发送、HTTP 400 错误与新消息重试）；IME、100%/125%/150% 缩放、图片标注后 PNG 导出、Office 多页/缩放、批注编辑后重新保存全部成果物类型。已补测英文界面与浅色主题下的 Pinpoint 批注界面（但未遍历全部弹层/成果物）、停用/卸载后的 UI 清理、Office 原生预览恢复、模式条拖动/Home、实际执行丢弃全部、PPTX/Excel/图片保存与本地模拟模型发送（含图片画笔与四类成果物批量发送）、页面/回复文字及 PDF/DOCX/PPTX/Excel/HTML/图片批注发送、截图策略发送筛除、纯文本模型降级、多页 PDF 第 2 页保存、静态安全 HTML 预览禁用、模型错误/重试去重与回复芯片回跳；仍未逐项探测监听器/定时器，且真实卸载后隔离 profile 的 `node_modules/dsh-pinpoint` 本地目录符号链接残留。
- 本轮 Codex 风格视觉对齐在 DSH 深色主题、1280×781 隔离窗口下核对；随后在 4.6 补测了浅色主题与英文界面，窄窗口与 Windows 字体差异仍未复核。Codex 应用本身因 Computer Use 授权超时未实际操作，三张截图为视觉/交互参考。
- 测试过程中发现并修复的真实问题：原胶囊固定定位在输入卡片上方会压住空会话标题，已改为进入 composer 卡片附件流；4 条待发时列表弹层顶部溢出视口（修复前 y=-104），已按可用高度限制并内部滚动；从列表编辑时弹层未关闭，已随编辑器/批注模式关闭；PDF 重新编辑时旧选区矩形随缩放/滚动错位，改为按页码+选中文字实时计算文本层 Range 矩形并瞬时滚动；Excel 编辑器原先只锚定预览左上角，改为读取 `.luckysheet-cell-selected` 选区；模式条在短预览（如图片）上被编辑器遮挡，改为固定在预览 pane 底部；超过 2 条时最新批注不显示在胶囊中，改为显示最新两条。
- 本轮通过本地模拟模型进一步发现并修复：发送后待发胶囊不随 Host 清空而更新（已发送卡挂载时刷新 pending 并重试）；DSH 助手节点使用 `assistant-step` 导致回复芯片与回复文字增强不生效（选择器同时支持两种 flow kind）；内置引用操作抢占选区导致 Pinpoint 批注动作不可见（改注册到公开 `conversation.chat.selection-actions` 子槽）；发送后截图缓存删除导致已发送卡片缩略图破图（改用占位图标）；已发送浏览器目标的芯片定位只有滚动没有高亮（新增 `highlightRect` 短暂描边）。
- 早期修复记录仍然有效：存储领域名必须匹配 DSH `UNIT_NAME_RE`（`dsh_pinpoint`）；`storageDomain` 晚于插件 apply 就绪时需提升为 durable；`--dsw-alias-bg-overlay` 不适合做面板底色；门户层级提升避免编辑器被附件卡遮挡。
- 结论：实现已落地，自动化 77 项与 verify 通过，macOS 的浏览器主循环、核心成果物（PDF/DOCX/PPTX/Excel/HTML/图片保存落盘与本地模拟模型发送）、站点扩展、Codex 风格待发与已发送卡片、截图策略设置与发送筛除、纯文本模型降级、模型错误/重试去重、页面/回复文字批注发送与回复芯片回跳、浅色主题与英文界面、停用/卸载 UI 清理与 Office 原生预览恢复已有实机证据（发送使用本地 OpenAI 兼容模拟模型）；仍有未验证项（含真实外部模型）和 Windows 押后，不能声明 `v0.1.1` 全量 DoD 已完成。
