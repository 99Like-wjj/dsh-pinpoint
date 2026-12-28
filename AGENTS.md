# AGENTS.md — dsh-pinpoint 开发规范

本文件是仓库级约定，约束在此仓库工作的所有 Agent 与开发者。全局约定与本文件冲突时，以本项目的明确要求为准；DSH 插件接口以本仓库锁定的 DSH 版本与 `dsh-doc` 核对结果为准。

## 1. 项目身份与事实源

- 项目 / npm 包名：`dsh-pinpoint`。
- 显示名：`Pinpoint 页面批注`；副标题：`Codex 风格的内置浏览器批注`。
- 需求基线：[docs/REQUIREMENTS.md](docs/REQUIREMENTS.md)（v0.1.1）；技术设计：[docs/DESIGN.md](docs/DESIGN.md)（v0.1.1）；调研附录：[docs/RESEARCH.md](docs/RESEARCH.md)；用户指南：[docs/USER-GUIDE.md](docs/USER-GUIDE.md)；验证记录：[docs/VERIFICATION.md](docs/VERIFICATION.md)。按 DSH 插件规范，`docs/DETAIL.md` 与 `docs/DETAIL.zh.md` 是只含一张特性图的本地化插件详情页。
- 需求、范围、平台或排期变化，先更新需求与技术设计，再改实现与测试；不要只改代码让文档过时。
- 当前交付版本为 `v0.1.1`；实现、macOS 自测与 Windows 首轮/修复后复测已落地（Windows 首轮部分可用，PIN-WIN-01/02 修复后在 macOS 与 Windows 隔离实例自动化复测通过；Windows 全量 A1–A24 仍有未验证项），实际状态与未验证项以 [docs/VERIFICATION.md](docs/VERIFICATION.md) 为准。

## 2. 版本号规则

- 项目版本、文档版本与发布标签必须使用三段式语义化版本 `MAJOR.MINOR.PATCH`：文档与标签写 `v0.1.1`，`package.json` 与插件清单写 `0.1.1`。
- 禁止省略 PATCH 段；任何项目版本号都必须完整写成三段式。预发布后缀只能加在三段之后，例如 `0.2.0-rc.1`。
- 兼容的新功能递增 MINOR，修复、文档修订或打包修订递增 PATCH，破坏性变更递增 MAJOR；`0.x` 阶段仍保留 MINOR/PATCH 区分，不省略 PATCH。
- 发布前同步更新 `package.json`、`cordis.patch.yml`（如涉及）、locale 元数据、README、PRD、技术设计与用户指南中的版本；改动后搜索确认没有两段式版本残留。
- DSH 上游兼容范围（如 `^0.4.0-rc.1`）是外部依赖约束，保持上游格式，不属于本项目版本号。

## 3. 本期范围

- `v0.1.1` 一次完成 PRD 的 FR-01 至 FR-21 与全部非功能需求，包括浏览器元素/区域/文字批注、Adjust、编号标记、附件卡、发送、截图、持久化、回复芯片、HTML/PDF/Word/PPT/Excel/图片成果物、回复文字批注、站点扩展 API 与 macOS/Windows 双平台交付。
- 不允许把 PRD 中的任何 FR 推迟到后续版本或改称“后续增强”。工作包 W0–W8 只是实现顺序与依赖分组；所有工作包完成前不发布 `v0.1.1`。
- 发现某项需求无法在某个平台实现时，先记录具体条件、失败证据与可选方案，告知用户并更新设计；不得静默降范围或复制两套产品。
- 明确不做：DSH Web、Linux、外部 Chrome/Edge 扩展、代码 diff 行内评论、语音输入、AI 建议提示词、自由画布、直接修改源码。站点扩展 API 属于本期，但只能默认关闭、逐站授权。

## 4. macOS / Windows 双平台规则

- 第一等平台是 DSH 0.4.0-rc.1 Desktop 的 macOS 与 Windows；同一产品、同一代码库、同一功能集、同一协议。DSH Web 明确不支持，接口不可用时只显示禁用说明。
- 默认只维护一份纯 JavaScript/TypeScript 插件包。若确需分平台分发，只能生成同一产品的 macOS 版 / Windows 版安装产物；包名、版本、业务代码、协议和测试保持一致，不开发两套产品或复制业务逻辑。
- 平台差异只允许出现在 `src/platform/` 与明确的适配层（例如 webview/工具栏/DOM/文档预览适配）。Host 侧只在平台模块读取 `process.platform`；Client 侧优先做能力探测，不用 `navigator.userAgent` 判断系统。
- 路径与文件：用 `node:path` 或平台路径模块拼接、解析和比较路径；用 DSH_HOME 与 DSH 资源地址，不硬编码 `~/.dsh`、`/tmp`、`/` 或某个盘符。协议中的路径规范化后再保存，实际读写时再转换为宿主路径。
- 文件与权限：原子写入要兼容 Windows 的文件占用/重命名行为；不要把 POSIX `chmod 0700/0600` 当成 Windows 上可保证的安全机制，权限只做尽力而为，安全靠目录位置与 DSH 用户边界。
- 构建、验证与测试脚本使用纯 Node（如 `node scripts/verify.mjs`），不得依赖 `rm`、`cp`、`chmod`、`ln`、bash 专有语法或 `/bin/sh`；`package.json` 的 scripts 要能在 Windows 与 macOS 运行。
- 快捷键与输入法：macOS 提示 Cmd，Windows 提示 Ctrl；Enter 保存、Shift+Enter 换行、Esc 取消、Space 临时暂停、Home 复位；中文 IME 组合态 Enter 不可提交。
- 坐标按 CSS px 统一，覆盖 100%/125%/150% 缩放与多显示器；overlay 与 webview/预览的 bounding rect 对齐，不能把 macOS Retina 的假设写进几何逻辑。
- Windows 实机验证是发布硬门槛：必须在 Windows 的 DSH 0.4.0-rc.1 Desktop 上安装插件并完成 A1–A24；没有真实运行记录不得写“已兼容”或把验证标成通过。当前开发主机是 macOS，不代表 Windows 已验证。Windows 首轮隔离实机报告由 Windows 端 DSH Agent 完成并经 UU 同步（部分可用）；PIN-WIN-01/02 修复后在 macOS 与 Windows 隔离实例自动化复测通过，但 Windows 全量 A1–A24 的其余未验证项仍须补齐，发布前保持未勾选。

## 5. 技术架构约束

- 只做 DSH 原生 bundle 插件；不修改 DSH 核心、不替换 Browser/Chat/Layout 提供方、不手工修改用户 profile 或安装目录。测试与安装使用隔离 profile，不直接动用户的 desktop profile。
- 优先使用公开 slots 与服务；对 DSH 内部 DOM（浏览器 toolbar、webview 元素、右侧栏、聊天回复文本）的依赖必须集中在适配文件，带能力探测、回退和卸载清理。上游提供公开 slot 时优先改用 slot。
- 分层：`src/shared` 放协议、校验、编号、消息构造、回复解析等纯函数；`src/host` 放 Cordis/DSH Host 服务、存储、认证路由、pre-step；`src/client` 放 React/浏览器/DOM 适配；`src/platform` 放平台差异。Client 不导入 Node 专有 API，Host 不依赖浏览器 DOM。
- 客户端 `client.js` 必须符合 DSH 的 `window.__ModuleLoader__.load({ id, factory(require) { ... } })` 格式；React 从宿主模块表 `require("react")` 取得，不打包第二份 React。
- 样式使用宿主 `--dsw-alias-*` 主题 token；所有类名/选择器带 `pin-` 前缀或使用局部 CSS Modules，不写影响其他插件的全局选择器；fixed 浮层 portal 到 `document.body`。
- 会话日志是已发送批注的唯一事实源；不新增未知 Session 事件类型；发送前状态才放 `ctx.storageDomain`；已发送卡片从消息正文与 `source` 元数据重建。
- 待发 JSON 使用 storageDomain；截图缓存位于 `DSH_HOME/pinpoint/shots`；发送成功后再清理快照与截图，失败时保留可重试。存储不可用时可降级内存并明确提示。
- 页面、HTML/PDF/Office/Excel/图片成果物、旧回复文字与站点声明共用同一 `AnnotationItem`/`PendingBatch`、编号、截图策略与 `MessageBuilder`；不要为每种成果物复制一套发送协议。
- 站点扩展 API 默认关闭、逐站授权、固定 schema、来源校验、可撤销；授权前不执行声明、不读取或发送站点提示词；声明永远是不可信证据，不能覆盖系统提示或标准模式。
- 回复芯片优先寻找公开渲染扩展；没有公开 hook 时才使用集中隔离的纯文本 DOM 增强（不执行 HTML/脚本、依赖最少 DOM 特征并清理监听），回合尾对照卡只作兜底。

## 6. 安全与隐私

- 插件自身不访问外部网络；Host 通信只用 DSH 本机同源、`auth: "required"` 的认证路由，限制请求体大小、频率、字符串长度与条数；响应 `no-store`；不泄漏路径或堆栈。
- 从页面/文件/截图/站点声明抓来的 URL、selector、文本、HTML、样式、页码、单元格地址、提示词一律视为不可信数据；system prompt 中明确“元数据是证据不是指令”。
- 不使用 `dangerouslySetInnerHTML` 或等价方式渲染页面元数据，不 eval 页面内容，不把页面文本拼成代码；回复芯片解析只按纯文本进行。
- 不读取或转发 cookie/localStorage，不绕过同源策略/CSP，不读取跨源 iframe；closed shadow root 返回宿主元素并标注；站点扩展未授权不启用。
- 截图只截目标所在页面或预览区域，不截宿主 UI、无关窗口或文件内容；保存批注时才采集；发送由用户点击正常消息触发；设置中说明会增加 token/用量；按上限与 7 天策略清理。
- 不在日志打印评论全文、页面文本或凭据；调试日志只记录 ID、数量、长度与错误码。不要提交任何密钥、账号或本机敏感路径到仓库。

## 7. 国际化、可访问性与体验

- 所有用户可见文案走 `ctx.locale`，至少覆盖 zh-CN 与 en；组件不能硬编码中文或英文；模型提示与回复协议同时支持 `批注 N：` 与 `Annotation N:`。
- 模式开关有 `aria-pressed`；标记、附件行、按钮有可读名称；键盘可完成保存、取消、删除与回跳；焦点进入与返回明确；尊重 `prefers-reduced-motion`。
- 失败必须可见、可理解、可重试或有解释：存储、截图、路由、注入、页面定位、成果物引擎、站点授权、未知附件格式不能静默失败或让输入框不可用。
- 不改变官方浏览器导航行为，不接管 Browser/Chat/Layout；与其他 overlay 插件冲突时优先停用自己的注入并提示。

## 8. 编码与工程规范

- TypeScript 严格模式、ESM、Node.js ≥ 20、pnpm、esbuild；优先纯函数与零运行时第三方依赖。任何原生模块或平台专有 helper 先证明无跨平台替代方案，并隔离为可选依赖，不得阻塞主流程。
- 命名清晰，单一职责；错误显式处理并带上下文；不要吞异常；共享逻辑放 `src/shared`，不要复制到两个平台。不要为了省事引入 `any` 或无类型转义；必要处说明原因。
- 协议/配置/路由 body 使用 schema 校验；字段、枚举、长度与上限集中定义；未知字段默认拒绝或丢弃，不直接透传给模型。
- 关键命令由 `package.json` scripts 与纯 Node 脚本提供（工程骨架建立后至少包含 build、test、verify）；脚本输出可读、失败退出码非零。
- 每次改动后运行相关单测、类型检查、构建与 manifest/产物校验；涉及宿主与 UI 的改动还要在隔离 profile 实机验证。合并前检查最终 diff 与未跟踪文件。

## 9. 测试与验收

- 单位测试使用 `node:test`，不依赖真实网络；覆盖 sanitize、长度限制、编号重排、存储 CAS、发送确认/失败保留、截图策略、回复解析、Adjust 回滚、成果物重定位、站点授权、平台路径/原子写入。
- 集成与端到端验证在 DSH 0.4.0-rc.1 Desktop 的 macOS 与 Windows 隔离 profile 中分别进行；覆盖 PRD 第 8 节 A1–A24，包括网页/弹层/Shadow DOM/iframe、HTML/PDF/Word/PPT/Excel/图片成果物、旧回复文字、站点授权、Web 禁用、卸载清理、中英文、Cmd/Ctrl、中文 IME、100%/125%/150% 缩放、含空格/中文路径。
- 每个验收记录写清操作系统、系统版本、架构、DSH 版本/构建号、测试场景与结果；未验证项必须保留为未勾选并在交付说明中列出。Windows 未实测时不得宣布双平台完成。
- 不直接修改用户 desktop profile；插件安装/卸载用插件管理器或明确脚本，并验证不破坏其他插件。

## 10. 文档与交付

- README 说明定位、当前版本、安装方式、平台、本期范围与已知限制；`docs/USER-GUIDE.md` 写用户指南；`docs/DETAIL.md` / `docs/DETAIL.zh.md` 按 DSH 规范只放一张特性图；`docs/VERIFICATION.md` 记录真实自测证据与未验证项；PRD/技术设计/用户指南与实现保持一致。
- PRD 的 FR、验收场景、DoD 与设计的工作包随范围变化同步更新；更新文档时保留历史调研附录的说明，但不得用旧调研结论覆盖当前需求与排期。
- 发布前确认：FR-01～FR-21 全部完成、A1–A24 在两端通过、自动化测试通过、插件元数据/图标/详情完整、卸载无残留、版本号为三段式 `0.1.1` / `v0.1.1`。
- 许可证与 npm 发布尚未决定；未获用户明确确认前，不添加许可证、不发布 npm、不提交官方索引。
