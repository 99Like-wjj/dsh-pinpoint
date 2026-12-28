# dsh-pinpoint

**Pinpoint 页面批注** · Codex 风格的内置浏览器批注 —— 为 DeepSeek Harness（DSH）侧栏内置浏览器提供批注体验：指向元素或框选区域，写清修改意图，批注随下一条消息交给 Agent。

> 状态：需求与技术设计已完成，名称已确认（2026-12-28），尚未开始编码（v0.1 规划中）。

## 目标体验

1. 在右侧栏浏览器点击 **批注**（Annotate）进入批注模式；
2. 悬停高亮，点选元素或拖框选区域；
3. 在目标旁写评论（v0.2 起支持 Adjust 实时样式预览）；
4. 保存后出现编号标记，批注汇总到输入框上方的附件卡；
5. 正常发送消息时，批注随同一条消息作为上下文交给模型；
6. v0.2 起回复中的“批注 N：”变成可点回页面标记的芯片；
7. v0.3 起扩展到 HTML 预览、PDF/Word/PPT、Excel、图片等成果物。

## 设计文档

- [需求设计（PRD）](./docs/REQUIREMENTS.md) —— 定位、场景、v0.1/v0.2/v0.3 范围、功能需求、交互规范与验收场景
- [技术设计](./docs/DESIGN.md) —— 架构、DSH 扩展点、数据模型、浏览器适配、消息协议、安全、测试与里程碑
- [调研附录](./docs/RESEARCH.md) —— Codex 批注体验拆解、DSH 批注插件对比与兼容性证据

## 关键决策

- 项目 / npm 包名：`dsh-pinpoint`（已确认，2026-12-28 查询 npm 无重名）；显示名：Pinpoint 页面批注；副标题：Codex 风格的内置浏览器批注
- 平台：先做 DSH 0.4.0-rc.1 **Desktop**（desktop profile），Web 构建暂不支持
- v0.1：浏览器元素/区域批注主循环；不含 Adjust、文字选区与回复点名
- 发送：跟随输入框的正常发送，优先做成 DSH 消息上下文；不直接修改用户原文
- 持久化：待发送 JSON 走 `ctx.storageDomain`；截图缓存在 DSH_HOME 下的插件自有目录
- 许可证与 npm 发布：暂未决定

## 开发约束

- 不修改 DSH 核心、不替换官方 Browser/Chat/Layout 提供方；只使用公开的 slot 与服务。
- DSH 内部 DOM（浏览器工具栏、webview、右侧栏标记）的依赖集中在适配层，带能力探测与回退。
- 页面内容一律视为不可信证据；不绕过同源策略/CSP；仅使用本机 DSH 鉴权路由与本地存储。
- 测试与安装使用独立的测试 profile，不直接动用户当前 desktop profile。

## 下一步

1. 审阅 [REQUIREMENTS.md](./docs/REQUIREMENTS.md) 第 9 节的其余默认决策与待确认项；
2. 进入 M0 Spike：在隔离测试 profile 验证 webview 发现、工具栏注入/回退、probe 注入、capturePage、storageDomain、attachments、pre-step 与客户端 slot 注册；
3. 按 [DESIGN.md](./docs/DESIGN.md) 的 M1–M3 实现 v0.1，并在测试 profile 完成 A1–A12 验收。

