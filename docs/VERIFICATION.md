# 验证记录（v0.1.3）

本文件记录 `dsh-pinpoint` 的实际验证结果。未执行的场景保持未验证，不以代码审查、DOM 源码核对或平台推断代替真实交互验收。

> 版本说明（2026-12-31）：当前补丁版本 `v0.1.3` 在 `v0.1.2` 基础上修复成果物批注跨页面/跨工作表混显、侧栏收起/过渡后批注层残留、HTML 探针失联与 View 绑定、PDF 选中文本标记随滚动漂移、异步旧结果回写、Excel 工作表与 PDF/图片定位等缺陷，并修复常驻全屏 portal 根节点抵消 macOS 窗口拖动区域的问题；本次自测见 4.10、4.11。下文 4.1–4.9 为 `v0.1.1`/`v0.1.2` 历史实测记录，原样保留。
>
> 历史版本说明（2026-12-29）：`v0.1.2` 沿用 `v0.1.1` 的全部功能范围，修复 Windows 首轮确认的 PIN-WIN-01（成果物批注入口越界）与 PIN-WIN-02（图片画笔未进入模型可见上下文），并同步版本号与文档。修复后的 macOS 与 Windows 隔离实例复测见 4.9。

## 1. 环境

| 项 | 值 |
|---|---|
| 验证主机 | macOS 27.3（Build 26C62），arm64 |
| Node / pnpm | Node v24.19.0 / pnpm 11.28.11 |
| DSH | 本轮 v0.1.3 自测使用本机 Desktop 安装包 `0.4.1-alpha.1`（bundled runtime `0.4.1-alpha.1`）；4.1–4.9 历史记录环境为 `0.4.0-rc.1` |
| 插件版本 | `v0.1.3`（`package.json` `0.1.3`；修复批注视图绑定与 surface 生命周期等（见 4.10）及常驻全屏 portal 抵消 macOS 窗口拖动区域（见 4.11）） |
| 隔离 Web profile | `.pinpoint-test-home`（`pinpoint-mac`，通过 Plugins → Add plugin 安装） |
| 隔离 Desktop profile | `.pinpoint-desktop-home`（早期 Desktop 验证）；`.pinpoint-goal-home` + `.pinpoint-goal-userdata`（Codex 风格 UI 与成果物补充验证）；`.pinpoint-verify-home` + `.pinpoint-verify-userdata`（停用、卸载与 Office 原生恢复验证）；`.pinpoint-send-home` + `.pinpoint-send-userdata`（浏览器/回复文字批注本地模拟模型发送）；`.pinpoint-artifact-send-home` + `.pinpoint-artifact-send-userdata`（成果物批注本地模拟模型发送）；`.pinpoint-pdf-home` + `.pinpoint-pdf-userdata`（多页 PDF 验证）；`.pinpoint-static-home` + `.pinpoint-static-userdata`（静态安全 HTML 预览验证）；`.pinpoint-error-home` + `.pinpoint-error-userdata`（模型错误与重试验证）；`.pinpoint-textmodel-home` + `.pinpoint-textmodel-userdata`（纯文本模型降级验证）；`.pinpoint-remain-home` + `.pinpoint-remain-userdata`（PDF/DOCX/HTML 批注发送验证）；`.pinpoint-fix-home` + `.pinpoint-fix-userdata`（PIN-WIN-01/02 修复后的多页 PDF 与图片画笔自动化复测）；`.pinpoint-test-v013/home` + `.pinpoint-test-v013/userdata`（v0.1.3 多页 HTML/PDF/Excel/图片与收起生命周期隔离自测，位于项目外置盘忽略目录，测试后可清理）；`.pinpoint-test-drag/home` + `.pinpoint-test-drag/userdata`（DSH 0.4.1-alpha.1 窗口拖动 portal 根节点修复的隔离核对，位于仓库忽略目录，测试后已清理） |

所有隔离实例都使用同一安装包和独立数据目录，未改动用户的 `~/.dsh/profiles/desktop` 或正在使用的 DSH 进程。

## 2. 范围与限制

- 用户于 2026-12-28 曾明确指示先自测 macOS、Windows 端验证暂后；随后用户在另一台 Windows 电脑上由 DSH Agent 完成首轮实测，并授权通过 UU 远程把报告与证据同步回本机。首轮报告（Windows 11 Build 26340 x64、DSH 0.4.0-rc.1、Pinpoint v0.1.1，隔离实例，原 profile 未修改）结论为 **部分可用**，发现 PIN-WIN-01、PIN-WIN-02 两个缺陷（详见 4.9）。本机已修复两处问题，在 macOS 隔离实例与 Windows 隔离实例均完成自动化端到端复测并通过；但 Windows 全量 A1–A24 仍有未验证项，Windows 全量放行与 DoD 仍未完成，不宣称双平台已验收。插件仍保持同一产品、同一代码库、同一份纯 JS/TS 包。
- 用户要求参照 Codex 重做批注 UI 后，尝试通过 Computer Use 访问 Codex 应用时授权超时（`APP_ACCESS_TIMED_OUT`），没有实际驱动或修改 Codex，也没有发送任何 Codex 消息。本轮视觉与交互对齐依据是用户提供的三张 Codex 截图，以及 Pinpoint 自身在隔离 DSH Desktop 中的实机截图与 DOM/几何测量。
- 隔离实例未配置真实外部模型凭据，也没有向真实外部模型服务发送请求。为验证发送管线，在单独的 `.pinpoint-send-home` profile patch 中临时加入了本地 `openai-completions` 路由 `mock-local`（`mock-1`，声明支持 text+image），启动时仅向隔离进程传 `MOCK_LOCAL_API_KEY=dummy-key`，并运行一个本地模拟 HTTP 服务返回固定回复；用户 profile 与凭据未改动，测试后该 profile 与模拟服务均已删除。该验证覆盖 DSH 实际发送管线与界面，不等同于真实外部模型的网络与格式兼容性验收。
- 本轮 macOS 交互由隔离 Desktop 的 CDP 可信输入（`Input.dispatchMouseEvent`、`Input.insertText`、按键事件）和截图/DOM 测量完成；不是 Codex 应用操作。

## 3. 自动化测试与构建

| 检查 | 结果 |
|---|---|
| `npm run typecheck`（`tsc --noEmit`） | 通过，0 error |
| `node scripts/build.mjs` | 通过；v0.1.3 当前构建输出 `client.js` 468,732 字节（约 457.7 KiB，超过 400KB 参考目标，作为后续优化项），`index.js` 860,811 字节（约 840.6 KiB） |
| `node scripts/test.mjs` | 86 tests / 86 pass / 0 fail（client 35、host 22、html-bridge 3、metadata 8、platform 4、shared 14） |
| `node scripts/verify.mjs` | 通过（typecheck、manifest、产物格式、locale、图标与全部单测） |

`client.js` 较 400KB 参考目标超出约 58 KiB（v0.1.3 新增视图指纹探针、surface 可见性/过渡运行时、实时文字矩形与定位器修复）；构建仍仅对嵌入的 CSS 文本做 esbuild 压缩，客户端 JavaScript 保持可读。此前隔离 Desktop 的冒烟测试确认编辑器圆角/内边距/颜色、模式条白字蓝底圆钮、待发胶囊 36px 高度与 13px 圆角、蓝色圆形 marker、待发弹层 18px 圆角与阴影均正常，并保留真实截图。

测试覆盖：协议校验与截断、`artifact.viewKey/viewLabel` 清洗与旧数据兼容、HTML 视图绑定/旧条目保守隐藏、Excel 按当前工作表隔离、分组标签包含页面/工作表、图片 object-fit 内容框换算、编号重排、PendingStore CAS/并发/重开持久化/内存降级/存储提升、ShotStore magic/宽高/路径安全/孤儿清理、MessageBuilder 字段（含 HTML View/View key）与截图策略/无视觉降级、成果物入口位置计算、图片画笔上下文与条数/点数截断、pre-step 单次附带/CAS/失败保留、认证路由契约、站点授权与声明校验、Adjust 历史/回滚、聊天卡事件注册、API 错误与 CAS、HTML postMessage 桥（令牌、方法白名单、脚本语法与 textRects）、probe 源码在最小 DOM 环境下的 viewKey 稳定性/切页变化/view 事件/可见性过滤、平台路径/原子写入、Codex 类型 chip 映射、IME 组合态判定、回复节点选择器（assistant 与 assistant-step）、文档与版本一致性、插件可见性及夹具、portal 根节点零尺寸与构建产物窗口拖动回归。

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

### 4.9 Windows 首轮实机报告同步与缺陷修复（2026-12-29）

- **报告同步**：通过 UU 远程在 Mac 上操作 Windows 桌面，并从 Windows 默认工作区拉回 `pinpoint-windows-test-report.md`（43.62 KB）和 `pinpoint-win-verification-20261228/`（252 个证据文件，约 38 MB）。报告环境：Windows 11 专业工作站版 Insider Preview Build 26340 x64、DSH Desktop 0.4.0-rc.1、Pinpoint v0.1.1，原 profile 未修改，测试在隔离实例与专用工作区完成。首轮结论为 **部分可用**：插件加载、浏览器元素/区域/文字批注、待发/持久化、本地模拟模型 3 条发送与真实模型 1 次发送、已发送卡片、回复芯片、回复文字批注、HTML/PDF 单页/Word/PPT/Excel/图片区域保存与批量发送、100%/125%/150% 缩放、IME 组合态、含空格/中文路径、主题与窄窗口等通过。
- **首轮确认缺陷**：
  - **PIN-WIN-01（高）**：多页 PDF 的 `.pin-artifact-annotate` 固定在全文容器底部，在 200% 缩放、1279×820 CSS px 视口下 rect 为 `(1156,1656,69×31)`（`bottom:-867px`），完全位于视口外，阻断第 2 页文本批注；单页 PDF/Word 回退入口底部也被裁切 14px。
  - **PIN-WIN-02（中）**：图片画笔笔迹保存在 `source.items[].artifact.strokes`，但模型可见文本只有 `Image rectangle` 与 `Natural dimensions`，没有笔迹路径。
- **修复**：
  - PIN-WIN-01：`ArtifactEntry` 将 fixed 入口锚定在“预览元素 ∩ 视口 ∩ 各滚动/裁剪祖先可见区”的右下角，监听捕获阶段 `scroll`、`resize` 与 `ResizeObserver`；新增 `placeArtifactEntry`、`visibleRectOf` 与几何单测。
  - PIN-WIN-02：`src/host/message.ts` 在 `Artifact:` 中输出 `Strokes:`、自然像素坐标说明，以及每条笔画的点数/颜色/线宽/`(x,y)` 点序列；上下文上限为 20 条笔画、200 个点，超出部分用 `(points omitted)` / `…(+N more)` / `(+N more strokes omitted)` 标注。新增单测覆盖格式、上限与截断。
- **macOS 隔离实例复测**（`.pinpoint-fix-home` + `.pinpoint-fix-userdata`，本地 OpenAI 兼容模拟模型，窗口 1280×780）：
  - 多页 PDF 为 2 页（host 高 1584px）；先滚到第 1 页，入口 rect `(1194,732)-(1263,763)` 完整在视口内；滚到第 2 页后入口位置不变，点击进入“正在批注 · 0”。在第 2 页选择“Quarterly”打开编辑器，chip 为 `pdf`、目标“第 2 页 · Quarterly”，保存成功并出现待发胶囊。
  - 单页 PDF 与 DOCX 回退预览的入口 rect 同为 `(1194,732)-(1263,763)`，完整可见；图片入口位于图片内 `(1187,540)-(1256,571)`。
  - 用 CDP 在图片上拖出画笔，编辑器 chip 为 `image`；与第 2 页 PDF 批注一起发送“Windows 复测：请处理这两条批注。”后，已发送卡片为“页面批注 · 2 条 / 已随消息发送”，两行为 `pdf`（sample-multipage.pdf · 第 2 页）与 `image`（160 × 72 px），待发胶囊清零，回复芯片为“批注 1：/批注 2：”。
  - 模拟模型请求（`mock-requests/request-001.json`）确认含 `## Artifact annotations（dsh-pinpoint）`、`Page: 2 / 2`、`Artifact: kind=image`、`Image rectangle: x=192, y=115, width=160, height=72`、`Natural dimensions: 640×360`、`Strokes: 1`、`Coordinates are in image natural pixels.` 与 `- Stroke 1: 4 points, color=#ef4444, width=3: (192,115) (243,166) (294,130) (352,187)`。
- **Windows 隔离实例修复复测（通过）**：2026-12-29 通过 UU 远程 PowerShell 在 Windows 11 Build 26340 x64、DSH Desktop 0.4.0-rc.1 上重跑隔离实例自动化验证。使用同一修复合集（zip sha256 `0c10d38207c1c169481f9873797d531696d753a9ab442e3625f973cdad8fa16a`，`client.js` sha256 `c32d5bf5f95ec7834a364ba4b9546ed10992d33f80a07fa1455e9c4f20d9681e`），在全新 `test-home`/`test-userdata` 通过“添加插件”安装并启用；工作区只含测试夹具（`sample-multipage.pdf`、`sample.pdf`、`sample.docx`、`sample.png`），mock provider 仅指向本地模拟服务。原 profile 未修改，测试后已停止隔离实例与 mock 服务并清理隔离 `test-home`/`test-userdata`。结果证据（经 UU 拉回的 `final-evidence.zip`）包含 `retest-results.json`、11 张阶段截图、`retest-model-context.txt` 与 `mock-requests/request-001.json`：
  - 视口 1279×820 CSS px。多页 PDF 为 2 页：第 1 页在视口时入口 rect 为 `(1193,772)-(1262,803)`（69×31），完整位于视口内（host 高 1584、bottom 1688）；滚动到第 2 页（页 top=116，第 1 页已上滚）后入口 rect 不变且完整可见。点击入口进入“正在批注 · 0”；在第 2 页选择“Quarterly”打开编辑器，chip 为 `pdf`、目标“第 2 页 · Quarterly”，保存后出现待发胶囊与 marker。
  - 单页 PDF 与 DOCX 回退预览的入口 rect 同为 `(1193,772)-(1262,803)`（host bottom 847），完全可见；图片入口位于图片内 `(1186,580)-(1255,611)`。
  - 图片画笔（CDP 拖拽 4 点）保存为 chip `image`、160×72 px；与第 2 页 PDF 批注一起发送“Windows 复测：请处理这两条批注。”后，已发送卡片显示“页面批注 · 2 条 / 已随消息发送”，两行为 `pdf`（sample-multipage.pdf · 第 2 页）与 `image`（160×72 px），待发胶囊清零，回复芯片为“批注 1：/批注 2：”。
  - 模拟模型请求确认含 `## Artifact annotations（dsh-pinpoint）`、`Page: 2 / 2`、`Artifact: kind=image`、`Image rectangle: x=192, y=115, width=160, height=72`、`Natural dimensions: 640×360`、`Strokes: 1`、`Coordinates are in image natural pixels.` 与 `Stroke 1: 4 points, color=#ef4444, width=3: (192,115) (243,166) (294,130) (352,187)`。修复后的 Windows 复测确认 PIN-WIN-01/02 已闭环，未改业务逻辑（仅测试脚本适配 Windows 端 DSH 侧栏通过真实鼠标展开）。

### 4.10 v0.1.3 批注视图绑定与 surface 生命周期隔离自测（2026-12-29）

- **环境与安装**：macOS 27.3（Build 26C62），arm64；本机 DSH Desktop 安装包 `0.4.1-alpha.1`（bundled runtime `0.4.1-alpha.1`；不是 4.1–4.9 使用的 `0.4.0-rc.1`）；Node v24.19.0 / pnpm 11.28.11。隔离目录为项目外置盘下的 `.pinpoint-test-v013/home` 与 `.pinpoint-test-v013/userdata`（均被 `.gitignore` 的 `.pinpoint-test-*` 忽略，未改动用户 `~/.dsh/profiles/desktop` 或正在运行的 DSH 进程）。用全新隔离 home 启动 Desktop，在 **插件 → 添加插件** 输入本机项目绝对路径，成功安装 **Pinpoint 页面批注 v0.1.3** 并点击“立即启用”；插件页显示“运行中”，`#dsh-pinpoint-styles` 已挂载。工作区指向隔离夹具目录（`multipage3.html` 为两个内部页面的无 URL 切换原型；`multi-sheet.xlsx` 含 Sheet1/Sheet2；并复制 `sample.pdf`、`sample.png` 等夹具）。交互通过隔离 Electron 的 CDP 可信鼠标/文本输入（`Input.dispatchMouseEvent`、`Input.insertText`）与 DOM/几何测量完成。
- **多页 HTML / 收起生命周期（15/15 通过）**：
  - 在 Cases 页点选 `#shared-action` 保存批注；磁盘待发 JSON 记录 `surfaceKind=html-element`、`artifact.viewKey="v1-1fna1rt"`、`artifact.viewLabel="Cases"`，`pageUrl` 为稳定的工作区文件路径而不再是会随桥接重建变化的 `blob:` 地址。
  - 切到 Settings 页后 probe 的 `viewKey` 变为 `v1-1f1r695`、`viewLabel="Settings"`；宿主 `.pin-marker` 数量为 0，待发列表分组仍为 `multipage3.html · Cases` 并显示“在另一页面”状态 chip；切回 Cases 后编号 1 marker 恢复，位置 `(188.5, 212.015625)` 与目标按钮的 host 坐标左上角减 10 px 完全一致。
  - 在 Settings 页另存数字标记 #3；列表按 `multipage3.html · Cases`（2 条）与 `multipage3.html · Settings`（1 条）分组，切回 Cases 时 Settings 条目标“在另一页面”，当前页仅显示 Cases 的 2 个 marker 与 1 个 region 框。
  - 全屏状态下拖出 `200 × 125` 区域批注并保存；点击右上角“收起右侧边栏”后，120 ms 内 `.pin-stage`、`.pin-marker`、`.pin-region-mark`、`.pin-modebar`、`.pin-editor` 全部不存在，700 ms 后仍为 0；聊天区截图仅剩待发胶囊，没有旧选择框/编号覆盖。重新点击“打开右侧边栏”后当前 Cases 页的 2 个 marker 与 region 框恢复且与可见 iframe 对齐。
  - 点击预览“重新读取文件”后 iframe 的 blob URL 与 probe `documentId` 均更新，但 Cases 的 `viewKey` 仍为 `v1-1fna1rt`，2 个 marker 自动重新附着；说明视图绑定跨 iframe 重建保持稳定、不会因随机 blob URL/文档 id 丢失。
  - 在编辑器打开（预填 Cases 评论）时收起侧栏，编辑器与批注层同时清理；切到右侧栏“文件”tab 时 overlay/模式条/入口同样立即消失。隔离进程日志无运行时错误。
- **PDF / Excel / 图片定位器（13/13 通过）**：
  - Excel：FortuneSheet 打开 `multi-sheet.xlsx` 后 Sheet1 的 `A1` 选区 rect 为 `(43,123.5,75×22)`，保存批注的编辑器目标为 `Sheet1!A1`，marker 位于 `(33,113.5)`（选区左上角减 10 px）。切到 Sheet2 后 Sheet1 marker 消失，待发列表显示 `multi-sheet.xlsx · Sheet1` 与“在其他工作表”；切回 Sheet1 后 marker 恢复。
  - PDF：在 `sample.pdf` 文本层拖选 “Conversion rate increased by” 并保存，编辑器/落盘为 `pdf-text`；编号 marker 与实时 strike 线均出现。将滚动容器滚下 40 px 后，marker/strike 恰好同步移 40 px（`top 249.078→209.078`、`274→234`），证明保存后不再使用过期绝对矩形。
  - 图片：`sample.png` 中拖出 `120×80` 区域并保存，region 框与 marker 均落在图片元素显示框内；图片内容框换算的 object-fit/object-position 单测同时通过。
- **自动化与构建证据**：`pnpm typecheck` 0 error；`node scripts/test.mjs` 85/85 通过；`node scripts/verify.mjs` 通过（manifest、bundle 格式、locale、图标、测试）；`client.js` 468,710 字节、`index.js` 860,811 字节。
- **未验证 / 诚实边界**：本轮实机自测在 **DSH Desktop 0.4.1-alpha.1** 上完成，未在本轮重新安装并复跑 **DSH 0.4.0-rc.1**（4.1–4.9 的历史记录仍为 0.4.0-rc.1）；Windows 端未在本轮复测（历史 A1–A24 未验证项仍保留）；分屏（split pane）焦点切换、同文件多 tab、reduced-motion 过渡、iframe 内部完整跳转后的探针恢复失败提示、object-fit 真实页面（仅单测）以及 100%/125%/150% 缩放/多显示器未在本轮实机逐项覆盖。测试结束后清理隔离 Desktop 进程与 `.pinpoint-test-v013` 测试目录。

### 4.11 v0.1.3 macOS 窗口拖动失效修复验证（2026-12-31）

- **问题与根因**：用户反馈 macOS Desktop 无法拖动窗口。检查用户插件与 DSH 安装包样式后确认：`dsh-pinpoint` 的 `ShellOverlay` 常驻把 `.pin-portal-root` portal 到 `document.body`，原样式为 `position:fixed;inset:0`，铺满整个视口；DSH 在 macOS 上用 `html[data-platform=darwin] body>:not(#root), html[data-platform=darwin] body>[data-document-portal]>* { -webkit-app-region:no-drag }` 把 body 直接子元素按几何区域计为不可拖动，而 `html[data-platform=darwin] [data-window-drag]` 才是可拖动带。Electron 计算拖动区域时按几何范围扣除 `no-drag` 区域，不看 `pointer-events` 或层级，因此整窗 no-drag 根节点抵消了所有 `[data-window-drag]` 拖动带。
- **修复**：`src/client/styles.css` 将 `.pin-portal-root` 改为 `position:fixed;left:0;top:0;width:0;height:0;z-index:1100;pointer-events:none`，只保留堆叠上下文；所有实际浮层子元素原本就是 `position:fixed` 并自行定位，不依赖根节点尺寸。新增 `test/metadata.test.ts` 回归用例，同时校验源码规则与 `client.js` 构建产物不会回退为全屏 `inset:0`；`docs/DESIGN.md` 6.4 节补充该约束。
- **隔离 Desktop 实机核对**：2026-12-31，macOS 27.3（Build 26C62）arm64，DSH Desktop `0.4.1-alpha.1`；使用隔离 `.pinpoint-test-drag/home` + `.pinpoint-test-drag/userdata`，通过插件页安装本地项目（`Pinpoint 页面批注 v0.1.3`）并点击“立即启用”，插件页显示“运行中”；隔离 fixture 浏览器打开 `http://127.0.0.1:4173/browser/main.html`。未修改用户 `~/.dsh/profiles/desktop` 或正在运行的 DSH 进程。
  - 启用后 `#dsh-pinpoint-styles` 已挂载，`html[data-platform=darwin]`；`.pin-portal-root` 的 `getBoundingClientRect()` 为 `(x=0, y=0, 0×0)`，计算样式 `position:fixed`，`-webkit-app-region:no-drag` 覆盖面积为 0。右侧栏顶栏、`header` 等 `[data-window-drag]` 元素仍计算为 `drag`。
  - 修复前几何对照：在运行页面临时插入 `.pin-portal-root{inset:0;width:auto;height:auto}` 后，根节点 rect 变为 `(x=0, y=0, 1280×820)`，覆盖整个 1280×820 视口；移除临时样式后恢复 `0×0`。这复现了修复前根节点被宿主规则标记为整窗 no-drag 的几何条件。
  - 浮层回归：在 1280×820 视口打开右侧栏浏览器并点击工具栏批注按钮后，按钮切换为“退出批注模式”；`.pin-stage` rect 为 `(705,76,575×744)`、`.pin-modebar` 为 `(810.77,764,363.47×44)`，均为 `position:fixed` 并正常显示，说明零尺寸根节点不影响浮层布局与交互。
  - 自动化与构建：`tsc --noEmit` 通过；`node scripts/verify.mjs` 通过（manifest、bundle 格式、locale、图标、全部单测）；`node scripts/test.mjs` 86/86 通过（新增 portal 根节点回归）；`client.js` 468,732 字节（约 457.7 KiB），`index.js` 860,811 字节（约 840.6 KiB）。
- **未验证 / 诚实边界**：当前主机未授予 macOS 辅助功能权限（`AXIsProcessTrusted=false`、`CGPreflightPostEventAccess=false`），无法注入系统级鼠标拖窗手势；通过 CDP `Input.dispatchMouseEvent` 的拖拽也不会移动 Electron 原生窗口。因此本轮确认的是“整窗 no-drag 几何覆盖已消失、拖动带无遮挡且浮层仍正常”，**真实鼠标拖动窗口手势仍需用户在启用修复的桌面端最终确认**；该项不记为已实测通过。测试进程与 `.pinpoint-test-drag` 隔离目录在完成后清理。
## 5. 逐项验收状态（A1–A24）

> Windows 列已纳入 2026-12-28 Windows 端首轮实机报告与 2026-12-29 修复后隔离复测（证据均经 UU 拉回；详见 4.9）。首轮结论为“部分可用”；PIN-WIN-01/02 修复后已在 macOS 与 Windows 隔离实例自动化复测通过，但仍未覆盖 Windows 全量 A1–A24 的其余未验证项，不将整机 Windows 标记为完全通过。

| 场景 | macOS | Windows | 证据/备注 |
|---|---|---|---|
| A1 元素批注 | 通过（主流程） | 通过（首轮） | 真实点选、编辑器、保存、marker、胶囊/列表与持久化；本轮验证 Codex 风格界面与 #3 保存 |
| A2 区域批注 | 通过（主流程） | 通过（首轮） | 早期保存 218×90 px 区域；本轮新 UI 拖框 280×90 px 打开编辑器并核对蓝色选中框后取消 |
| A3 连续批注与编辑 | 通过（主流程） | 通过（首轮） | 3 条连续批注、编辑、删除后重排早期已验证；本轮验证 4 条队列的删除与胶囊更新 |
| A4 发送 | 部分通过（本地模拟模型） | 部分通过（首轮） | 本地 OpenAI 兼容模拟模型验证完整 DSH 发送管线：用户原文 + 独立批注上下文 + 截图 image 块；界面展示已发送批注卡；Host pending 与截图缓存清空，后续普通消息不重复附带。模型 HTTP 400 错误时界面显示处理失败与已注入上下文，待发已清空；再次发送消息的成功请求中批注上下文仍仅 1 份。未验证真实外部模型服务与真实供应商错误分类。Windows 首轮验证了本地模拟 3 条与真实模型 1 次成功发送；真实错误/无视觉矩阵未测；图片画笔上下文缺陷 PIN-WIN-02 修复后已在 Windows 复测通过 |
| A5 截图策略 | 部分通过 | 部分通过（首轮） | 默认策略真实采集到 JPEG 并落盘；设置 UI 切换为 region-only 并持久化已验证；本地模拟模型发送时确认仅剩 text 内容块、无图片与截图行，卡片显示“已省略 1 张”；纯文本模型（`input:[text]`）发送也确认自动省略图片且模型仅收到文本；真实外部模型集成未验。Windows 首轮在模拟模型上验证了 always/region-only 与纯文本降级 |
| A6 持久化 | 部分通过 | 通过（首轮） | 重启后待发与标记恢复、磁盘 PDF/Office/browser 字段已验证；本地模拟模型发送成功后 Host pending 与 shots 清理、已发送卡从会话数据重建已验证；发送失败/重试保留分支仅单测。Windows 首轮验证了刷新/重启恢复、模拟报错后待发清理与重试去重 |
| A7 会话隔离 | 部分通过 | 未验证（首轮未测跨会话发送） | 切换工作区新会话不显示旧会话待发；真实发送归属性未验 |
| A8 页面变化 | 部分通过 | 部分通过（首轮） | 导航自动退出模式、待发保留、旧标记不误挂新 URL；恢复页面后选择器可命中标记恢复并显示页面已变化。Windows 首轮验证了刷新/重启后的恢复与“页面已变化” |
| A9 弹层、Shadow DOM、iframe | 部分通过 | 通过（首轮） | 原生 dialog 弹层内成功批注；开放 Shadow DOM 与同源/跨源 iframe 未真实逐项验证。Windows 首轮验证了原生 dialog、开放 Shadow DOM、同源 iframe 与跨源提示 |
| A10 Web 构建禁用 | 部分通过 | 不适用 | Web 端样式已加载、工具栏/批注入口不激活、成果物显示禁用说明；Web 内置浏览器 Tab 未启用实测 |
| A11 卸载清理 | 部分通过 | 未验证（首轮未执行卸载） | 真实停用后样式、浮层、工具栏按钮、marker、待发胶囊与模式条均移除；真实卸载后插件页/包清单/patch 清除；Office 原生预览在启用内置 Office 只读预览时恢复。监听器/定时器未逐项探测；profile `node_modules` 本地目录符号链接残留；Windows 未验证 |
| A12 可访问性与 i18n | 部分通过 | 部分通过（首轮） | 中文实机：AX 名称/aria-pressed、Enter/Esc/Space、编辑器焦点；浅色主题与英文界面在 Pinpoint 批注界面已验证；IME、完整英文文案遍历与 Cmd/Ctrl 快捷键显示未实机逐项验证。Windows 首轮验证了 IME 组合态、Shift+Enter/Esc、深浅主题与含空格/中文路径；物理 Pinyin 逐键与 Ctrl 提示未逐项 |
| A13 Adjust | 部分通过 | 部分通过（首轮仅抽查） | 真实 UI：字号预览、撤销/重做/逐项重置、保存回滚与 tweaks 落盘；其他属性及来源提示未逐项点击。Windows 首轮抽查背景色预览与取消回滚 |
| A14 文字选区 | 通过（主流程） | 通过（首轮） | 真实拖选文字、编辑器、保存入队（浏览器与 PDF/Office）；跨源 iframe 不支持仅单测/代码核对。Windows 首轮在浏览器、PDF、Office 上完成文字选区保存与发送 |
| A15 回复点名 | 部分通过（主流程已实测） | 部分通过（首轮） | 本地模拟模型回复“批注 1：…”渲染为可点击芯片；点击可高亮回复文字并提示“已定位回复文字”；指向已发送浏览器批注的芯片可让 `#try-free` 短暂描边。外部真实模型格式兼容与模型未按协议回复时仅保留卡片的路径未实测。Windows 首轮验证了模拟与真实模型回复的回跳 |
| A16 模式细节 | 部分通过 | 部分通过（首轮） | 隐藏/显示标记、Esc、Space 暂停恢复、退出、模式条拖动与 Home、实际丢弃全部已实测；截图设置实时生效未实机切换。Windows 首轮验证了隐藏/显示、Esc、Space 状态、拖动与 Home；Space 暂停时物理鼠标点击穿透未测 |
| A17 HTML 预览 | 通过（主流程 + v0.1.3 多页/收起） | 通过（首轮） | 交互式沙箱 HTML 预览经保持 sandbox 的桥接成功保存元素/区域/文字批注并通过模拟模型发送；静态安全预览禁用已验证。v0.1.3 在 macOS 隔离实例额外验证了无 URL 切换的两页 HTML 原型：按 viewKey 隔离（切页旧 marker 立即隐藏并在列表标“在另一页面”，返回当前页恢复并对齐）、iframe 重载后 viewKey 稳定重新附着、全屏收起后 overlay 立即消失且不覆盖聊天区（见 4.10）。Windows 首轮验证了交互式元素/区域/文字保存、静态安全禁用与批量发送 |
| A18 PDF / Word / PPT | 部分通过（新增 PDF 实时标记验证） | 部分通过（首轮 + PIN-WIN-01 修复后复测通过） | PDF、DOCX 与 PPTX 文本保存及字段落盘、PDF 编辑态实时选区对齐、多页 PDF 第 2 页保存与页码 2/2 已验证；PDF、DOCX、PPTX 均已通过本地模拟模型发送并带 Artifact/页码字段。v0.1.3 在 macOS 隔离实例验证保存后的 PDF marker/strike 随滚动实时重算并保持对齐（见 4.10）；Office 多页/缩放未完成。Windows 首轮单页 PDF/Word/PPT 保存发送通过；修复后 Windows 复测多页 PDF 第 2 页保存/发送（Page: 2 / 2）与单页 PDF/Word 入口完整可见通过 |
| A19 Excel | 部分通过（新增工作表隔离验证） | 通过（首轮） | FortuneSheet 实际加载；A1:A2 选区真实保存为 `excel-range` / `Sheet1!A1:A2` 并落盘，编辑器、蓝色选中框与锚定已验证；已通过本地模拟模型发送，确认上下文含 Sheet/Range 与已发送卡片。v0.1.3 在 macOS 隔离实例验证 Sheet1 A1 标记锚定真实选区矩形，切到 Sheet2 后旧表 marker 消失并标“在其他工作表”，切回 Sheet1 后恢复（见 4.10）；整行/整列与 Windows 复测未完成。Windows 首轮验证 A1:B2 选区保存与批量发送 |
| A20 图片灯箱 | 部分通过 | 部分通过（首轮 + PIN-WIN-02 修复后复测通过） | 实际区域拖框与画笔打开编辑器、区域与画笔保存并落盘（image-region，imageRect）已验证，已通过本地模拟模型发送并带 imageRect/natural dimensions 及修复后的 Strokes 路径（macOS 4.9 复测）；模式条底部定位与拖动/Home 已测；未验证原图或标注后 PNG、编辑/删除。Windows 首轮区域保存、画笔保存与原图不变通过；修复后 Windows 复测画笔路径进入模型上下文通过 |
| A21 回复文字与站点扩展 | 部分通过 | 部分通过（首轮） | 站点逐站授权、声明、对象选择、弹层 UI 已实测（持久化为此前记录）；回复文字选择条“引用文本/批注”、保存、发送上下文（Reply anchor）、已发送卡与回跳高亮已实测；站点撤销与外部真实模型未验。Windows 首轮验证了回复文字选择、保存、发送与回跳；站点扩展未测 |
| A22 双平台一致性 | 部分（仅 macOS 部分） | 部分通过（首轮 + 修复后复测） | 共用同一代码/产物/协议；Windows 首轮验证了 100%/125%/150% 缩放、主题、IME 组合态与含空格/中文路径；PIN-WIN-01/02 修复后 Windows 隔离复测通过，但 A1–A21 仍有未测项，未完成整机回归 |
| A23 版本与文档一致性 | 通过 | 不适用 | 自动化 metadata 测试：版本 0.1.3/v0.1.3、FR-01～FR-21、A1–A24、本地链接、图标/详情、无两段式项目版本 |
| A24 安装与插件元数据 | 部分通过 | 部分通过（首轮） | macOS Desktop 与 Web 隔离 profile 均通过 UI 本地目录安装、启用、显示元数据/图标/详情、运行中；Desktop 停用与卸载已验证，Web 未执行卸载。Windows 首轮在隔离 profile 通过“添加插件”安装同一 v0.1.1 并运行；未执行卸载与 Office 原生恢复 |

## 6. 未验证项与诚实结论

- Windows 端已有首轮实机报告（部分可用，见 4.9）：PIN-WIN-01/02 已修复并在 macOS 与 Windows 隔离实例完成自动化端到端复测通过；Windows 仍有多项未验证（多显示器、物理中文输入法逐键、Space 暂停物理鼠标点击穿透、外部真实 provider 的错误/无视觉/策略矩阵、站点扩展授权/撤销、Office 原生预览恢复、卸载清理、A7 跨会话发送归属等）。FR-21 与 DoD 的 Windows 部分**未完成**。
- macOS 未验证项：接入真实外部模型服务/凭据与真实供应商错误分类（本地 OpenAI 兼容模拟模型已验证成功发送、HTTP 400 错误与新消息重试）；IME、100%/125%/150% 缩放、图片标注后 PNG 导出、Office 多页/缩放、批注编辑后重新保存全部成果物类型。已补测英文界面与浅色主题下的 Pinpoint 批注界面（但未遍历全部弹层/成果物）、停用/卸载后的 UI 清理、Office 原生预览恢复、模式条拖动/Home、实际执行丢弃全部、PPTX/Excel/图片保存与本地模拟模型发送（含图片画笔与四类成果物批量发送）、页面/回复文字及 PDF/DOCX/PPTX/Excel/HTML/图片批注发送、截图策略发送筛除、纯文本模型降级、多页 PDF 第 2 页保存、静态安全 HTML 预览禁用、模型错误/重试去重与回复芯片回跳；仍未逐项探测监听器/定时器，且真实卸载后隔离 profile 的 `node_modules/dsh-pinpoint` 本地目录符号链接残留。
- macOS 窗口拖动：v0.1.3 已将常驻 portal 根节点改为零尺寸，隔离 Desktop 中整窗 no-drag 覆盖已消失且批注浮层正常（见 4.11）；但当前主机缺少 macOS 辅助功能权限，真实鼠标拖窗手势未自动化，需用户在启用修复的桌面端做最终确认。
- 本轮 Codex 风格视觉对齐在 DSH 深色主题、1280×781 隔离窗口下核对；随后在 4.6 补测了浅色主题与英文界面，窄窗口与 Windows 字体差异仍未复核。Codex 应用本身因 Computer Use 授权超时未实际操作，三张截图为视觉/交互参考。
- 测试过程中发现并修复的真实问题：原胶囊固定定位在输入卡片上方会压住空会话标题，已改为进入 composer 卡片附件流；4 条待发时列表弹层顶部溢出视口（修复前 y=-104），已按可用高度限制并内部滚动；从列表编辑时弹层未关闭，已随编辑器/批注模式关闭；PDF 重新编辑时旧选区矩形随缩放/滚动错位，改为按页码+选中文字实时计算文本层 Range 矩形并瞬时滚动；Excel 编辑器原先只锚定预览左上角，改为读取 `.luckysheet-cell-selected` 选区；模式条在短预览（如图片）上被编辑器遮挡，改为固定在预览 pane 底部；超过 2 条时最新批注不显示在胶囊中，改为显示最新两条；Windows 首轮报告发现多页 PDF/Word 回退入口越界（PIN-WIN-01）与图片画笔上下文缺笔迹（PIN-WIN-02），两处已修复并在 macOS 隔离实例自动化复测，见 4.9。
- 本轮通过本地模拟模型进一步发现并修复：发送后待发胶囊不随 Host 清空而更新（已发送卡挂载时刷新 pending 并重试）；DSH 助手节点使用 `assistant-step` 导致回复芯片与回复文字增强不生效（选择器同时支持两种 flow kind）；内置引用操作抢占选区导致 Pinpoint 批注动作不可见（改注册到公开 `conversation.chat.selection-actions` 子槽）；发送后截图缓存删除导致已发送卡片缩略图破图（改用占位图标）；已发送浏览器目标的芯片定位只有滚动没有高亮（新增 `highlightRect` 短暂描边）。
- 早期修复记录仍然有效：存储领域名必须匹配 DSH `UNIT_NAME_RE`（`dsh_pinpoint`）；`storageDomain` 晚于插件 apply 就绪时需提升为 durable；`--dsw-alias-bg-overlay` 不适合做面板底色；门户层级提升避免编辑器被附件卡遮挡。
- **v0.1.3 自测补充**：见 4.10、4.11。macOS 27.3 arm64 隔离 Desktop（DSH Desktop `0.4.1-alpha.1`）安装 v0.1.3 后，多页 HTML 视图绑定/收起清理 15/15 项通过，PDF/Excel/图片定位器 13/13 项通过，切换右侧栏 tab 与打开编辑器时收起均立即清理 overlay；4.10 当时自动化 85 项，加入 4.11 窗口拖动 portal 回归后当前自动化 86 项与 verify 通过。4.11 完成了窗口拖动失效的根因修复、零尺寸 portal 根节点与浮层几何核对，但真实原生拖窗手势未自动化。这两轮均未在 DSH `0.4.0-rc.1` 上重跑，也未在 Windows 上复测；分屏焦点、同文件多 tab、reduced-motion、iframe 内部完整导航后的探针恢复失败提示、object-fit 真实页面、缩放/多显示器仍未实机覆盖。
- 结论：实现已落地，自动化 86 项与 verify 通过，macOS 的浏览器主循环、核心成果物（PDF/DOCX/PPTX/Excel/HTML/图片保存落盘与本地模拟模型发送）、站点扩展、Codex 风格待发与已发送卡片、截图策略设置与发送筛除、纯文本模型降级、模型错误/重试去重、页面/回复文字批注发送与回复芯片回跳、浅色主题与英文界面、停用/卸载 UI 清理与 Office 原生预览恢复已有实机证据（发送使用本地 OpenAI 兼容模拟模型）；Windows 端首轮报告与 252 个证据文件、修复后复测证据已通过 UU 远程同步回本机，PIN-WIN-01/02 修复后已在 macOS 与 Windows 隔离实例自动化复测通过；窗口拖动失效已修复并在隔离 Desktop 中核对整窗 no-drag 覆盖消失、浮层正常，但原生拖窗手势未自动化；Windows 全量 A1–A24 仍有未验证项，且仍有真实外部模型等未验证项，不能声明 `v0.1.3` 全量 DoD 已完成。
