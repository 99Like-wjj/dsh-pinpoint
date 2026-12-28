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
| 隔离 Desktop profile | `.pinpoint-desktop-home`（`desktop`，独立 `--user-data-dir`，未触碰用户 `~/.dsh/profiles/desktop`） |

## 2. 范围说明

- 用户于 2026-12-28 明确指示：**Windows 端验证测试先不做，先自测 macOS**。因此 Windows 实机安装、A1–A24 双端矩阵及 Windows 路径/缩放/IME 记录均为未验证；FR-21 与 DoD 中 Windows 验证要求未勾选，不宣称双平台已验收。插件仍保持同一产品、同一代码库、同一份纯 JS/TS 包。
- macOS 桌面 UI 自测进行到成果物预览阶段时系统进入锁屏，CUA 按规则停止后续 UI 输入。已完成的实机证据记录如下；锁屏之后的 Office/Excel/图片预览、回复文字/回复芯片、真实模型发送、卸载清理等实机步骤保持未验证。
- 隔离实例未配置真实模型凭据；没有发送真实模型请求。`agent/pre-step`、消息构造、截图策略与 CAS 清空通过宿主单元测试和真实 DESKTOP 存储写入验证，但不等于真实模型端到端发送验收。

## 3. 自动化测试与构建

| 检查 | 结果 |
|---|---|
| `node node_modules/typescript/bin/tsc --noEmit` | 通过，0 error |
| `node scripts/build.mjs` | 通过；`client.js` 370.6 KB，`index.js` 838.9 KB |
| `node scripts/test.mjs` | 74 tests / 74 pass / 0 fail（client 28、host 20、html-bridge 3、metadata 7、platform 3、shared 13） |
| `node scripts/verify.mjs` | 通过（manifest、产物格式、locale、图标与测试） |

测试覆盖：协议校验与截断、编号重排、PendingStore CAS/并发/重开持久化/内存降级/存储提升、ShotStore magic/宽高/路径安全/孤儿清理、MessageBuilder 字段与截图策略/无视觉降级、pre-step 单次附带/CAS/失败保留、认证路由契约、站点授权与声明校验、Adjust 历史/回滚、聊天卡事件注册、API 错误与 CAS、HTML postMessage 桥（令牌、方法白名单、脚本语法）、平台路径/原子写入、文档与版本一致性、插件可见性及夹具。

## 4. 真实 macOS 宿主验证（隔离 profile）

### 4.1 安装与元数据（A24 部分）

- 在 macOS Desktop 隔离实例中通过 **插件 → 添加插件** 输入项目本地目录，安装成功；提示“已安装 / 版本 0.1.1”，点击“立即启用”后插件页显示 **运行中**。
- 插件名称“Pinpoint 页面批注”、v0.1.1、描述、原创图标与单图详情页（`docs/preview.svg`）在真实 Desktop 插件页可见。
- 同一目录在隔离 DSH Web profile 中也通过 Plugins → Add plugin 成功安装并启用；插件页显示同样元数据与描述。
- 未测试停用/卸载后清理（A11）。

### 4.2 浏览器批注主循环（A1/A2/A3/A14/A16 部分）

- 隔离 Desktop 会话打开本地夹具 `http://127.0.0.1:4173/browser/main.html`，官方浏览器工具栏出现 **批注** 按钮（`aria-pressed` 随模式切换）。
- 点击批注后进入模式，模式条显示“正在批注 · N”、元素/区域/文字子模式、隐藏标记、站点扩展入口、丢弃全部、退出与快捷键提示。
- **A1**：点选“开始试用”按钮 → 编辑器标题“标注元素”、目标“开始试用” → 输入评论并 Enter 保存 → 页面出现编号 1 标记、toast“已添加批注 #1”、输入框上方出现“页面批注 · 1 条 / 随下一条消息发送”。真实截图证据已采集，待发条目含 `target.selector = #try-free` 与 JPEG 截图（264×160）。
- **A2**：切到区域子模式拖出 218×90 px 选框 → 编辑器显示尺寸与“标注区域” → 保存为编号 2，页面出现区域框标记，附件列表含 218 × 90 px。真实保存数据中该条 `kind = region`。
- **A3**：连续创建第 3 条文字批注；点击附件行“编辑批注 1”重新打开编辑器并保存；删除中间的批注 2 后，列表与页面标记从 1/2/3 重排为 1/2，模型协议编号由同一重排逻辑保证。
- **A14**：切到文字子模式后在页面拖选文字，编辑器显示“标注文本”、选中文字前缀（实际选中“按年付费可节省 20%，随”）与容器摘要；保存成功并进入同一队列。
- **A13（Adjust）**：在元素批注编辑器展开“调整”，检查器读到 before 值（字体、16px 字号、颜色、背景、圆角、内边距、宽高等）；把字号改为 14px 后出现“1 项修改”，页面按钮即时缩小（实时预览）；撤销→0 项，重做→1 项，逐项重置→0 项；重新改 14px 保存后页面按钮恢复 16px 原样，保存数据中的 `tweaks` 为 `{property:"font-size", before:"16px", after:"14px", selectorText:"button, input"}`。
- **A16 部分**：验证隐藏/显示标记（只影响显示）；验证退出批注模式后标记仍可见、可点击并重新打开编辑器；验证 Esc 先关闭编辑器、再次 Esc 退出模式；验证按住 Space 进入“已暂停 · 松开恢复”、松开恢复“正在批注 · 3”。模式条拖动/Home 复位/丢弃确认未实机执行。
- **A9 部分**：打开 `main.html?dialog=1` 触发原生 `<dialog>.showModal()`，进入批注后点击弹层内“确认”按钮，宿主编辑器成功打开并显示目标“确认”，说明宿主浮层不被原生 top layer 遮挡。开放 Shadow DOM、同源/跨源 iframe 未在真实实例中逐项拖测。

### 4.3 持久化、会话隔离与站点扩展（A6/A7/A8/A21 部分）

- **A6 部分**：完成 3 条待发批注后退出并重新启动隔离 Desktop 应用；重新进入会话后输入框附件卡恢复为“页面批注 · 3 条”，浏览器 Tab 显示“恢复页面”；恢复页面后 3 个标记按选择器重新出现，附件行显示“页面已变化”状态标签。真实磁盘文件 `.pinpoint-desktop-home/storages/dsh_pinpoint.json` 含该 session 的 3 条待发条目，字段包括 `comment`、`target.selector`、`tweaks`、`selectedText`、`screenshot`、`siteExtension`；未发送清理、模型失败重试与删除截图文件路径尚需真实发送验证。
- **A7 部分**：通过工作区选择器添加 `test/fixtures/artifacts` 并切到新会话后，输入框上方不显示旧会话的 3 条批注；旧会话数据仍保存在 storage 中。真实发送只带当前会话内容的端到端隔离未执行。
- **A8 部分**：导航到 `main.html?dialog=1` 时批注模式自动退出、待发条目保留并标“页面已变化”，旧标记不挂到新 URL；返回原 URL/恢复页面后选择器可命中的标记恢复，同时保留“页面已变化”提示。
- **A21 站点扩展部分**：在模式条点击“对本网站启用批注扩展”，Host 保存 `127.0.0.1:4173` 授权；仅授权后页面桥收到 `dsh-pinpoint:site-ready` 事件并注册声明，模式条出现“站点扩展：Fixture 站点扩展示例”及声明的模式（标准/套餐区域）和对象（开始试用按钮/团队版卡片）；点击声明对象创建批注，保存数据包含 `siteExtension {siteOrigin, extensionId:"fixture.site", objectId:"cta", label}`。重启后授权与声明仍在。撤销授权未实机执行。

### 4.4 成果物预览（A17 部分）

- **A17 HTML 预览通过**：在隔离 Desktop 打开 `sample.html`，DSH 默认交互式预览是 blob URL + `sandbox="allow-scripts"` iframe。适配器读取该 blob bootstrap 并注入带随机令牌与白名单的 postMessage 桥，保持 sandbox 不变；真实 UI 中批注入口由禁用变为可用，进入批注模式，模式条提示“在 HTML 预览中点选元素、拖选区域或选择文字”，点击预览内“查看明细”按钮后编辑器打开并显示目标；保存后附件卡按文件归组为 `sample.html`，页面出现编号 1 标记，磁盘待发数据含 `surfaceKind = "html-element"`、`selector = "#artifact-cta"`、`artifact.filePath = ".../test/fixtures/artifacts/sample.html"`、`artifact.resourceAddress` 与 MIME `text/html`，并记录 `screenshotError = "artifact-preview"`（不阻止保存）。
- **A18 PDF/Office 部分**：打开 `sample.pdf` 后批注入口可用，进入批注模式后模式条提示“在文档上拖选文字”；通过 CUA 合成的窗口级拖选在页面上显示文字选区，但未触发编辑器（可能为合成输入未产生真实 DOM selectionchange，待真实鼠标复测）。真实 PDF/Office 文字保存、页码/前后文上下文与删除线视觉尚不能标记通过。Word/PPT 经 DSH Office 预览转换未实测。
- **A19 Excel 未验证**：已从安装包 `client.excel.js` 核对 FortuneSheet 真实 DOM 类名 `.fortune-name-box`、`.luckysheet-sheets-item-active` 与 `data-excel-preview`；真实 Excel 预览选区与地址读取未执行。
- **A20 图片未验证**：已从安装包源码核对 `[data-image-preview]` 与 `img` 结构；真实图片预览拖框/画笔、原图不改与 PNG/引用发送未执行。

### 4.5 DSH Web 与禁用路径（A10 部分）

- 隔离 DSH Web 实例中插件已安装启用，`client.js` 的 `dsh-pinpoint-styles` 样式已挂载；打开 PDF 成果物预览时未注册可用的批注入口，界面显示禁用说明“批注仅支持 DSH Desktop（macOS / Windows）”。
- Web profile 的 `/api/pinpoint/health` 在修复存储领域名后返回 `{"ok":true,"version":"0.1.1","storage":"durable"}`；插件宿主持久化领域文件真实落盘。
- 未单独打开 DSH Web 的内置浏览器 Tab（Web profile 默认未启用该 bundle），因此 Web 内置浏览器 iframe 的禁用状态未逐项实测；未注入任何页面脚本。

## 5. 逐项验收状态（A1–A24）

| 场景 | macOS | Windows | 证据/备注 |
|---|---|---|---|
| A1 元素批注 | 通过 | 未验证（用户暂后） | Desktop 隔离实例：点选、保存、标记、附件卡、截图落盘 |
| A2 区域批注 | 通过 | 未验证（用户暂后） | 218×90 px 拖框保存、标记框与附件行 |
| A3 连续批注与编辑 | 通过 | 未验证（用户暂后） | 3 条连续批注、编辑、删除中间项后重排 |
| A4 发送 | 未验证（真实模型） | 未验证（用户暂后） | pre-step/MessageBuilder/CAS 单测通过；隔离实例无模型凭据，未发送真实聊天消息 |
| A5 截图策略 | 部分通过 | 未验证（用户暂后） | 默认策略真实采集到 JPEG 并落盘；设置切换、模型无视觉与发送时筛选仅单测通过 |
| A6 持久化 | 部分通过 | 未验证（用户暂后） | 重启后待发与标记恢复已验证；发送成功后清空/临时截图清理未真实发送验证 |
| A7 会话隔离 | 部分通过 | 未验证（用户暂后） | 切换工作区新会话不显示旧会话附件；真实发送归属性未验 |
| A8 页面变化 | 部分通过 | 未验证（用户暂后） | 导航自动退出模式、待发保留、旧标记不误挂新 URL；返回/恢复后选择器可命中标记恢复并显示页面已变化 |
| A9 弹层、Shadow DOM、iframe | 部分通过 | 未验证（用户暂后） | 原生 dialog 弹层内成功批注；开放 Shadow DOM 与同源/跨源 iframe 未真实逐项验证 |
| A10 Web 构建禁用 | 部分通过 | 不适用 | Web 端样式已加载、工具栏/批注入口不激活、成果物显示禁用说明；Web 内置浏览器 Tab 未启用实测 |
| A11 卸载清理 | 未验证 | 未验证（用户暂后） | 卸载清理仅通过 fake ctx 单测/fiber disposer 检查；真实停用/卸载未执行 |
| A12 可访问性与 i18n | 部分通过 | 未验证（用户暂后） | 中文实机：AX 名称/aria-pressed、Enter/Esc/Space、编辑器焦点；英文切换、IME、Cmd/Ctrl 快捷键显示未实机逐项验证 |
| A13 Adjust | 部分通过 | 未验证（用户暂后） | 真实 UI：字号预览、撤销/重做/逐项重置、保存回滚与 tweaks 落盘；其他属性及来源提示未逐项点击 |
| A14 文字选区 | 通过（主流程） | 未验证（用户暂后） | 真实拖选文字、编辑器、保存入队；跨源 iframe 不支持仅单测/代码核对 |
| A15 回复点名 | 未验证（真实回复） | 未验证（用户暂后） | 回复解析/芯片纯函数与单测通过；隔离实例无模型回复，真实回复 DOM 增强未验证 |
| A16 模式细节 | 部分通过 | 未验证（用户暂后） | 隐藏/显示标记、Esc、Space 暂停恢复已实测；模式条拖动/Home/丢弃确认未实测 |
| A17 HTML 预览 | 部分通过 | 未验证（用户暂后） | 交互式沙箱 HTML 预览经保持 sandbox 的桥接成功批注并保存文件路径/selector；静态安全预览禁用未实测 |
| A18 PDF / Word / PPT | 未通过/未验证 | 未验证（用户暂后） | PDF 入口与模式条可用，但合成拖选未打开编辑器，待真实鼠标复测；Word/PPT 转换未实测 |
| A19 Excel | 未验证 | 未验证（用户暂后） | 已核对 FortuneSheet DOM 类名；真实选区地址读取未执行 |
| A20 图片灯箱 | 未验证 | 未验证（用户暂后） | 已核对预览 DOM；真实拖框、画笔、发送未执行 |
| A21 回复文字与站点扩展 | 部分通过 | 未验证（用户暂后） | 站点逐站授权、声明、对象选择、持久化已实测；回复文字选择动作/回跳未真实验证 |
| A22 双平台一致性 | 部分（仅 macOS 部分） | 未验证（用户暂后） | 共用同一代码/产物/协议；Windows 实机未执行 |
| A23 版本与文档一致性 | 通过 | 不适用 | 自动化 metadata 测试：版本 0.1.1/v0.1.1、FR-01～FR-21、A1–A24、本地链接、图标/详情、无两段式项目版本 |
| A24 安装与插件元数据 | 部分通过 | 未验证（用户暂后） | macOS Desktop 与 Web 隔离 profile 均通过 UI 本地目录安装、启用、显示元数据/图标/详情、运行中；停用/卸载未执行 |

## 6. 未验证项与诚实结论

- Windows 实机验证按用户要求押后。FR-21 与 DoD 的 Windows 部分**未完成**。
- macOS 剩余未验证主要集中在：真实模型发送及回复芯片/回复文字（无凭据/无回复）、PDF/Office/Excel/图片预览的真实鼠标选区与地址/几何读取、设置页切换与 i18n/IME、模式条拖动/Home、卸载清理、停用/撤销站点授权、静态 HTML 安全预览。
- 这些未验证项不能由单元测试或源码/DOM 核对替代；当前只能声明“实现已落地、自动化 74 项通过、macOS 主循环与持久化/站点扩展/HTML 沙箱桥等已实机验证”，不能声明 `v0.1.1` 的全量 DoD 已完成。
- 测试过程中发现并修复的真实集成问题：存储领域名必须匹配 DSH `UNIT_NAME_RE`（`dsh_pinpoint`，不能用包名连字符）；storageDomain 晚于插件 apply 就绪时需在服务出现后提升为 durable；附件/浮层中 `--dsw-alias-bg-overlay` 是灰阶遮罩不适合做面板底色，改用 `--dsw-alias-bg-layer-2`；门户层级压在附件卡之后导致编辑器被遮挡，已提升覆盖层 z-index。
