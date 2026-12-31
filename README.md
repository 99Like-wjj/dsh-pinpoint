# dsh-pinpoint

**Pinpoint 页面批注** · Codex 风格的内置浏览器批注 —— 为 DeepSeek Harness（DSH）Desktop 的侧栏内置浏览器、成果物预览和旧回复文字提供批注体验：指向元素、框选区域或选择文字，写清修改意图，必要时用 Adjust 临时预览样式，批注随下一条消息交给 Agent，并可在回复中按编号回跳。

> 状态：`v0.1.3` 已落地，修复成果物批注按 HTML 页面视图/Excel 工作表绑定、侧栏收起与过渡后批注层残留、PDF 实时标记、异步旧结果回写、图片内容框映射等缺陷（详见 [VERIFICATION.md](./docs/VERIFICATION.md) 4.10），并修复常驻全屏 portal 根节点抵消 macOS 窗口拖动区域的问题（见 4.11）。自动化 86 项与 `verify` 通过；macOS 隔离 Desktop 已在 `0.4.1-alpha.1` 上完成多页 HTML/PDF/Excel/图片与收起生命周期自测，窗口拖动修复完成整窗 no-drag 覆盖与浮层几何核对（原生拖窗手势因主机缺少辅助功能权限未自动化），但本轮未在 `0.4.0-rc.1` 或 Windows 上重跑，Windows 全量 A1–A24 未验证项与全量 DoD 仍未完成。

## 功能范围

本期 `v0.1.3` 一次实现 FR-01 至 FR-21，不按功能分批：

- 右侧栏浏览器的气泡批注图标入口、元素点选、区域拖选与文字选区；
- 锚定评论编辑器、蓝色圆形编号标记、紧凑模式条、临时暂停与隐藏/显示标记；
- Adjust 实时样式预览，支持逐项重置、撤销/重做与完全回滚；
- 输入卡片内的待发批注胶囊与列表弹层、随下一条消息发送、CAS 持久化与失败保留；
- 截图策略（始终包含 / 仅框选区域）、模型无视觉时降级；
- 回复点名芯片与回跳、旧回复文字批注；
- HTML、PDF、Word、PPT、Excel 与图片预览批注；
- HTML 内部页面按稳定 viewKey 绑定、Excel 按工作表绑定：切页/切表/收起预览时旧选框与编号立即隐藏，不串页、不残留到聊天区；
- 全屏切换与侧栏过渡期间批注层跟随可见区域，收起后立即清理，重新展开恢复当前视图标记；
- 常驻批注浮层不覆盖 macOS 窗口拖动带，不阻断窗口拖动；
- 受控、默认关闭、逐站授权的站点扩展 API；
- macOS 与 Windows 共用的一份跨平台插件包、同一协议与同一业务代码。

DSH Web 构建明确不支持；Linux 不在本期范围。

## 安装（本地目录）

1. 安装开发依赖并构建：`pnpm install`，然后 `node scripts/build.mjs`。
2. 在 DSH Desktop `0.4.0-rc.1` 打开 **插件 → 添加插件**，选择项目目录。
3. 启用 **Pinpoint 页面批注**，新建会话并打开右侧栏浏览器。

不发布 npm、不修改 DSH 核心、不手工改写用户 profile。许可证与发布方式尚未决定。

## 平台

- 目标：DSH `0.4.0-rc.1` Desktop 的 macOS 与 Windows，单一产品、单一代码库、同一功能集与协议。
- 当前主机：macOS。Windows 端已由另一台电脑上的 DSH Agent 完成首轮隔离实机测试（2026-12-28，部分可用，报告经 UU 远程同步）；首轮缺陷 PIN-WIN-01/02 修复后已在 macOS 与 Windows 隔离实例自动化复测通过（2026-12-29），但 Windows 全量 A1–A24 的其余未验证项仍在 [VERIFICATION.md](./docs/VERIFICATION.md) 保留标记；在补齐 Windows 验收前不能对外宣布双平台验证完成。
- DSH Web、跨源 iframe、closed shadow root、Linux 不支持。
- 项目版本统一三段式：文档与发布标签 `v0.1.3`，`package.json` 为 `0.1.3`。

## 使用速览

1. 打开浏览器，点击工具栏中的气泡批注图标（或回退的浮动“批注”入口）；
2. 悬停选择元素、拖动选择区域，或在文字子模式下拖选文字；
3. 写评论；需要时展开 **调整** 预览样式；
4. 保存后通过输入卡片内的批注胶囊和圆形 `…` 列表管理待发批注，正常发送消息；
5. 回复中的“批注 N：” / “Annotation N:”可点击回到目标；
6. 打开 HTML/PDF/Word/PPT/Excel/图片预览可继续使用同一批注队列；选中旧回复文字也能添加批注。
7. Pinpoint 启用期间，Word/PPT 会经 DSH 官方回退转换为 PDF，Excel 会使用浏览器表格视图，以便在预览上批注；当 DSH 内置的 **Office 只读预览** 已启用时，停用 Pinpoint 并刷新预览标签即可恢复原生 Office 预览。

详细步骤、站点扩展 API 示例与排错见 [用户指南](./docs/USER-GUIDE.md)。

## 开发与自测

- `node scripts/build.mjs`：构建 `index.js`（Host）与 `client.js`（Client ModuleLoader bundle）。
- `node scripts/test.mjs`：用 esbuild 编译测试后用 `node:test` 执行；`node scripts/test.mjs --filter=host` 可单独运行某组测试。
- `node node_modules/typescript/bin/tsc --noEmit`：严格类型检查。
- `node scripts/verify.mjs`：构建、检查 manifest/产物/本地化资源并运行全部测试。
- `node scripts/fixture-server.mjs`：启动本地夹具服务器 `http://127.0.0.1:4173/browser/main.html`。

工程与测试约束见 [AGENTS.md](./AGENTS.md)。脚本全部为纯 Node，Windows 与 macOS 可运行。

## 文档

- [需求设计（PRD）](./docs/REQUIREMENTS.md) — v0.1.3 全量范围、FR-01～FR-21、A1–A24 与 DoD
- [技术设计](./docs/DESIGN.md) — 架构、DSH 扩展点、统一数据模型、Host/Client 流程、成果物与平台适配
- [用户指南](./docs/USER-GUIDE.md) — 安装、交互、站点扩展 API、快捷键与排错
- [验证记录](./docs/VERIFICATION.md) — macOS 自测证据、Windows 首轮报告同步、PIN-WIN-01/02 修复复测与未验证项
- [开发规范](./AGENTS.md) — 版本号、双平台、范围、安全、编码与验收规则
- [调研附录](./docs/RESEARCH.md) — 历史调研，已被 v0.1.3 文档取代
